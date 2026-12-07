import { describe, expect, it } from "vitest";

// Regresión del dato de contacto en todos los documentos publicados.
const pages = import.meta.glob<string>("../content/pages/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

describe("Teléfono colombiano vigente", () => {
  it("retira 3053271595 de todas las páginas y publica 3053193439 en Contacto", () => {
    expect(Object.keys(pages).length).toBeGreaterThanOrEqual(13);
    for (const html of Object.values(pages)) {
      const digits = html.replace(/[\s().-]/g, "");
      expect(digits).not.toContain("3053271595");
    }
  });

  it("el pie de página ya no muestra datos personales de contacto", () => {
    for (const html of Object.values(pages)) {
      const footer = html.slice(html.indexOf('<footer class="site-footer">'));
      expect(footer).not.toContain("federico.urzola@soluzia.co");
      expect(footer).not.toContain("tel:");
    }
  });

  it("marca el nuevo número desde el enlace telefónico de contacto", () => {
    expect(pages["../content/pages/Contacto.html"]).toContain('href="tel:+573053193439"');
  });
});