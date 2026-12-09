import { describe, expect, it } from "vitest";
import { pageHead, serializeStructuredData } from "./seo";

describe("Identidad de las páginas en buscadores", () => {
  it("ubica los artículos ingleses dentro del blog en inglés", () => {
    const head = pageHead({ path: "/en/blog/fsma-204", title: "FSMA 204", description: "FDA", label: "FSMA 204", articleHeadline: "FSMA 204", lang: "en" });
    const data = JSON.parse(head.scripts[0]?.children ?? "{}") as { "@graph": Array<Record<string, unknown>> };
    const breadcrumb = data["@graph"].find((entry) => entry["@type"] === "BreadcrumbList");
    expect(breadcrumb?.["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://soluzia.com.co/en" },
      { "@type": "ListItem", position: 2, name: "Events & Blog", item: "https://soluzia.com.co/en/events" },
      { "@type": "ListItem", position: 3, name: "FSMA 204", item: "https://soluzia.com.co/en/blog/fsma-204" },
    ]);
  });
  it("conserva la dirección propia de Forms al construir enlaces canónicos", () => {
    const head = pageHead({ path: "/forms", title: "Forms", description: "Documentos", label: "Forms" });
    expect(head.links).toEqual([{ rel: "canonical", href: "https://soluzia.com.co/forms" }]);
    expect(head.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content)
      .toBe("https://soluzia.com.co/forms");
  });

  it("codifica el slug de la política sin cambiar la página de destino", () => {
    const head = pageHead({ path: "/política-de-tratamiento-de-datos", title: "Política", description: "Datos", label: "Política" });
    expect(head.links[0]?.href).toBe("https://soluzia.com.co/pol%C3%ADtica-de-tratamiento-de-datos");
  });

  it("vincula cada servicio con su propia página y con la empresa", () => {
    const head = pageHead({ path: "/trace", title: "Trace", description: "Trazabilidad", label: "Trace", service: { name: "SoluzIA Trace", type: "Trazabilidad" } });
    const data = JSON.parse(head.scripts[0]?.children ?? "{}") as { "@graph": Array<Record<string, unknown>> };
    const service = data["@graph"].find((entry) => entry["@type"] === "Service");
    expect(service?.["url"]).toBe("https://soluzia.com.co/trace");
    expect(service?.["provider"]).toEqual({ "@id": "https://soluzia.com.co/#organization" });
    expect(service?.["mainEntityOfPage"]).toEqual({ "@id": "https://soluzia.com.co/trace#webpage" });
  });

  it("ubica los artículos dentro de Eventos y Blog, no dentro de las soluciones", () => {
    const head = pageHead({ path: "/blog/fsma-204", title: "FSMA 204", description: "Regla FDA", label: "FSMA 204", articleHeadline: "FSMA 204" });
    const data = JSON.parse(head.scripts[0]?.children ?? "{}") as { "@graph": Array<Record<string, unknown>> };
    const breadcrumb = data["@graph"].find((entry) => entry["@type"] === "BreadcrumbList");
    expect(breadcrumb?.["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://soluzia.com.co/" },
      { "@type": "ListItem", position: 2, name: "Eventos y Blog", item: "https://soluzia.com.co/eventos" },
      { "@type": "ListItem", position: 3, name: "FSMA 204", item: "https://soluzia.com.co/blog/fsma-204" },
    ]);
  });

  it("impide cerrar el script desde un valor sin perder el dato original", () => {
    const data = { headline: "</script><script>alert(1)</script>" };
    const serialized = serializeStructuredData(data);
    expect(serialized).not.toContain("</script>");
    expect(JSON.parse(serialized)).toEqual(data);
  });
  it("publica las preguntas frecuentes como FAQPage en los datos estructurados", () => {
    const head = pageHead({
      path: "/trace", title: "Trace", description: "Trazabilidad", label: "Trace",
      faq: [{ question: "¿Qué etapas cubre?", answer: "Recepción, empaque, almacenamiento y despacho." }],
    });
    const data = JSON.parse(head.scripts[0]?.children ?? "{}") as { "@graph": Array<Record<string, unknown>> };
    const faq = data["@graph"].find((entry) => entry["@type"] === "FAQPage");
    expect(faq?.["mainEntity"]).toEqual([
      { "@type": "Question", name: "¿Qué etapas cubre?", acceptedAnswer: { "@type": "Answer", text: "Recepción, empaque, almacenamiento y despacho." } },
    ]);
  });

  it("comparte la imagen por defecto con dimensiones para vistas previas", () => {
    const head = pageHead({ path: "/trace", title: "Trace", description: "Trazabilidad", label: "Trace" });
    expect(head.meta.find((tag) => "property" in tag && tag.property === "og:image")?.content)
      .toBe("https://soluzia.com.co/assets/soluzia-0.jpg");
    expect(head.meta.find((tag) => "property" in tag && tag.property === "og:image:width")?.content).toBe("1600");
    expect(head.meta.find((tag) => "property" in tag && tag.property === "og:image:height")?.content).toBe("900");
    expect(head.meta.find((tag) => "name" in tag && tag.name === "twitter:image")?.content)
      .toBe("https://soluzia.com.co/assets/soluzia-0.jpg");
  });

  it("respeta la imagen propia de cada página al compartirla", () => {
    const head = pageHead({ path: "/trace", title: "Trace", description: "Trazabilidad", label: "Trace", image: "/assets/soluzia-2.jpg" });
    expect(head.meta.find((tag) => "property" in tag && tag.property === "og:image")?.content)
      .toBe("https://soluzia.com.co/assets/soluzia-2.jpg");
    expect(head.meta.find((tag) => "name" in tag && tag.name === "twitter:image")?.content)
      .toBe("https://soluzia.com.co/assets/soluzia-2.jpg");
  });

  it("declara el título, la descripción y la dirección canónica de cada página", () => {
    const head = pageHead({ path: "/foodassure", title: "Consultoría FSMA 204", description: "Diagnóstico y plan", label: "FoodAssure" });
    expect(head.meta.find((tag) => "title" in tag)?.title).toBe("Consultoría FSMA 204");
    expect(head.meta.find((tag) => "name" in tag && tag.name === "description")?.content).toBe("Diagnóstico y plan");
    expect(head.links[0]).toEqual({ rel: "canonical", href: "https://soluzia.com.co/foodassure" });
  });

  it("enlaza los idiomas y la dirección por defecto de las páginas traducidas", () => {
    const head = pageHead({ path: "/en/trace", title: "Trace", description: "Traceability", label: "Trace", lang: "en", alternates: { es: "/trace", en: "/en/trace" } });
    expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "es", href: "https://soluzia.com.co/trace" });
    expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "en", href: "https://soluzia.com.co/en/trace" });
    expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "x-default", href: "https://soluzia.com.co/trace" });
  });

  it("declara la portada en inglés con su propia dirección y su pareja en español", () => {
    const head = pageHead({ path: "/en", title: "Home", description: "English", label: "SoluzIA", lang: "en", home: true, alternates: { es: "/", en: "/en" } });
    expect(head.links[0]).toEqual({ rel: "canonical", href: "https://soluzia.com.co/en" });
    expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "es", href: "https://soluzia.com.co/" });
    expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "en", href: "https://soluzia.com.co/en" });
    const data = JSON.parse(head.scripts[0]?.children ?? "{}") as { "@graph": Array<Record<string, unknown>> };
    expect(data["@graph"][0]?.["inLanguage"]).toBe("en");
    expect(data["@graph"].some((entry) => entry["@type"] === "BreadcrumbList")).toBe(false);
  });
});
