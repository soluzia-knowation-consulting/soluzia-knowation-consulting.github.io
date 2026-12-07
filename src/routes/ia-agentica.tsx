// Redirección permanente del slug antiguo /ia-agentica hacia /agentic (conserva enlaces ya compartidos).
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ia-agentica")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/agentic", statusCode: 301 });
  },
});
