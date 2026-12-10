// Página "GPT" del sitio SoluzIA (contenido en src/content/pages/GPT.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/GPT.html?raw";

const title = "Producción y trazabilidad de alimentos | SoluzIA Optima";
const description = "Digitalice registros de producción, etiquetado y trazabilidad de alimentos desde la cosecha y transformación hasta la distribución con SoluzIA Optima.";
const keywords = [
  "software agro", "tecnología agro", "software para agroindustria",
  "software de producción de alimentos", "trazabilidad desde la cosecha",
  "etiquetado de alimentos", "registros de producción", "planta de producción",
  "agroindustria", "Colombia",
];

export const Route = createFileRoute("/optima")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/optima",
    alternates: { es: "/optima", en: "/en/optima" },
    title,
    description,
    keywords,
    label: "SoluzIA Optima",
    service: { name: "SoluzIA Optima", type: "Gestión de producción y trazabilidad de alimentos" },
  }),
  component: GPTPage,
});

function GPTPage() {
  return <SoluziaPage html={html} />;
}
