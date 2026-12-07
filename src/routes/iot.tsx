// Página "IoT" del sitio SoluzIA (contenido en src/content/pages/IoT.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/IoT.html?raw";

const title = "Gestión de flotas y monitoreo IoT | SoluzIA IoT";
const description = "Controle flotas, activos y personal en campo con geolocalización, sensores, alertas y tableros conectados a su operación con SoluzIA IoT.";

export const Route = createFileRoute("/iot")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/iot",
    alternates: { es: "/iot", en: "/en/iot" },
    title,
    description,
    label: "SoluzIA IoT",
    service: { name: "SoluzIA IoT", type: "Gestión de flotas, activos y monitoreo IoT" },
  }),
  component: IotPage,
});

function IotPage() {
  return <SoluziaPage html={html} />;
}
