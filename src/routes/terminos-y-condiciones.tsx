// Documento legal estático: utiliza el estilo de lectura de la política de datos.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Terminos.html?raw";

export const Route = createFileRoute("/terminos-y-condiciones")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/terminos-y-condiciones",
    alternates: { es: "/terminos-y-condiciones", en: "/en/terms-and-conditions" },
    title: "Términos y condiciones de uso del sitio web | SoluzIA",
    description: "Consulte los términos y condiciones de SoluzIA: uso del sitio web, propiedad intelectual, protección de datos, responsabilidades y canales de contacto.",
    label: "Términos y condiciones",
  }),
  component: TerminosPage,
});

function TerminosPage() {
  return <SoluziaPage html={html} />;
}