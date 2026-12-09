// Funciones puras del sitemap, compartidas por postbuild.mjs y las pruebas.
// Mantener este archivo sin efectos secundarios ni acceso a disco/red.

/** Valida una ruta prerenderizada: "/" o "/segmento/sub/" con slash final. */
export function assertPrerenderedPath(path) {
  if (typeof path !== "string" || !/^\/([^\s/]+\/)*$/.test(path)) {
    throw new Error(`Ruta prerenderizada inválida: ${String(path)}`);
  }
  return path;
}

/** Ruta prerenderizada → archivos de ruta candidatos, en orden de prioridad.
 *  "/trace/" es hoja (trace.tsx); "/en/" es índice de directorio (en.index.tsx);
 *  el postbuild usa el primero que exista. */
export function routeFileCandidates(prerenderedPath) {
  assertPrerenderedPath(prerenderedPath);
  const segments = prerenderedPath.replace(/^\//, "").replace(/\/$/, "").split("/");
  if (segments[0] === "") return ["src/routes/index.tsx"];
  const base = segments.join(".");
  return [`src/routes/${base}.tsx`, `src/routes/${base}.index.tsx`];
}

/** HTML de contenido que importa una ruta, según su `import ... ?raw`. */
export function contentFileFor(routeSource) {
  const match = routeSource.match(/@\/content\/pages\/([^"'?\s]+\.html)/);
  return match ? `src/content/pages/${match[1]}` : null;
}

/** Deduplica URLs absolutas y las ordena de forma estable. */
export function uniqueURLs(baseURL, paths) {
  const origin = new URL(baseURL);
  const seen = new Set();
  for (const path of paths) {
    seen.add(new URL(assertPrerenderedPath(path), origin).href);
  }
  return [...seen].sort();
}

const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c],
  );

/** Genera el sitemap; cada entrada puede llevar <lastmod> (fecha YYYY-MM-DD). */
export function sitemapXML(baseURL, paths, lastmodByPath = {}) {
  const origin = new URL(baseURL);
  const urls = uniqueURLs(baseURL, paths);
  const originHref = new URL(baseURL).href; // termina en "/"
  const entries = urls.map((href) => {
    // La URL queda percent-encodada (válida para <loc>), pero la clave de lastmod
    // se decodifica para coincidir con la ruta prerenderizada (ej. "política-...").
    const path = href.startsWith(originHref)
      ? decodeURIComponent(`/${href.slice(originHref.length)}`)
      : "/";
    const lastmod = lastmodByPath[path];
    return `<url><loc>${escape(href)}</loc>${lastmod ? `<lastmod>${escape(lastmod)}</lastmod>` : ""}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;
}
