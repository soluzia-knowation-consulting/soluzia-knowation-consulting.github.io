// Página "IoT" del sitio SoluzIA (contenido en src/content/pages/IoT.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/IoT.html?raw";

const title = "Gestión de flotas, rastreo vehicular y monitoreo IoT | SoluzIA IoT";
const description = "Controle flotas, activos y personal en campo con geolocalización, sensores, alertas y una torre de control para transporte propio y tercerizado.";
const keywords = [
  "gestión de flotas", "rastreo vehicular", "torre de control", "monitoreo IoT",
  "rastreo satelital", "monitoreo GPS", "telemetría de vehículos",
  "transporte propio y tercerizado", "control de flotas", "sensores IoT",
  "monitoreo de activos", "logística en tiempo real", "Colombia",
];

export const Route = createFileRoute("/iot")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/iot",
    alternates: { es: "/iot", en: "/en/iot" },
    title,
    description,
    keywords,
    label: "SoluzIA IoT",
    service: { name: "SoluzIA IoT", type: "Gestión de flotas, rastreo vehicular y monitoreo IoT" },
  }),
  component: IotPage,
});

function IotPage() {
  return <SoluziaPage html={html} />;
}
