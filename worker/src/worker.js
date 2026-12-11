// API de contacto de SoluzIA: recibe el formulario del sitio y lo persiste en D1.
// JavaScript plano, sin build. Despliegue paso a paso en worker/README.md.

const CORS = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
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
