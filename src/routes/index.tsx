// Página "Main" del sitio SoluzIA (contenido en src/content/pages/Main.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Main.html?raw";

const title = "SoluzIA | Tecnología que potencia los resultados de su operación";
const description = "Entendemos a fondo los retos de su operación y los convertimos en soluciones a la medida: consultoría en procesos, trazabilidad de alimentos (FSMA 204), software, IoT e inteligencia artificial en Colombia y Estados Unidos.";
const keywords = [
  "trazabilidad de alimentos", "FSMA 204", "inocuidad alimentaria", "HACCP",
  "consultoría en procesos", "software a la medida", "desarrollo de software en Colombia",
  "digitalización de documentos", "OCR", "gestión de flotas", "monitoreo IoT",
  "agentes de IA", "inteligencia artificial", "transformación digital",
  "industria alimentaria", "software para empresas", "Colombia", "Estados Unidos",
  "agritech", "agritech Colombia", "tecnología agro", "software agro",
  "agroindustria", "tecnología para la industria de alimentos",
  "tecnología para empresas en Colombia", "soluciones tecnológicas Latinoamérica",
];
const portfolio = [
  { name: "SoluzIA Trace — Software de trazabilidad de alimentos", url: "/trace" },
  { name: "SoluzIA FoodAssure — Consultoría FSMA 204 e inocuidad alimentaria", url: "/foodassure" },
  { name: "SoluzIA Forms — Digitalización de documentos con OCR e IA", url: "/forms" },
  { name: "SoluzIA Optima — Producción y trazabilidad en planta", url: "/optima" },
  { name: "SoluzIA IoT — Gestión de flotas y monitoreo IoT", url: "/iot" },
  { name: "SoluzIA Agentic — Agentes de IA para empresas", url: "/agentic" },
];

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/",
    title,
    description,
    label: "SoluzIA",
    keywords,
    portfolio,
    alternates: { es: "/", en: "/en" },
  }),
  component: MainPage,
});

function MainPage() {
  return <SoluziaPage html={html} />;
}
