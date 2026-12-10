// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Contacto.html?raw";

export const Route = createFileRoute("/en/contact")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/contact",
    title: "Contact and business advisory | SoluzIA",
    description: "Talk with SoluzIA about food traceability, FSMA 204, IoT, digitization and artificial intelligence. Request an initial consultation.",
    label: "Contact",
    lang: "en",
    keywords: [
      "FSMA compliance consulting", "food traceability advisory",
      "FSMA 204 consulting", "food traceability software Colombia",
      "contact SoluzIA",
    ],
    alternates: { es: "/contacto", en: "/en/contact" },
    pageType: "ContactPage",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
