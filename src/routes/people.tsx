// Página "People" del sitio SoluzIA (contenido en src/content/pages/People.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/People.html?raw";

const title = "Gestión de recursos humanos y turnos | SoluzIA People";
const description = "Conecte turnos rotativos, marcaciones de asistencia y evaluación del desempeño de su planta de personal con la operación. SoluzIA People.";
const keywords = [
  "gestión de recursos humanos", "turnos", "turnos rotativos", "programación de turnos",
  "control de asistencia", "marcaciones", "nómina", "planta de personal",
  "evaluación del desempeño", "gestión del desempeño", "recursos humanos Colombia",
  "software de recursos humanos", "gestión de personal", "jornadas laborales",
];

export const Route = createFileRoute("/people")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/people",
    alternates: { es: "/people", en: "/en/people" },
    title,
    description,
    keywords,
    label: "SoluzIA People",
    service: { name: "SoluzIA People", type: "Gestión de recursos humanos y turnos" },
  }),
  component: PeoplePage,
});

function PeoplePage() {
  return <SoluziaPage html={html} />;
}
