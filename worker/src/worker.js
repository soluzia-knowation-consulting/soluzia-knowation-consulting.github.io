// API de contacto de SoluzIA: recibe el formulario del sitio y lo persiste en D1.
// JavaScript plano, sin build. Despliegue paso a paso en worker/README.md.

const CORS = {
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

function json(data, origin, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
    },
  });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN ?? "https://soluzia.com.co";
    const origin = request.headers.get("Origin") ?? allowed;
    if (origin !== allowed) return json({ error: "origin_not_allowed" }, allowed, 403);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { ...CORS, "Access-Control-Allow-Origin": allowed } });
    }

    const url = new URL(request.url);

    // ---------- Portal de administración (/admin/*): sin registro posible ----------
    if (url.pathname.startsWith("/admin/")) {
      const enc = new TextEncoder();
      const b64u = (bytes) =>
        btoa(String.fromCharCode(...new Uint8Array(bytes)))
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");
      const sha256Hex = async (str) => {
        const digest = await crypto.subtle.digest("SHA-256", enc.encode(str));
        return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
      };
      const hmacB64 = async (msg, secret) => {
        const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
        return b64u(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
      };
      const safeEq = (a, b) => {
        if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
        let diff = 0;
        for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return diff === 0;
      };
      const SESSION_TTL = 8 * 60 * 60 * 1000; // 8 horas

      // Login: valida contra los secretos del worker y entrega un token firmado.
      if (url.pathname === "/admin/login" && request.method === "POST") {
        let creds;
        try {
          creds = await request.json();
        } catch {
          return json({ error: "invalid_json" }, allowed, 400);
        }
        const ip = request.headers.get("CF-Connecting-IP") ?? "";
        const recent = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ? AND ok = 0 AND ts > datetime('now', '-1 hour')"
        )
          .bind(ip)
          .first();
        if ((recent?.n ?? 0) >= 5) return json({ error: "too_many_attempts" }, allowed, 429);

        const email = String(creds.email ?? "").trim().toLowerCase();
        const password = String(creds.password ?? "");
        const hash = await sha256Hex(password);
        const ok =
          email === String(env.ADMIN_USER ?? "").toLowerCase() &&
          !!env.ADMIN_PASSWORD_HASH &&
          safeEq(hash, String(env.ADMIN_PASSWORD_HASH).toLowerCase());
        await env.DB.prepare("INSERT INTO login_attempts (ip, ok) VALUES (?, ?)")
          .bind(ip, ok ? 1 : 0)
          .run();
        if (!ok) return json({ error: "invalid_credentials" }, allowed, 401);

        const exp = Date.now() + SESSION_TTL;
        const payload = b64u(enc.encode(JSON.stringify({ u: email, exp })));
        const token = `${payload}.${await hmacB64(payload, String(env.ADMIN_SESSION_SECRET))}`;
        return json({ token, user: email, exp }, allowed);
      }

      // El resto de rutas admin exige token válido (firmado y no expirado).
      const authHeader = request.headers.get("Authorization") ?? "";
      const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
      let adminUser = null;
      if (token.includes(".")) {
        const [payload, sig] = token.split(".");
        const expect = await hmacB64(payload, String(env.ADMIN_SESSION_SECRET ?? "unavailable"));
        if (safeEq(sig, expect)) {
          try {
            const data = JSON.parse(
              new TextDecoder().decode(Uint8Array.from(atob(payload.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))),
            );
            if (typeof data.exp === "number" && data.exp > Date.now()) adminUser = data.u;
          } catch {}
        }
      }
      if (!adminUser) return json({ error: "unauthorized" }, allowed, 401);

      let adminBody = {};
      if (request.method === "POST") {
        try {
          adminBody = await request.json();
        } catch {}
      }

      // Listado paginado (JSON) o exportación completa (CSV).
      if (url.pathname === "/admin/submissions" && request.method === "GET") {
        const q = String(url.searchParams.get("q") ?? "").trim().slice(0, 80).replace(/[%_]/g, "");
        const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1", 10) || 1);
        const format = url.searchParams.get("format");
        const where = q
          ? "WHERE email LIKE ?1 OR name LIKE ?1 OR company LIKE ?1 OR message LIKE ?1 OR products LIKE ?1"
          : "";
        if (format === "csv") {
          const { results } = await env.DB.prepare(
            `SELECT * FROM submissions ${where} ORDER BY id DESC LIMIT 5000`
          )
            .bind(...(q ? [`%${q}%`] : []))
            .all();
          const esc = (v) => `"${v == null ? "" : String(v).replace(/"/g, '""')}"`;
          const header = ["id", "fecha_colombia", "nombre", "correo", "telefono", "empresa", "pais", "idioma", "soluciones", "consentimiento", "comunicaciones_comerciales", "notas", "mensaje"];
          const lines = [header.join(",")];
          for (const r of results) {
            lines.push(
              [r.id, r.created_at_co, r.name, r.email, r.phone, r.company, r.country, r.locale, r.products, r.consent ? "SI" : "NO", r.marketing_optin ? "SI" : "NO", r.notes, r.message]
                .map(esc)
                .join(","),
            );
          }
          return new Response("\uFEFF" + lines.join("\r\n"), {
            status: 200,
            headers: { "Content-Type": "text/csv; charset=utf-8", "Access-Control-Allow-Origin": allowed },
          });
        }
        const limit = 50;
        const total = await env.DB.prepare(`SELECT COUNT(*) AS n FROM submissions ${where}`)
          .bind(...(q ? [`%${q}%`] : []))
          .first();
        const { results } = await env.DB.prepare(
          `SELECT * FROM submissions ${where} ORDER BY id DESC LIMIT ? OFFSET ?`
        )
          .bind(...(q ? [`%${q}%`, limit, (page - 1) * limit] : [limit, (page - 1) * limit]))
          .all();
        return json({ rows: results, total: total?.n ?? 0, page }, allowed);
      }

      // Guardar una nota en un envío.
      if (url.pathname === "/admin/note" && request.method === "POST") {
        const id = parseInt(String(adminBody.id ?? ""), 10);
        const note = String(adminBody.note ?? "").slice(0, 2000);
        if (!id) return json({ error: "missing_fields" }, allowed, 400);
        await env.DB.prepare("UPDATE submissions SET notes = ? WHERE id = ?").bind(note, id).run();
        return json({ ok: true }, allowed);
      }

      // Borrar un envío concreto.
      if (url.pathname === "/admin/delete" && request.method === "POST") {
        const id = parseInt(String(adminBody.id ?? ""), 10);
        if (!id) return json({ error: "missing_fields" }, allowed, 400);
        await env.DB.prepare("DELETE FROM submissions WHERE id = ?").bind(id).run();
        return json({ ok: true }, allowed);
      }

      // Depuración masiva: todo, mayores de N días, o coincidentes con búsqueda.
      if (url.pathname === "/admin/purge" && request.method === "POST") {
        let sql = "";
        let args = [];
        if (adminBody.all === true) {
          sql = "DELETE FROM submissions";
        } else if (Number.isFinite(adminBody.olderThanDays) && adminBody.olderThanDays > 0) {
          sql = "DELETE FROM submissions WHERE created_at < datetime('now', ?)";
          args = [`-${parseInt(adminBody.olderThanDays, 10)} days`];
        } else if (String(adminBody.q ?? "").trim()) {
          const q = String(adminBody.q).trim().slice(0, 80).replace(/[%_]/g, "");
          sql = "DELETE FROM submissions WHERE email LIKE ? OR name LIKE ? OR company LIKE ?";
          args = [`%${q}%`, `%${q}%`, `%${q}%`];
        } else {
          return json({ error: "missing_fields" }, allowed, 400);
        }
        const result = await env.DB.prepare(sql).bind(...args).run();
        return json({ ok: true, deleted: result.meta?.changes ?? 0 }, allowed);
      }

      return json({ error: "not_found" }, allowed, 404);
    }

    if (url.pathname !== "/contacto") return json({ error: "not_found" }, allowed, 404);
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, allowed, 405);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "invalid_json" }, allowed, 400);
    }

    // Honeypot: los bots rellenan el campo oculto; se acepta en silencio sin guardar.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return json({ ok: true }, allowed);
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim().slice(0, 40);
    const company = String(body.company ?? "").trim().slice(0, 120);
    const country = String(body.country ?? "").trim().slice(0, 60);
    const message = String(body.message ?? "").trim();
    const locale = String(body.locale ?? "").slice(0, 5);

    // Soluciones de interés y consentimientos de la política de datos.
    const products = String(body.products ?? "").trim().slice(0, 400);
    const isTrue = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";
    const consent = isTrue(body.consent);
    const marketingOptin = isTrue(body.marketing_optin);

    // El consentimiento de la política de tratamiento de datos es obligatorio.
    if (!consent) return json({ error: "consent_required" }, allowed, 400);

    if (!name || !email || !EMAIL_RE.test(email) || !message) {
      return json({ error: "missing_fields" }, allowed, 400);
    }

    // Turnstile opcional: si hay secreta configurada, valida el token del widget.
    if (env.TURNSTILE_SECRET) {
      const token = String(body.turnstileToken ?? "");
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token }),
      })
        .then((r) => r.json())
        .catch(() => null);
      if (!verify?.success) return json({ error: "captcha_failed" }, allowed, 400);
    }

    // Límite simple por IP: 5 envíos por hora para prevenir abuso.
    const ip = request.headers.get("CF-Connecting-IP") ?? "";
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM submissions WHERE ip = ? AND created_at > datetime('now', '-1 hour')"
    )
      .bind(ip)
      .first();
    if ((recent?.n ?? 0) >= 5) return json({ error: "rate_limited" }, allowed, 429);

    // Hora de Colombia (UTC-5 fijo, sin horario de verano) para referencia local.
    const nowCO = new Date(Date.now() - 5 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");

    await env.DB.prepare(
      "INSERT INTO submissions (name, email, phone, company, country, message, locale, ip, user_agent, created_at_co, products, consent, marketing_optin) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(
        name.slice(0, 120),
        email.slice(0, 160),
        phone,
        company,
        country,
        message.slice(0, 4000),
        locale,
        ip,
        (request.headers.get("User-Agent") ?? "").slice(0, 250),
        nowCO,
        products,
        consent ? 1 : 0,
        marketingOptin ? 1 : 0
      )
      .run();

    // Notificación por correo a los destinatarios configurados (Resend).
    // NOTIFY_TO admite varios destinatarios separados por coma.
    const recipients = String(env.NOTIFY_TO ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (env.RESEND_API_KEY && recipients.length) {
      const summary = [
        "Nuevo mensaje desde el formulario de contacto de soluzia.com.co",
        "",
        `Nombre:    ${name}`,
        `Correo:    ${email}`,
        `Teléfono:  ${phone || "(no indicado)"}`,
        `Empresa:   ${company || "(no indicada)"}`,
        `País:      ${country || "(no indicado)"}`,
        `Idioma:    ${locale || "(n/d)"}`,
        `Soluciones: ${products || "(no indicadas)"}`,
        `Consentimiento: ${consent ? "Aceptado" : "NO"}`,
        `Com. comerciales: ${marketingOptin ? "Acepta" : "No"}`,
        `Recibido:  ${new Date().toISOString()}`,
        "",
        "Mensaje:",
        message,
      ].join("\n");
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.NOTIFY_FROM ?? "SoluzIA Web <onboarding@resend.dev>",
          to: recipients,
          subject: `Nuevo contacto de ${name} (${email}) — soluzia.com.co`,
          text: summary,
        }),
      }).catch(() => {});
    }

    return json({ ok: true }, allowed);
  },
};
