// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Forms.html?raw";

export const Route = createFileRoute("/en/forms")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/forms",
    title: "Document digitization with OCR + AI | SoluzIA Forms",
    description: "Digitize scanned documents, photographs and PDFs with OCR + AI. SoluzIA Forms extracts information for your processes without manual transcription.",
    label: "SoluzIA Forms",
    lang: "en",
    keywords: [
      "document digitization", "OCR", "document management", "digitize documents",
      "optical character recognition", "document data extraction",
      "AI document processing", "digital archive", "scanned documents",
      "intelligent document processing", "Colombia",
    ],
    alternates: { es: "/forms", en: "/en/forms" },
    service: { name: "SoluzIA Forms", type: "Document digitization with optical character recognition" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
