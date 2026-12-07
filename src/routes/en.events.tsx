// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Eventos.html?raw";

export const Route = createFileRoute("/en/events")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/events",
    title: "FSMA 204 and traceability webinars and guides | SoluzIA",
    description: "Watch the FSMA 204 webinar recordings and explore food traceability guides for companies exporting to the United States.",
    label: "Events & Blog",
    lang: "en",
    alternates: { es: "/eventos", en: "/en/events" },
    pageType: "CollectionPage",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
