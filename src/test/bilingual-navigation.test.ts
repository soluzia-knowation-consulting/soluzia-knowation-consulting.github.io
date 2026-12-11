import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

const pages = import.meta.glob<string>("../content/pages/**/*.html", {
  query: "?raw", import: "default", eager: true,
});

// Cada dirección inglesa debe tener su par español, sin perder el idioma al navegar.
const pairs = [
  ["Main", "/", "/en"], ["Trace", "/trace", "/en/trace"],
  ["FSMA", "/foodassure", "/en/foodassure"], ["GPT", "/optima", "/en/optima"],
  ["People", "/people", "/en/people"], ["Forms", "/forms", "/en/forms"],
  ["IA", "/agentic", "/en/agentic"], ["IoT", "/iot", "/en/iot"],
  ["Eventos", "/eventos", "/en/events"], ["Contacto", "/contacto", "/en/contact"],
  ["Blog-FSMA204", "/blog/fsma-204", "/en/blog/fsma-204"],
  ["Blog-Trazabilidad", "/blog/trazabilidad", "/en/blog/traceability"],
  ["Blog-Exportar", "/blog/exportar-alimentos", "/en/blog/exporting-food"],
  ["Blog-QR", "/blog/trazabilidad-qr", "/en/blog/qr-traceability"],
  ["Politica", "/política-de-tratamiento-de-datos", "/en/privacy-policy"],
  ["Terminos", "/terminos-y-condiciones", "/en/terms-and-conditions"],
] as const;

describe("Navegación bilingüe completa", () => {
  it.each(pairs)("%s cambia de idioma hacia su misma página", (name, es, en) => {
    for (const [folder, target] of [["", en], ["en/", es]] as const) {
      const doc = new DOMParser().parseFromString(pages[`../content/pages/${folder}${name}.html`] ?? "", "text/html");
      expect(doc.querySelector(".lang-switch a")?.getAttribute("href")).toBe(target);
    }
  });

  it("todos los enlaces internos ingleses conservan el idioma y abren una ruta existente", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const [name] of pairs) {
      const doc = new DOMParser().parseFromString(pages[`../content/pages/en/${name}.html`] ?? "", "text/html");
      for (const link of doc.querySelectorAll("a[href]")) {
        const href = link.getAttribute("href");
        if (!href?.startsWith("/") || link.classList.contains("lang-option")) continue;
        expect(href.startsWith("/en"), `${name}: ${href}`).toBe(true);
        const pathname = href.split("#")[0];
        if (!pathname) throw new Error("Enlace sin dirección");
        const matched = router.matchRoutes(pathname).at(-1);
        expect(matched?.routeId, href).toBe(pathname === "/en" ? "/en/" : pathname);
      }
    }
  });
});