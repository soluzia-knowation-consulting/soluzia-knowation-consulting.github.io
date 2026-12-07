// Página "Trace" del sitio SoluzIA (contenido en src/content/pages/Trace.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Trace.html?raw";

const title = "Software de trazabilidad de alimentos | SoluzIA Trace";
const description = "Conecte los registros de cada lote, consulte trazabilidad hacia adelante y atrás y prepare información para FSMA 204 con SoluzIA Trace.";

export const Route = createFileRoute("/trace")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/trace",
    title,
    description,
    label: "SoluzIA Trace",
    alternates: { es: "/trace", en: "/en/trace" },
    service: { name: "SoluzIA Trace", type: "Software de trazabilidad de alimentos" },
  }),
  component: TracePage,
});

function TracePage() {
  return <SoluziaPage html={html} />;
}
