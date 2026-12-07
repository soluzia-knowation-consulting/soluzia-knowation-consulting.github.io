// /ia aterriza en /agentic (IA agéntica). La ruta no está enlazada ni en el
// sitemap: GitHub Pages la sirve vía 404.html, el SPA arranca y el router
// redirige client-side. No prerenderizar.
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ia")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/agentic", replace: true });
  },
});
