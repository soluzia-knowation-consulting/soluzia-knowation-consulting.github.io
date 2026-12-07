// Postbuild para GitHub Pages: genera sitemap.xml y 404.html en .output/public.
//
// - sitemap.xml: el handler de servidor de src/routes/sitemap[.]xml.ts no puede
//   ejecutarse en Pages (solo archivos estáticos), así que lo pre-generamos
//   recorriendo el HTML prerenderizado. Las rutas con staticData.sitemap:true son
//   exactamente las que el crawler prerenderiza, y las excluidas (gpt,
//   ia-agentica, inocuidad-alimentaria) quedan cubiertas client-side vía 404.html.
// - 404.html: GitHub Pages lo sirve en cualquier ruta sin archivo estático; el SPA
//   arranca allí y el router de TanStack resuelve la ruta client-side.
import { copyFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PUBLIC_DIR = ".output/public";
// Debe coincidir con BASE_URL de src/routes/sitemap[.]xml.ts y con el CNAME.
const BASE_URL = "https://soluzia.com.co";

/** Rutas de todas las páginas prerenderizadas: index.html -> "/", en/index.html -> "/en/". */
async function prerenderedPaths(dir, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const paths = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      paths.push(...(await prerenderedPaths(join(dir, entry.name), `${prefix}/${entry.name}`)));
    } else if (entry.name === "index.html") {
      paths.push(prefix === "" ? "/" : `${prefix}/`);
    }
  }
  return paths.sort();
}

function sitemapXML(baseURL, paths) {
  const escape = (value) =>
    value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
  const origin = new URL(baseURL);
  const urls = [...new Set(paths.map((p) => new URL(p, origin).href))].sort();
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls
    .map((href) => `<url><loc>${escape(href)}</loc></url>`)
    .join("")}</urlset>`;
}

const paths = await prerenderedPaths(PUBLIC_DIR);
await writeFile(join(PUBLIC_DIR, "sitemap.xml"), sitemapXML(BASE_URL, paths));
await copyFile(join(PUBLIC_DIR, "index.html"), join(PUBLIC_DIR, "404.html"));
console.log(`[postbuild] sitemap.xml con ${paths.length} URLs y 404.html generados.`);
