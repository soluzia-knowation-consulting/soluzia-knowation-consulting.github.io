// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Politica.html?raw";

export const Route = createFileRoute("/en/privacy-policy")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/privacy-policy",
    title: "Personal data protection policy | SoluzIA",
    description: "Read SoluzIA’s personal data policy: purposes of processing, data subject rights, authorizations and contact channels.",
    label: "Personal data protection policy",
    lang: "en",
    alternates: { es: "/política-de-tratamiento-de-datos", en: "/en/privacy-policy" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
