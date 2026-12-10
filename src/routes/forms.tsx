// Página "Forms" del sitio SoluzIA (contenido en src/content/pages/Forms.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Forms.html?raw";

const title = "Digitalización de documentos con OCR + IA | SoluzIA Forms";
const description = "Digitalice documentos escaneados, fotografías y PDF con OCR + IA. SoluzIA Forms extrae información para sus procesos sin transcribirla a mano.";
const keywords = [
  "digitalización de documentos", "OCR", "gestión documental", "digitalizar documentos",
  "reconocimiento óptico de caracteres", "extracción de datos de documentos",
  "digitalización con IA", "archivo digital", "documentos escaneados",
  "transformación digital de documentos", "Colombia",
];

export const Route = createFileRoute("/forms")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/forms",
    alternates: { es: "/forms", en: "/en/forms" },
    title,
    description,
    keywords,
    label: "SoluzIA Forms",
    service: { name: "SoluzIA Forms", type: "Digitalización de documentos con reconocimiento óptico de caracteres" },
  }),
  component: FormsPage,
});

function FormsPage() {
  return <SoluziaPage html={html} />;
}
