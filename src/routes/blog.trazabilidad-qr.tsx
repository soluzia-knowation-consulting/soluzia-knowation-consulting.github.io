// Página "Blog-QR" del sitio SoluzIA (contenido en src/content/pages/Blog-QR.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-QR.html?raw";

const title = "Trazabilidad con QR: del lote a la historia | Blog SoluzIA";
const description = "El QR que cumple FSMA 204 puede llevar al consumidor a la historia del productor, las certificaciones y el recorrido del lote: trazabilidad complementaria.";
const keywords = [
  "trazabilidad con QR", "código QR de trazabilidad", "QR en alimentos",
  "trazabilidad de alimentos", "trazabilidad complementaria", "historia del productor",
  "transparencia alimentaria", "certificaciones de alimentos", "BAP", "GlobalG.A.P.",
  "HACCP", "FSMA 204", "trazabilidad por lote", "exportadores de alimentos",
  "etiquetas QR", "Colombia",
];

export const Route = createFileRoute("/blog/trazabilidad-qr")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/blog/trazabilidad-qr",
    alternates: { es: "/blog/trazabilidad-qr", en: "/en/blog/qr-traceability" },
    title,
    description,
    keywords,
    label: "Trazabilidad con QR",
    articleHeadline: "Trazabilidad con QR: del lote a la historia del productor",
  }),
  component: BlogQrPage,
});

function BlogQrPage() {
  return <SoluziaPage html={html} />;
}
