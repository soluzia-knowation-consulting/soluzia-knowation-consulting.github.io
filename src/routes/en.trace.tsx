// Versión en inglés de SoluzIA Trace (contenido en src/content/pages/en/Trace.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/Trace.html?raw";

const title = "Lot-Level Food Traceability Software | SoluzIA Trace";
const description = "Connect existing operational records and trace every lot forward and backward via QR code—without replacing your production software.";
const keywords = [
  "food traceability software", "lot-level traceability", "lot traceability",
  "QR code traceability", "trace forward and backward", "FSMA 204",
  "food exporters", "export traceability", "food traceability software Colombia",
  "receiving packing storage shipping", "lot records", "Colombia",
  "traceability Colombia", "food traceability", "food traceability Colombia",
  "aquaculture traceability", "fish farming traceability", "food traceability Latin America",
];
const faq = [
  {
    question: "Does SoluzIA Trace replace my production software?",
    answer: "No. SoluzIA Trace is a traceability solution: it does not run, control or manage production processes. It captures, links and preserves the information those processes generate.",
  },
  {
    question: "Which stages does it cover?",
    answer: "Receiving at the plant, recorded conditioning, packing and labeling, storage, shipping and distribution, according to the configuration agreed for your operation.",
  },
  {
    question: "How is each box or package identified?",
    answer: "With a QR code that links the label on the box or package to the information authorized for viewing.",
  },
  {
    question: "Can I trace a lot backward and forward?",
    answer: "Yes. You can follow the lot from supplier to customer and, starting from an outbound shipment, reconstruct its history.",
  },
  {
    question: "What is the commercial model?",
    answer: "An initial configuration phase plus an annual software license. Users, infrastructure, support and integrations are detailed in the proposal.",
  },
  {
    question: "Do I need to hire the consulting service to use SoluzIA Trace?",
    answer: "It is not required. If you need to define which data FSMA 204 requires in your case, SoluzIA FoodAssure complements it.",
  },
];

export const Route = createFileRoute("/en/trace")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/trace",
    title,
    description,
    label: "SoluzIA Trace",
    lang: "en",
    keywords,
    faq,
    alternates: { es: "/trace", en: "/en/trace" },
    service: { name: "SoluzIA Trace", type: "Food traceability software" },
  }),
  component: EnglishTracePage,
});

function EnglishTracePage() {
  return <SoluziaPage html={html} />;
}
