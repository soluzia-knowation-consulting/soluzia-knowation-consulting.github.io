// Página "Contacto" del sitio SoluzIA (contenido en src/content/pages/Contacto.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Contacto.html?raw";

const title = "Contacto y asesoría empresarial | SoluzIA";
const description = "Converse con SoluzIA sobre trazabilidad de alimentos, FSMA 204, IoT, digitalización e inteligencia artificial. Solicite una sesión inicial.";
const keywords = [
  "consultoría cumplimiento FSMA", "asesoría trazabilidad de alimentos",
  "consultoría FSMA 204", "software trazabilidad alimentos Colombia",
  "contacto SoluzIA",
];

export const Route = createFileRoute("/contacto")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/contacto",
    alternates: { es: "/contacto", en: "/en/contact" },
    title,
    description,
    label: "Contacto",
    keywords,
    pageType: "ContactPage",
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return <SoluziaPage html={html} />;
}
