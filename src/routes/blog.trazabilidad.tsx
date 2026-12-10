// Página "Blog-Trazabilidad" del sitio SoluzIA (contenido en src/content/pages/Blog-Trazabilidad.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-Trazabilidad.html?raw";

const title = "Trazabilidad de alimentos por lote | Blog SoluzIA Trace";
const description = "Cómo conectar la historia de cada lote, consultar trazabilidad hacia adelante y atrás y organizar registros de alimentos con SoluzIA Trace.";
const keywords = [
  "trazabilidad de alimentos", "trazabilidad Colombia", "trazabilidad alimentaria",
  "trazabilidad por lote", "trazabilidad hacia adelante y hacia atrás",
  "exportar alimentos", "exportaciones de alimentos", "piscicultura",
  "registros de trazabilidad", "software de trazabilidad",
];

export const Route = createFileRoute("/blog/trazabilidad")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/blog/trazabilidad",
    alternates: { es: "/blog/trazabilidad", en: "/en/blog/traceability" },
    title,
    description,
    keywords,
    label: "Trazabilidad de alimentos por lote",
    articleHeadline: "Trazabilidad de alimentos por lote: cómo SoluzIA Trace conecta la historia de cada lote",
  }),
  component: BlogTrazabilidadPage,
});

function BlogTrazabilidadPage() {
  return <SoluziaPage html={html} />;
}
