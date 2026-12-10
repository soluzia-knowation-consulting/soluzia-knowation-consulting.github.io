// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Blog-Trazabilidad.html?raw";

export const Route = createFileRoute("/en/blog/traceability")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/blog/traceability",
    title: "Lot-level food traceability | SoluzIA Trace Blog",
    description: "How to connect the history of every lot, trace forward and backward, and organize food records with SoluzIA Trace.",
    label: "Lot-level food traceability",
    lang: "en",
    keywords: [
      "food traceability", "lot traceability", "traceability Colombia",
      "trace forward and backward", "food export records",
      "traceability software", "food safety records",
    ],
    alternates: { es: "/blog/trazabilidad", en: "/en/blog/traceability" },
    articleHeadline: "Lot-level food traceability: how SoluzIA Trace connects the history of every lot",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
