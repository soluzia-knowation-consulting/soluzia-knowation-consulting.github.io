// Página "FSMA" del sitio SoluzIA (contenido en src/content/pages/FSMA.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/FSMA.html?raw";

const title = "Consultoría FSMA 204 e inocuidad | SoluzIA FoodAssure";
const description = "Prepare su plan de trazabilidad para exportar alimentos a Estados Unidos: diagnóstico, identificación de brechas y asesoría FSMA 204 de SoluzIA.";

export const Route = createFileRoute("/foodassure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/foodassure",
    alternates: { es: "/foodassure", en: "/en/foodassure" },
    title,
    description,
    label: "SoluzIA FoodAssure",
    service: { name: "SoluzIA FoodAssure", type: "Consultoría FSMA 204 e inocuidad alimentaria" },
  }),
  component: FsmaPage,
});

function FsmaPage() {
  return <SoluziaPage html={html} />;
}
