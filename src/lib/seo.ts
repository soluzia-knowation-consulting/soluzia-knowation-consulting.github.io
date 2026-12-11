/** Metadatos portables: funciones puras compatibles con navegador y renderizado inicial. */
import corporateLogo from "@/assets/soluzia-consulting-logo.png.asset.json";

export const SITE_ORIGIN = "https://soluzia.com.co";
const organizationId = `${SITE_ORIGIN}/#organization`;
const websiteId = `${SITE_ORIGIN}/#website`;

type StructuredData = Record<string, unknown>;

/** Evita que el contenido de un dato cierre la etiqueta del documento HTML. */
export function serializeStructuredData(data: StructuredData): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "SoluzIA Knowation Consulting",
      legalName: "SoluzIA Knowation Consulting S.A.S.",
      url: `${SITE_ORIGIN}/`,
      logo: new URL(corporateLogo.url, SITE_ORIGIN).href,
      // Datos de contacto publicados en la página de Contacto del sitio.
      address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
      email: "federico.urzola@soluzia.co",
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer service", telephone: "+573053193439", areaServed: "CO", availableLanguage: ["es", "en"] },
        { "@type": "ContactPoint", contactType: "sales", telephone: "+18065602912", areaServed: "US", availableLanguage: ["es", "en"] },
      ],
      areaServed: [
        { "@type": "Country", name: "Colombia" },
        { "@type": "Country", name: "Estados Unidos" },
      ],
      knowsAbout: [
        "trazabilidad de alimentos", "FSMA 204", "normas FDA", "inocuidad alimentaria",
        "exportación de alimentos", "IoT", "gestión de flotas", "rastreo vehicular",
        "digitalización de documentos", "OCR", "gestión de recursos humanos",
        "agentes de inteligencia artificial", "agritech", "software para la industria de alimentos",
      ],
      sameAs: [
        "https://www.linkedin.com/company/soluzia-knowation-consulting",
        "https://www.instagram.com/soluzia.knowation.consulting",
        "https://www.tiktok.com/@soluzia",
        "https://connectamericas.com/company/soluzia-knowation-consulting-sas",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE_ORIGIN}/`,
      name: "SoluzIA",
      inLanguage: ["es", "en"],
      publisher: { "@id": organizationId },
    },
  ],
};

interface PageSeo {
  path: string;
  title: string;
  description: string;
  label: string;
  service?: { name: string; type: string };
  articleHeadline?: string;
  pageType?: "ContactPage" | "CollectionPage";
  /** Idioma del contenido; por defecto español. */
  lang?: SiteLanguage;
  /** Marca la página como portada de su idioma (sin migas de pan). */
  home?: boolean;
  /** Palabras clave orientadas a buscadores y asistentes de IA (no visibles en la página). */
  keywords?: string[];
  /** Portafolio de soluciones para que buscadores e IA lo recorran completo. */
  portfolio?: { name: string; url: string }[];
  /** Preguntas frecuentes de la página, para resultados enriquecidos y buscadores de IA. */
  faq?: { question: string; answer: string }[];
  /** Imagen para compartir en redes; por defecto la portada 1600x900. */
  image?: string;
  /** Rutas equivalentes en cada idioma, para que el buscador muestre la correcta. */
  alternates?: Record<SiteLanguage, string>;
}

export type SiteLanguage = "es" | "en";

/** Idioma de una ruta según su prefijo: /en y sus hijas están en inglés. */
export function languageForPath(pathname: string): SiteLanguage {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/** Cada página se identifica por su propia URL, nunca por la de inicio. */
export function pageHead({ path, title, description, label, service, articleHeadline, pageType, lang = "es", home, alternates, keywords, portfolio, faq, image }: PageSeo) {
  const isHome = home ?? path === "/";
  const url = new URL(path, SITE_ORIGIN).href;
  const shareImage = new URL(image ?? "/assets/soluzia-0.jpg", SITE_ORIGIN).href;
  const webpageId = `${url}#webpage`;
  const entityId = `${url}#${articleHeadline ? "article" : "service"}`;
  const graph: StructuredData[] = [{
    "@type": pageType ?? "WebPage",
    "@id": webpageId,
    url,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    ...(service || articleHeadline ? { mainEntity: { "@id": entityId } } : {}),
    ...(!isHome ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  }];

  if (!isHome) {
    // La miga inicial apunta a la portada del mismo idioma.
    const items = [lang === "en"
      ? { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/en` }
      : { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_ORIGIN}/` }];
    if (articleHeadline) {
      items.push({ "@type": "ListItem", position: 2, name: lang === "en" ? "Events & Blog" : "Eventos y Blog", item: `${SITE_ORIGIN}${lang === "en" ? "/en/events" : "/eventos"}` });
    }
    items.push({ "@type": "ListItem", position: items.length + 1, name: label, item: url });
    graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: items });
  }

  if (service) {
    graph.push({
      "@type": "Service",
      "@id": entityId,
      name: service.name,
      serviceType: service.type,
      description,
      url,
      provider: { "@id": organizationId },
      areaServed: [
        { "@type": "Country", name: "Colombia" },
        { "@type": "Country", name: lang === "en" ? "United States" : "Estados Unidos" },
      ],
      mainEntityOfPage: { "@id": webpageId },
    });
  }
  if (articleHeadline) {
    graph.push({
      "@type": "Article",
      "@id": entityId,
      headline: articleHeadline,
      description,
      url,
      inLanguage: lang,
      author: { "@id": organizationId },
      publisher: { "@id": organizationId },
      mainEntityOfPage: { "@id": webpageId },
    });
  }

  if (portfolio?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#portfolio`,
      name: lang === "en" ? "SoluzIA portfolio" : "Portafolio de SoluzIA",
      itemListElement: portfolio.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: new URL(item.url, SITE_ORIGIN).href,
      })),
    });
  }

  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords?.length ? [{ name: "keywords", content: keywords.join(", ") }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: articleHeadline ? "article" : "website" },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "900" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareImage },
      // Locale principal de cada versión: español de Colombia e inglés de EE. UU.
      { property: "og:locale", content: lang === "en" ? "en_US" : "es_CO" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(alternates
        ? [
            { rel: "alternate", hrefLang: "es", href: new URL(alternates.es, SITE_ORIGIN).href },
            // La misma página en español sirve a Colombia y a Latinoamérica.
            { rel: "alternate", hrefLang: "es-CO", href: new URL(alternates.es, SITE_ORIGIN).href },
            { rel: "alternate", hrefLang: "es-419", href: new URL(alternates.es, SITE_ORIGIN).href },
            { rel: "alternate", hrefLang: "en", href: new URL(alternates.en, SITE_ORIGIN).href },
            { rel: "alternate", hrefLang: "x-default", href: new URL(alternates.es, SITE_ORIGIN).href },
          ]
        : []),
    ],
    scripts: [{ type: "application/ld+json", children: serializeStructuredData({ "@context": "https://schema.org", "@graph": graph }) }],
  };
}