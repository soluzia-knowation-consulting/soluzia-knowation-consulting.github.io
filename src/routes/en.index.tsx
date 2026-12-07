// Versión en inglés de la página principal (contenido en src/content/pages/en/Main.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Main.html?raw";

const title = "SoluzIA | Traceability software, FSMA 204 and AI";
const description = "FSMA 204 consulting, food traceability software, document digitization and AI for companies in Colombia and the United States.";

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en",
    title,
    description,
    label: "SoluzIA",
    lang: "en",
    home: true,
    alternates: { es: "/", en: "/en" },
  }),
  component: EnglishMainPage,
});

function EnglishMainPage() {
  return <SoluziaPage html={html} />;
}
