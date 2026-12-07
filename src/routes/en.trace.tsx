// Versión en inglés de SoluzIA Trace (contenido en src/content/pages/en/Trace.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Trace.html?raw";

const title = "Food traceability software | SoluzIA Trace";
const description = "Connect the records of every lot, trace forward and backward, and prepare information for FSMA 204 with SoluzIA Trace.";

export const Route = createFileRoute("/en/trace")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/trace",
    title,
    description,
    label: "SoluzIA Trace",
    lang: "en",
    alternates: { es: "/trace", en: "/en/trace" },
    service: { name: "SoluzIA Trace", type: "Food traceability software" },
  }),
  component: EnglishTracePage,
});

function EnglishTracePage() {
  return <SoluziaPage html={html} />;
}
