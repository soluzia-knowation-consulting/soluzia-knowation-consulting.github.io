/** Detecta estados HTTP explícitos; no confunde mensajes o errores 404 con un 401. */
export function isUnauthorizedError(error: unknown, depth = 0): boolean {
  if (!error || typeof error !== "object" || depth > 3) return false;
  if ("status" in error && (error.status === 401 || error.status === "401")) return true;
  if ("statusCode" in error && (error.statusCode === 401 || error.statusCode === "401")) return true;
  return ("response" in error && isUnauthorizedError(error.response, depth + 1)) ||
    ("cause" in error && isUnauthorizedError(error.cause, depth + 1));
}

/** Solo redirige documentos del sitio: conserva los errores de API y evita bucles en Inicio. */
export function unauthorizedPageRedirect(request: Request, handlerType: string, error: unknown): Response | undefined {
  const { pathname } = new URL(request.url);
  const isDocument = request.headers.get("sec-fetch-dest") === "document" ||
    request.headers.get("accept")?.includes("text/html");
  if (handlerType !== "router" || !isDocument ||
    !["GET", "HEAD"].includes(request.method) || pathname === "/" ||
    pathname.startsWith("/api/") || !isUnauthorizedError(error)) return;

  // Temporal y sin caché: el recurso puede volver a estar disponible posteriormente.
  return new Response(null, {
    status: 302,
    headers: { Location: "/", "Cache-Control": "no-store" },
  });
}