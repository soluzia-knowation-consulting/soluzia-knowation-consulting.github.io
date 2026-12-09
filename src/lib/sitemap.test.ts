import { describe, expect, it } from "vitest";
import { assertPrerenderedPath, contentFileFor, routeFileCandidates, sitemapXML, uniqueURLs } from "../../scripts/sitemap.mjs";

const BASE = "https://soluzia.com.co";

describe("Sitemap generado en el postbuild", () => {
  it("mapea cada ruta prerenderizada a sus archivos de ruta candidatos", () => {
    expect(routeFileCandidates("/")).toEqual(["src/routes/index.tsx"]);
    expect(routeFileCandidates("/trace/")).toEqual(["src/routes/trace.tsx", "src/routes/trace.index.tsx"]);
    expect(routeFileCandidates("/en/")).toEqual(["src/routes/en.tsx", "src/routes/en.index.tsx"]);
    expect(routeFileCandidates("/en/blog/fsma-204/")).toEqual([
      "src/routes/en.blog.fsma-204.tsx",
      "src/routes/en.blog.fsma-204.index.tsx",
    ]);
  });

  it("rechaza rutas que no son páginas prerenderizadas", () => {
    expect(() => assertPrerenderedPath("sin-slash")).toThrow();
    expect(() => assertPrerenderedPath("/sin-slash-final")).toThrow();
    expect(() => routeFileCandidates("/doble//slash/")).toThrow();
  });

  it("encuentra el HTML de contenido que importa una ruta", () => {
    expect(contentFileFor('import html from "@/content/pages/Main.html?raw";')).toBe(
      "src/content/pages/Main.html",
    );
    expect(contentFileFor('import html from "@/content/pages/en/FSMA.html?raw";')).toBe(
      "src/content/pages/en/FSMA.html",
    );
    expect(contentFileFor("export const Route = createFileRoute('/')({});")).toBeNull();
  });

  it("deduplica rutas repetidas en URLs absolutas ordenadas", () => {
    const urls = uniqueURLs(BASE, ["/trace/", "/", "/trace/", "/en/"]);
    expect(urls).toEqual([`${BASE}/`, `${BASE}/en/`, `${BASE}/trace/`]);
  });

  it("emite lastmod por URL cuando existe y omite la etiqueta cuando no", () => {
    const xml = sitemapXML(BASE, ["/", "/trace/"], { "/": "2026-12-09" });
    expect(xml).toContain(`<loc>${BASE}/</loc><lastmod>2026-12-09</lastmod>`);
    expect(xml).toContain(`<loc>${BASE}/trace/</loc></url>`);
    expect(xml).not.toContain(`<loc>${BASE}/trace/</loc><lastmod>`);
  });
});
