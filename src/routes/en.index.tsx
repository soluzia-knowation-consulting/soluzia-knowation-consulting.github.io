// Versión en inglés de la página principal (contenido en src/content/pages/en/Main.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Main.html?raw";

const title = "SoluzIA | Technology that empowers your operations";
const description = "We understand the challenges of your operation in depth and turn them into tailored solutions: process consulting, food traceability (FSMA 204), software, IoT and artificial intelligence in Colombia and the United States.";
const keywords = [
  "food traceability", "FSMA 204", "food safety", "HACCP",
  "process consulting", "custom software development", "software development Colombia",
  "document digitization", "OCR", "fleet management", "IoT monitoring",
  "AI agents", "artificial intelligence", "digital transformation",
  "food industry", "Colombia", "United States",
  "agritech", "agtech", "agriculture technology", "agribusiness software",
  "food industry technology", "technology company Colombia",
  "technology solutions Latin America",
];
const portfolio = [
  { name: "SoluzIA Trace — Food traceability software", url: "/en/trace" },
  { name: "SoluzIA FoodAssure — FSMA 204 and food safety consulting", url: "/en/foodassure" },
  { name: "SoluzIA Forms — Document digitization with OCR and AI", url: "/en/forms" },
  { name: "SoluzIA Optima — Production and plant traceability", url: "/en/optima" },
  { name: "SoluzIA IoT — Fleet management and IoT monitoring", url: "/en/iot" },
  { name: "SoluzIA Agentic — AI agents for businesses", url: "/en/agentic" },
];

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en",
    title,
    description,
    label: "SoluzIA",
    lang: "en",
    home: true,
    keywords,
    portfolio,
    alternates: { es: "/", en: "/en" },
  }),
  component: EnglishMainPage,
});

function EnglishMainPage() {
  return <SoluziaPage html={html} />;
}
