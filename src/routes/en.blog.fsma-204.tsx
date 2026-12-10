// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Blog-FSMA204.html?raw";

export const Route = createFileRoute("/en/blog/fsma-204")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/blog/fsma-204",
    title: "FSMA 204: FDA rule requirements and how to prepare | SoluzIA Blog",
    description: "Learn what FSMA 204 requires, who it applies to, CTEs and KDEs, and how to comply with the FDA rule for food exports to the United States.",
    label: "FSMA 204: requirements and preparation",
    lang: "en",
    keywords: [
      "FSMA regulations", "FDA regulations", "FSMA 204", "FDA traceability rule",
      "FSMA compliance", "FSMA 204 compliance", "FSMA 204 requirements",
      "food exports to the United States", "food traceability", "Food Traceability List",
    ],
    alternates: { es: "/blog/fsma-204", en: "/en/blog/fsma-204" },
    articleHeadline: "FSMA 204: what the FDA traceability rule is and how to prepare to export to the United States",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
