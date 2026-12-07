// Versión inglesa estática: misma estructura y recursos que la página en español.
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/en/IoT.html?raw";

export const Route = createFileRoute("/en/iot")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/en/iot",
    title: "Fleet management and IoT monitoring | SoluzIA IoT",
    description: "Manage fleets, assets and field staff with geolocation, sensors, alerts and dashboards connected to your operation with SoluzIA IoT.",
    label: "SoluzIA IoT",
    lang: "en",
    alternates: { es: "/iot", en: "/en/iot" },
    service: { name: "SoluzIA IoT", type: "Fleet and asset management and IoT monitoring" },
  }),
  component: EnglishPage,
});

function EnglishPage() {
  return <SoluziaPage html={html} />;
}
