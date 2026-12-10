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
    description: "Connect rotating shifts, attendance records and performance evaluation for your workforce with your operation. SoluzIA People.",
    label: "SoluzIA People",
    lang: "en",
    keywords: [
      "human resources management", "shifts", "rotating shifts", "shift scheduling",
      "attendance tracking", "time clock records", "payroll", "workforce",
      "performance evaluation", "performance management", "human resources Colombia",
      "HR software", "workforce management",
    ],
    alternates: { es: "/people", en: "/en/people" },
    service: { name: "SoluzIA People", type: "Human resources and shift management" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
