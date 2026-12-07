// Página "Blog-FSMA204" del sitio SoluzIA (contenido en src/content/pages/Blog-FSMA204.html)
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-FSMA204.html?raw";

const title = "FSMA 204: requisitos y cómo prepararse | Blog SoluzIA";
const description = "Conozca qué exige FSMA 204, a quién aplica, los eventos CTE y datos KDE, y cómo preparar la trazabilidad para exportar alimentos a Estados Unidos.";

export const Route = createFileRoute("/blog/fsma-204")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/blog/fsma-204",
    alternates: { es: "/blog/fsma-204", en: "/en/blog/fsma-204" },
    title,
    description,
    label: "FSMA 204: requisitos y preparación",
    articleHeadline: "FSMA 204: qué es la regla de trazabilidad de la FDA y cómo prepararse para exportar a Estados Unidos",
  }),
  component: BlogFsma204Page,
});

function BlogFsma204Page() {
  return <SoluziaPage html={html} />;
}
