// English version of the QR traceability article (content in src/content/pages/en/Blog-QR.html).
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Blog-QR.html?raw";

export const Route = createFileRoute("/en/blog/qr-traceability")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/blog/qr-traceability",
    title: "QR traceability: the story behind every lot | SoluzIA Blog",
    description: "The QR that satisfies FSMA 204 can also take consumers to the producer's story, certifications and the lot's journey: complementary traceability.",
    label: "QR traceability",
    lang: "en",
    keywords: [
      "QR traceability", "QR code traceability", "food traceability",
      "complementary traceability", "producer story", "food transparency",
      "food certifications", "BAP", "GlobalG.A.P.", "HACCP", "FSMA 204",
      "lot traceability", "food exporters", "smart packaging", "Colombia",
    ],
    alternates: { es: "/blog/trazabilidad-qr", en: "/en/blog/qr-traceability" },
    articleHeadline: "QR traceability: from lot to the producer's story",
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
