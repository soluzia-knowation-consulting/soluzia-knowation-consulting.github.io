// Página "Blog-Exportar" del sitio SoluzIA (contenido en src/content/pages/Blog-Exportar.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-Exportar.html?raw";

const title = "Exportar alimentos desde Colombia: FSMA 204 | Blog SoluzIA";
const description = "Guía para exportar alimentos desde Colombia a Estados Unidos con FSMA 204: la Lista de Trazabilidad de la FDA, los CTE y KDE, el plan de trazabilidad y la respuesta en 24 horas.";
const keywords = [
  "exportar alimentos", "exportaciones de alimentos", "exportar alimentos desde Colombia",
  "exportar alimentos a Estados Unidos", "FSMA 204", "normas FDA", "cumplimiento FSMA 204",
  "trazabilidad de alimentos", "Lista de Trazabilidad FDA", "CTE", "KDE",
  "plan de trazabilidad", "Colombia", "piscicultura", "exportación de frutas",
];

export const Route = createFileRoute("/blog/exportar-alimentos")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/blog/exportar-alimentos",
    alternates: { es: "/blog/exportar-alimentos", en: "/en/blog/exporting-food" },
    title,
    description,
    keywords,
    label: "Exportar alimentos desde Colombia",
    articleHeadline: "Cómo exportar alimentos desde Colombia cumpliendo FSMA 204",
  }),
  component: BlogExportarPage,
});

function BlogExportarPage() {
  return <SoluziaPage html={html} />;
}
