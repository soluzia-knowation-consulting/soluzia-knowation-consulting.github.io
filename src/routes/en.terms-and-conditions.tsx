// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Terminos.html?raw";

export const Route = createFileRoute("/en/terms-and-conditions")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/terms-and-conditions",
    title: "Terms and conditions of use of the website | SoluzIA",
    description: "Read SoluzIA’s terms and conditions: website use, intellectual property, data protection, responsibilities and contact channels.",
    label: "Terms and conditions",
    lang: "en",
    alternates: { es: "/terminos-y-condiciones", en: "/en/terms-and-conditions" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
