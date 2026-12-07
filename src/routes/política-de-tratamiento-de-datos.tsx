// Documento legal estático: conserva el contenido y permite migrarlo sin dependencias.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Politica.html?raw";

const title = "Política de tratamiento de datos personales | SoluzIA";
const description = "Consulte la política de datos personales de SoluzIA: finalidades del tratamiento, derechos de los titulares, autorizaciones y canales de atención.";

export const Route = createFileRoute("/política-de-tratamiento-de-datos")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/política-de-tratamiento-de-datos",
    alternates: { es: "/política-de-tratamiento-de-datos", en: "/en/privacy-policy" },
    title,
    description,
    label: "Política de tratamiento de datos",
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return <SoluziaPage html={html} />;
}