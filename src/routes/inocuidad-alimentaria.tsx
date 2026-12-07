// Redirección permanente del slug antiguo /inocuidad-alimentaria hacia /foodassure (conserva enlaces ya compartidos).
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/inocuidad-alimentaria")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/foodassure", statusCode: 301 });
  },
});
