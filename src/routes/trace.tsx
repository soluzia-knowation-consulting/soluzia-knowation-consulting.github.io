// Página "Trace" del sitio SoluzIA (contenido en src/content/pages/Trace.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Trace.html?raw";

const title = "Software de Trazabilidad Alimentaria por Lote | SoluzIA";
const description = "Conecte los registros de su operación y rastree cada lote hacia atrás y hacia adelante con código QR, sin reemplazar su software de producción.";
const keywords = [
  "software de trazabilidad alimentaria", "trazabilidad por lote", "trazabilidad de alimentos",
  "código QR de trazabilidad", "rastreo hacia atrás y adelante", "FSMA 204",
  "exportadores de alimentos", "trazabilidad para exportación", "software de trazabilidad Colombia",
  "recepción empaque almacenamiento despacho", "registros por lote", "Colombia",
  "trazabilidad Colombia", "trazabilidad alimentaria", "trazabilidad de alimentos Colombia",
  "piscicultura", "trazabilidad piscícola", "acuicultura", "trazabilidad de alimentos Latinoamérica",
];
const faq = [
  {
    question: "¿SoluzIA Trace reemplaza mi software de producción?",
    answer: "No. SoluzIA Trace es una solución de trazabilidad: no ejecuta, controla ni administra los procesos productivos. Captura, relaciona y conserva la información que esos procesos generan.",
  },
  {
    question: "¿Qué etapas cubre?",
    answer: "Recepción en planta, acondicionamiento registrado, empaque y etiquetado, almacenamiento, despacho y distribución, según la parametrización acordada para su operación.",
  },
  {
    question: "¿Cómo se identifica cada caja o empaque?",
    answer: "Con un código QR que relaciona la etiqueta de la caja o el empaque con la información autorizada para consulta.",
  },
  {
    question: "¿Puedo consultar un lote hacia atrás y hacia adelante?",
    answer: "Sí. Puede seguir el lote desde el proveedor hasta el cliente y reconstruir, desde una salida, sus antecedentes.",
  },
  {
    question: "¿Cuál es el modelo comercial?",
    answer: "Una capa de parametrización inicial más un licenciamiento anual del software. Usuarios, infraestructura, soporte e integraciones se precisan en la propuesta.",
  },
  {
    question: "¿Necesito contratar la consultoría para usar SoluzIA Trace?",
    answer: "No es obligatorio. Si necesita definir qué datos exige FSMA 204 en su caso, SoluzIA FoodAssure lo complementa.",
  },
];

export const Route = createFileRoute("/trace")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/trace",
    title,
    description,
    label: "SoluzIA Trace",
    keywords,
    faq,
    alternates: { es: "/trace", en: "/en/trace" },
    service: { name: "SoluzIA Trace", type: "Software de trazabilidad de alimentos" },
  }),
  component: TracePage,
});

function TracePage() {
  return <SoluziaPage html={html} />;
}
