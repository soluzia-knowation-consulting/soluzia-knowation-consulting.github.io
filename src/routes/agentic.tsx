// Página "IA" del sitio SoluzIA (contenido en src/content/pages/IA.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/IA.html?raw";

const title = "Agentes de IA para empresas | SoluzIA Agentic";
const description = "Agentes de inteligencia artificial para soporte, ventas y atención al cliente, conectados al conocimiento, los canales y sistemas de su empresa.";

export const Route = createFileRoute("/agentic")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/agentic",
    alternates: { es: "/agentic", en: "/en/agentic" },
    title,
    description,
    label: "SoluzIA Agentic",
    service: { name: "SoluzIA Agentic", type: "Agentes de inteligencia artificial para empresas" },
  }),
  component: IaPage,
});

function IaPage() {
  return <SoluziaPage html={html} />;
}
