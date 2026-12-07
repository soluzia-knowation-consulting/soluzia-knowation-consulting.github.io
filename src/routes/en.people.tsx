// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/People.html?raw";

export const Route = createFileRoute("/en/people")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/people",
    title: "Human resources and shift management | SoluzIA People",
    description: "Connect shifts, time clock records and human resources management with your operation. SoluzIA People organizes workforce and workday information.",
    label: "SoluzIA People",
    lang: "en",
    alternates: { es: "/people", en: "/en/people" },
    service: { name: "SoluzIA People", type: "Human resources and shift management" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
