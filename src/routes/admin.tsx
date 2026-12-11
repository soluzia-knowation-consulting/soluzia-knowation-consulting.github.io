// Portal interno de administración del formulario de contacto.
// Autenticación real contra el worker (api.soluzia.com.co): el front no guarda
// contraseñas ni secretos; solo el token de sesión temporal en sessionStorage.
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

const API = "https://api.soluzia.com.co";
const TOKEN_KEY = "soluzia_admin_token";

interface Submission {
  id: number;
  created_at: string;
  created_at_co: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  message: string;
  locale: string;
  products: string;
  consent: number;
  marketing_optin: number;
  notes: string | null;
}

export const Route = createFileRoute("/admin")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Portal interno | SoluzIA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));

  if (!token) {
    return <LoginScreen onLogin={(t) => setToken(t)} />;
  }
  return <Dashboard token={token} onLogout={() => setToken(null)} />;
}

function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(response.status === 429 ? "Demasiados intentos. Espere una hora." : "Credenciales incorrectas.");
        return;
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      onLogin(data.token);
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-foreground">Portal SoluzIA</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">Acceso restringido al equipo interno.</p>
        <label className="block text-sm font-medium text-foreground">
          Usuario
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
            className="mt-1 mb-4 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="block text-sm font-medium text-foreground">
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </label>
        {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="mt-6 w-full rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {busy ? "Verificando…" : "Entrar"}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [rows, setRows] = useState<Submission[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [purgeDays, setPurgeDays] = useState("");
  const [purgeConfirm, setPurgeConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);

  const api = useCallback(
    async (path: string, init?: RequestInit) => {
      const response = await fetch(`${API}${path}`, {
        ...init,
        headers: { ...init?.headers, Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        setUnauthorized(true);
        throw new Error("unauthorized");
      }
      return response;
    },
    [token],
  );

  const load = useCallback(
    async (targetPage = page, q = query) => {
      setBusy(true);
      setMessage("");
      try {
        const response = await api(`/admin/submissions?page=${targetPage}&q=${encodeURIComponent(q)}`);
        const data = await response.json();
        setRows(data.rows ?? []);
        setTotal(data.total ?? 0);
        setNoteDrafts(
          Object.fromEntries((data.rows ?? []).map((r: Submission) => [r.id, r.notes ?? ""])),
        );
      } catch {
        setMessage("No se pudo cargar la lista.");
      } finally {
        setBusy(false);
      }
    },
    [api, page, query],
  );

  useEffect(() => {
    load(1, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (unauthorized) {
      sessionStorage.removeItem(TOKEN_KEY);
      onLogout();
    }
  }, [unauthorized, onLogout]);

  const pages = Math.max(1, Math.ceil(total / 50));

  const saveNote = async (id: number) => {
    const note = noteDrafts[id] ?? "";
    await api("/admin/note", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, note }),
    });
    setMessage("Nota guardada.");
  };

  const removeRow = async (id: number) => {
    if (!window.confirm(`¿Borrar el envío #${id}? Esta acción no se puede deshacer.`)) return;
    await api("/admin/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  };

  const exportCsv = async () => {
    const response = await api(`/admin/submissions?format=csv&q=${encodeURIComponent(query)}`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `contactos-soluzia-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const purgeOlder = async () => {
    const days = parseInt(purgeDays, 10);
    if (!Number.isFinite(days) || days <= 0) {
      setMessage("Indique un número de días válido.");
      return;
    }
    if (!window.confirm(`¿Borrar TODOS los envíos con más de ${days} días?`)) return;
    const response = await api("/admin/purge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ olderThanDays: days }),
    });
    const data = await response.json();
    setMessage(`Depuración: ${data.deleted} envíos borrados.`);
    load(1);
  };

  const purgeAll = async () => {
    if (purgeConfirm !== "BORRAR") {
      setMessage('Escriba BORRAR para confirmar.');
      return;
    }
    const response = await api("/admin/purge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ all: true }),
    });
    const data = await response.json();
    setPurgeConfirm("");
    setMessage(`Depuración total: ${data.deleted} envíos borrados.`);
    load(1);
  };

  const purgeSearchResults = async () => {
    if (!query.trim()) {
      setMessage("Use el buscador y luego este botón para depurar lo encontrado.");
      return;
    }
    if (!window.confirm(`¿Borrar todos los envíos que coinciden con "${query}"?`)) return;
    const response = await api("/admin/purge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: query }),
    });
    const data = await response.json();
    setMessage(`Depuración por búsqueda: ${data.deleted} envíos borrados.`);
    load(1);
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Envíos del formulario</h1>
            <p className="text-sm text-muted-foreground">{total} en total</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportCsv}
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Exportar CSV
            </button>
            <button
              onClick={() => {
                sessionStorage.removeItem(TOKEN_KEY);
                onLogout();
              }}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
            >
              Salir
            </button>
          </div>
        </header>

        <div className="mb-4 flex flex-wrap items-end gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setQuery(search);
                setPage(1);
                load(1, search);
              }
            }}
            placeholder="Buscar por correo, nombre, empresa, mensaje o solución…"
            className="min-w-64 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          />
          <button
            onClick={() => {
              setQuery(search);
              setPage(1);
              load(1, search);
            }}
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
          >
            Buscar
          </button>
          <button
            onClick={purgeSearchResults}
            className="rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Depurar búsqueda
          </button>
        </div>

        <div className="mb-6 flex flex-wrap items-end gap-2 rounded-lg border border-border bg-card p-3">
          <label className="text-xs font-semibold text-muted-foreground">
            Depurar mayores de
            <input
              type="number"
              min={1}
              value={purgeDays}
              onChange={(e) => setPurgeDays(e.target.value)}
              placeholder="90"
              className="ml-2 w-20 rounded-md border border-input bg-background px-2 py-1.5 text-sm"
            />
            días
          </label>
          <button onClick={purgeOlder} className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50">
            Ejecutar
          </button>
          <span className="mx-2 h-6 w-px bg-border" />
          <label className="text-xs font-semibold text-muted-foreground">
            Borrar TODO (escriba BORRAR)
            <input
              value={purgeConfirm}
              onChange={(e) => setPurgeConfirm(e.target.value.toUpperCase())}
              className="ml-2 w-24 rounded-md border border-input bg-background px-2 py-1.5 text-sm"
            />
          </label>
          <button onClick={purgeAll} className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700">
            Borrar todo
          </button>
        </div>

        {message && <p className="mb-4 text-sm font-medium text-primary">{message}</p>}

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Fecha (CO)</th>
                <th className="p-3">Contacto</th>
                <th className="p-3">Empresa / País</th>
                <th className="p-3">Soluciones</th>
                <th className="p-3">Mensaje</th>
                <th className="p-3">Nota interna</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-6 text-center text-muted-foreground">
                    {busy ? "Cargando…" : "Sin envíos para mostrar."}
                  </td>
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-border align-top">
                  <td className="p-3 font-mono">{row.id}</td>
                  <td className="p-3 whitespace-nowrap">{row.created_at_co}</td>
                  <td className="p-3">
                    <div className="font-semibold">{row.name}</div>
                    <div className="text-muted-foreground">{row.email}</div>
                    <div className="text-muted-foreground">{row.phone}</div>
                    <div className="mt-1 flex gap-1 text-[10px] font-bold">
                      {row.consent === 1 ? (
                        <span className="rounded bg-green-100 px-1.5 py-0.5 text-green-700">DATOS OK</span>
                      ) : (
                        <span className="rounded bg-red-100 px-1.5 py-0.5 text-red-700">SIN CONSENTIMIENTO</span>
                      )}
                      {row.marketing_optin === 1 && (
                        <span className="rounded bg-blue-100 px-1.5 py-0.5 text-blue-700">MARKETING</span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {row.company || "—"}
                    <div className="text-muted-foreground">{row.country}</div>
                  </td>
                  <td className="p-3 text-muted-foreground">{row.products || "—"}</td>
                  <td className="p-3 max-w-64 text-muted-foreground">
                    {row.message.length > 140 ? `${row.message.slice(0, 140)}…` : row.message}
                  </td>
                  <td className="p-3">
                    <textarea
                      value={noteDrafts[row.id] ?? ""}
                      onChange={(e) => setNoteDrafts((d) => ({ ...d, [row.id]: e.target.value }))}
                      rows={2}
                      className="w-full rounded-md border border-input bg-background px-2 py-1.5 text-xs"
                      placeholder="Nota interna…"
                    />
                    <button
                      onClick={() => saveNote(row.id)}
                      className="mt-1 rounded border border-border px-2 py-1 text-xs font-semibold hover:bg-muted"
                    >
                      Guardar nota
                    </button>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => removeRow(row.id)}
                      className="rounded border border-red-300 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <button
            disabled={page <= 1}
            onClick={() => {
              const next = page - 1;
              setPage(next);
              load(next);
            }}
            className="rounded-md border border-border px-4 py-2 font-semibold disabled:opacity-40"
          >
            ← Anterior
          </button>
          <span className="text-muted-foreground">
            Página {page} de {pages}
          </span>
          <button
            disabled={page >= pages}
            onClick={() => {
              const next = page + 1;
              setPage(next);
              load(next);
            }}
            className="rounded-md border border-border px-4 py-2 font-semibold disabled:opacity-40"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}
