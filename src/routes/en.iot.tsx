// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/IoT.html?raw";

export const Route = createFileRoute("/en/iot")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/iot",
    title: "Fleet management, vehicle tracking & IoT monitoring | SoluzIA IoT",
    description: "Manage fleets, assets and field staff with geolocation, sensors, alerts and a control tower for owned and third-party transport.",
    label: "SoluzIA IoT",
    lang: "en",
    keywords: [
      "fleet management", "vehicle tracking", "control tower", "IoT monitoring",
      "GPS fleet tracking", "fleet telematics", "asset monitoring",
      "owned and third-party transport", "real-time logistics", "IoT sensors", "Colombia",
    ],
    alternates: { es: "/iot", en: "/en/iot" },
    service: { name: "SoluzIA IoT", type: "Fleet management, vehicle tracking and IoT monitoring" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
