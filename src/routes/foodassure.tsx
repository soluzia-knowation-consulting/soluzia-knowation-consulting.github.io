// Página "FSMA" del sitio SoluzIA (contenido en src/content/pages/FSMA.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/FSMA.html?raw";

const title = "Cumplimiento FSMA 204 y normas FDA | SoluzIA FoodAssure";
const description = "Consultoría para cumplir la regla FSMA 204 de la FDA: diagnóstico, mapa CTE/KDE, plan de trazabilidad y simulacro de 24 horas para exportar a EE. UU.";
const keywords = [
  "FSMA 204", "regla FSMA 204", "FDA", "inocuidad alimentaria", "trazabilidad alimentaria",
  "plan de trazabilidad", "CTE", "KDE", "exportar alimentos a Estados Unidos",
  "consultoría FSMA 204 Colombia", "Food Traceability List", "respuesta en 24 horas",
  "empresas exportadoras de alimentos", "Colombia",
  "cumplimiento FSMA", "cumplimiento FSMA 204", "cumplimiento normas FDA",
  "aseguramiento FSMA", "aseguramiento FDA", "aseguramiento FSMA 204",
  "consultoría para cumplimiento FSMA", "consultoría para cumplimiento FSMA 204",
  "normas FSMA", "normas FDA", "exportaciones de alimentos", "exportar alimentos",
  "inocuidad alimentaria Colombia", "consultoría FSMA 204 Latinoamérica",
  "exportar alimentos desde Colombia",
];
const faq = [
  {
    question: "¿Mi producto está cubierto?",
    answer: "Depende del alimento, las actividades de su empresa y las exenciones que puedan aplicar. En el diagnóstico revisamos su caso y le orientamos sobre los siguientes pasos.",
  },
  {
    question: "¿Qué plazo tengo para responder a una solicitud de la FDA?",
    answer: "Para ciertos registros y solicitudes, la regla establece un plazo de 24 horas o el plazo razonable que la FDA acuerde.",
  },
  {
    question: "¿Necesito contratar SoluzIA Trace?",
    answer: "No. Puede recibir los entregables de la consultoría y continuar con las herramientas que ya utiliza.",
  },
  {
    question: "¿La consultoría certifica mi cumplimiento?",
    answer: "No. La FDA no certifica el cumplimiento de esta regla. La consultoría le ayuda a entender sus obligaciones y preparar su operación.",
  },
];

export const Route = createFileRoute("/foodassure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/foodassure",
    alternates: { es: "/foodassure", en: "/en/foodassure" },
    title,
    description,
    label: "SoluzIA FoodAssure",
    keywords,
    faq,
    service: { name: "SoluzIA FoodAssure", type: "Consultoría FSMA 204 e inocuidad alimentaria" },
  }),
  component: FsmaPage,
});

function FsmaPage() {
  return <SoluziaPage html={html} />;
}
