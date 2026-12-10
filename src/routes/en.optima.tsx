// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/GPT.html?raw";

export const Route = createFileRoute("/en/optima")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/optima",
    title: "Food production and traceability | SoluzIA Optima",
    description: "Digitize production records, labeling and food traceability from harvest and processing through to distribution with SoluzIA Optima.",
    label: "SoluzIA Optima",
    lang: "en",
    keywords: [
      "agribusiness software", "agriculture technology", "food production software",
      "harvest traceability", "food labeling", "production records",
      "food processing plant", "food manufacturing software", "Colombia",
    ],
    alternates: { es: "/optima", en: "/en/optima" },
    service: { name: "SoluzIA Optima", type: "Food production and traceability management" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
