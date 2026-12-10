// /blog (exacto) no existe como página (los artículos son /blog/fsma-204 y
// /blog/trazabilidad, enlazados desde /eventos). Esta ruta aterriza /blog en
// la página de Eventos y Blog. GitHub Pages la sirve vía 404.html y el router
// redirige client-side. No prerenderizar.
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/eventos", replace: true });
  },
});
