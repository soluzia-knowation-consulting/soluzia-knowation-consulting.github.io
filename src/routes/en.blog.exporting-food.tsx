// English version of the exporting article (content in src/content/pages/en/Blog-Exportar.html).
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Blog-Exportar.html?raw";

export const Route = createFileRoute("/en/blog/exporting-food")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/blog/exporting-food",
    title: "Exporting food from Colombia: FSMA 204 | SoluzIA Blog",
    description: "Guide to exporting food from Colombia to the United States under FSMA 204: the FDA Food Traceability List, CTEs, KDEs, the traceability plan and the 24-hour response.",
    label: "Exporting food from Colombia",
    lang: "en",
    keywords: [
      "exporting food", "food exports", "exporting food from Colombia",
      "food exports to the United States", "FSMA 204", "FDA regulations",
      "FSMA 204 compliance", "food traceability", "Food Traceability List",
      "CTE", "KDE", "traceability plan", "Colombia", "aquaculture", "fruit exports",
    ],
    alternates: { es: "/blog/exportar-alimentos", en: "/en/blog/exporting-food" },
    articleHeadline: "How to export food from Colombia under FSMA 204",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
