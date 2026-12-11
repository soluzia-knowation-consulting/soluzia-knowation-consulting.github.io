// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/FSMA.html?raw";

const title = "FSMA 204 Compliance & FDA Food Safety | SoluzIA FoodAssure";
const description = "Advisory to comply with the FDA FSMA 204 rule: gap assessment, CTE/KDE traceability map, roadmap, and 24-hour mock drill for food exports to the U.S.";
const keywords = [
  "FSMA 204", "FSMA 204 rule", "FDA", "food safety", "food traceability",
  "traceability plan", "CTE", "KDE", "food exports to the United States",
  "FSMA 204 consulting", "Food Traceability List", "24-hour response",
  "food exporters", "Colombia",
  "FDA compliance", "FSMA compliance", "FSMA 204 compliance", "FSMA regulations",
  "FDA regulations", "food safety assurance", "FSMA 204 assurance",
  "food exports", "exporting food to the United States", "food safety consulting",
  "FSMA 204 consulting Latin America", "exporting food from Colombia",
];
const faq = [
  {
    question: "Is my product covered?",
    answer: "It depends on the food, your company's activities and the exemptions that may apply. In the assessment we review your case and guide you on the next steps.",
  },
  {
    question: "How long do I have to respond to an FDA request?",
    answer: "For certain records and requests, the rule sets a deadline of 24 hours or the reasonable time the FDA agrees to.",
  },
  {
    question: "Do I need to purchase SoluzIA Trace?",
    answer: "No. You can receive the consulting deliverables and continue with the tools you already use.",
  },
  {
    question: "Does the consulting certify my compliance?",
    answer: "No. The FDA does not certify compliance with this rule. The consulting helps you understand your obligations and prepare your operation.",
  },
];

export const Route = createFileRoute("/en/foodassure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/foodassure",
    title,
    description,
    label: "SoluzIA FoodAssure",
    lang: "en",
    keywords,
    faq,
    alternates: { es: "/foodassure", en: "/en/foodassure" },
    service: { name: "SoluzIA FoodAssure", type: "FSMA 204 and food safety consulting" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
