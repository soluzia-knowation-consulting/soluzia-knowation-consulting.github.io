// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/IA.html?raw";

export const Route = createFileRoute("/en/agentic")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/agentic",
    title: "AI agents for business | SoluzIA Agentic",
    description: "Artificial intelligence agents for support, sales and customer service, connected to your company’s knowledge, channels and systems.",
    label: "SoluzIA Agentic",
    lang: "en",
    alternates: { es: "/agentic", en: "/en/agentic" },
    service: { name: "SoluzIA Agentic", type: "Artificial intelligence agents for business" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
