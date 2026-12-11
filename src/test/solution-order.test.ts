import { describe, expect, it } from "vitest";

// Incluye las versiones traducidas (subcarpetas por idioma).
const pages = import.meta.glob<string>("../content/pages/**/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Regresión del orden de navegación solicitado, sin alterar las identidades.
const expectedOrder = ["/trace", "/foodassure", "/optima", "/people", "/forms", "/agentic", "/iot"];

function documentFor(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

describe("Orden de las soluciones", () => {
  it("mantiene las siete soluciones en el orden solicitado en todos los menús", () => {
    expect(Object.keys(pages).length).toBe(32);
    for (const [path, html] of Object.entries(pages)) {
      const links = documentFor(html).querySelectorAll(".nav-drop a");
      // Todas las soluciones en inglés conservan el idioma al navegar.
      expect(Array.from(links, (link) => link.getAttribute("href")?.replace(/^\/en(?=\/)/, "")), path).toEqual(expectedOrder);
    }
  });

  it.each(["../content/pages/Main.html", "../content/pages/en/Main.html"])(
    "presenta las soluciones de Inicio en el mismo orden que el menú (%s)",
    (file) => {
      const html = pages[file];
      if (!html) throw new Error("Falta la página de Inicio");
      const links = documentFor(html).querySelectorAll('[id="Main--soluciones"] a');
      expect(Array.from(links, (link) => link.getAttribute("href")?.replace(/^\/en(?=\/)/, ""))).toEqual(expectedOrder);
    },
  );

  it("permite cambiar de idioma entre / y /en desde ambas portadas", () => {
    const es = documentFor(pages["../content/pages/Main.html"] ?? "");
    const en = documentFor(pages["../content/pages/en/Main.html"] ?? "");
    expect(es.querySelector(".lang-switch a")?.getAttribute("href")).toBe("/en");
    expect(en.querySelector(".lang-switch a")?.getAttribute("href")).toBe("/");
  });

  it("mantiene el idioma al ir de Inicio a Trace y permite cambiarlo en Trace", () => {
    const href = (file: string, selector: string) =>
      documentFor(pages[file] ?? "").querySelector(selector)?.getAttribute("href");
    expect(href("../content/pages/Main.html", ".nav-drop a")).toBe("/trace");
    expect(href("../content/pages/en/Main.html", ".nav-drop a")).toBe("/en/trace");
    expect(href("../content/pages/Trace.html", ".lang-switch a")).toBe("/en/trace");
    expect(href("../content/pages/en/Trace.html", ".lang-switch a")).toBe("/trace");
    expect(href("../content/pages/en/Trace.html", "a.wordmark")).toBe("/en");
  });
});