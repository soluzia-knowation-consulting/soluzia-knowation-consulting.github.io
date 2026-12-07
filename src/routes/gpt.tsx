// Redirección permanente del slug antiguo /gpt hacia /optima (conserva enlaces ya compartidos).
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/gpt")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/optima", statusCode: 301 });
  },
});
