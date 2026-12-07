// Página "People" del sitio SoluzIA (contenido en src/content/pages/People.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/People.html?raw";

const title = "Gestión de recursos humanos y turnos | SoluzIA People";
const description = "Conecte turnos, marcaciones y gestión de recursos humanos con su operación. SoluzIA People organiza la información de su personal y jornada.";

export const Route = createFileRoute("/people")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/people",
    alternates: { es: "/people", en: "/en/people" },
    title,
    description,
    label: "SoluzIA People",
    service: { name: "SoluzIA People", type: "Gestión de recursos humanos y turnos" },
  }),
  component: PeoplePage,
});

function PeoplePage() {
  return <SoluziaPage html={html} />;
}
