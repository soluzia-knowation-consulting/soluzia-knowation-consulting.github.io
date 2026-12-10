// Página "Eventos" del sitio SoluzIA (contenido en src/content/pages/Eventos.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Eventos.html?raw";

const title = "Webinars y guías de FSMA 204 y trazabilidad | SoluzIA";
const description = "Vea las grabaciones del webinar FSMA 204 y consulte guías de trazabilidad de alimentos para empresas que exportan a Estados Unidos.";
const keywords = [
  "webinar FSMA 204", "webinar trazabilidad de alimentos", "normas FSMA",
  "guía FSMA 204", "trazabilidad de alimentos", "exportar alimentos a Estados Unidos",
];

export const Route = createFileRoute("/eventos")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/eventos",
    alternates: { es: "/eventos", en: "/en/events" },
    title,
    description,
    label: "Eventos y Blog",
    keywords,
    pageType: "CollectionPage",
  }),
  component: EventosPage,
});

function EventosPage() {
  return <SoluziaPage html={html} />;
}
