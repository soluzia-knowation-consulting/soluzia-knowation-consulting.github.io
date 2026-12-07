// Página "Main" del sitio SoluzIA (contenido en src/content/pages/Main.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Main.html?raw";

const title = "SoluzIA | Software de trazabilidad, FSMA 204 e IA";
const description = "Consultoría FSMA 204, software de trazabilidad de alimentos, digitalización de documentos e IA para empresas en Colombia y Estados Unidos.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/",
    title,
    description,
    label: "SoluzIA",
    alternates: { es: "/", en: "/en" },
  }),
  component: MainPage,
});

function MainPage() {
  return <SoluziaPage html={html} />;
}
