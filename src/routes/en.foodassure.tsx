// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/FSMA.html?raw";

export const Route = createFileRoute("/en/foodassure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/foodassure",
    title: "FSMA 204 and food safety consulting | SoluzIA FoodAssure",
    description: "Prepare your traceability plan to export food to the United States: assessment, gap identification and FSMA 204 consulting from SoluzIA.",
    label: "SoluzIA FoodAssure",
    lang: "en",
    alternates: { es: "/foodassure", en: "/en/foodassure" },
    service: { name: "SoluzIA FoodAssure", type: "FSMA 204 and food safety consulting" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
