// Postbuild para GitHub Pages: genera sitemap.xml y 404.html en .output/public.
//
// - sitemap.xml: el handler de servidor de src/routes/sitemap[.]xml.ts no puede
//   ejecutarse en Pages (solo archivos estáticos), así que lo pre-generamos
//   recorriendo el HTML prerenderizado. Las rutas con staticData.sitemap:true son
//   exactamente las que el crawler prerenderiza, y las excluidas (gpt,
//   ia-agentica, inocuidad-alimentaria) quedan cubiertas client-side vía 404.html.
//   Cada URL lleva <lastmod>: la fecha del último commit que toca su archivo de
//   ruta y el HTML de contenido que importa (fallback: último commit del repo).
// - 404.html: GitHub Pages lo sirve en cualquier ruta sin archivo estático; el SPA
//   arranca allí y el router de TanStack resuelve la ruta client-side.
import { copyFile, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { routeFileCandidates, contentFileFor, sitemapXML } from "./sitemap.mjs";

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

/** Fecha (%cs) del último commit que toca los archivos; fallback: último commit del repo. */
function lastmodFor(files) {
  const log = (args) =>
    execFileSync("git", ["log", "-1", "--format=%cs", ...args], { encoding: "utf8" }).trim();
  try {
    if (files.length > 0) {
      const date = log(["--", ...files]);
      if (date) return date;
    }
  } catch {
    // Archivos sin historial: usar el fallback.
  }
  return log([]);
}

/** Archivos fuente de una ruta: su route file (el primer candidato que exista)
 *  y el HTML de contenido que importa. */
async function sourceFilesFor(prerenderedPath) {
  const candidates = routeFileCandidates(prerenderedPath);
  for (const routeFile of candidates) {
    try {
      const routeSource = await readFile(routeFile, "utf8");
      const contentFile = contentFileFor(routeSource);
      return contentFile ? [routeFile, contentFile] : [routeFile];
    } catch {
      // Probar el siguiente candidato (hoja vs. índice de directorio).
    }
  }
  return candidates;
}

// El portal interno /admin es de acceso privado: no se publica en el sitemap.
const EXCLUDED_FROM_SITEMAP = new Set(["/admin/"]);

const paths = (await prerenderedPaths(PUBLIC_DIR)).filter((p) => !EXCLUDED_FROM_SITEMAP.has(p));
const lastmodByPath = {};
for (const path of paths) {
  lastmodByPath[path] = await lastmodFor(await sourceFilesFor(path));
}
await writeFile(join(PUBLIC_DIR, "sitemap.xml"), sitemapXML(BASE_URL, paths, lastmodByPath));
await copyFile(join(PUBLIC_DIR, "index.html"), join(PUBLIC_DIR, "404.html"));
const withLastmod = Object.values(lastmodByPath).filter(Boolean).length;
console.log(`[postbuild] sitemap.xml con ${paths.length} URLs (${withLastmod} con lastmod) y 404.html generados.`);
