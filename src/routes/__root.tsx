import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { RouteError } from "@/components/RouteError";
import { languageForPath, serializeStructuredData, siteStructuredData } from "@/lib/seo";
import { SITE_VERSION } from "@/generated/version";
import { VoiceWidget } from "@/components/VoiceWidget";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // La raíz no es una página: no entra al sitemap, pero sus hijas sí pueden.
  staticData: { sitemap: false },
  head: () => ({
    // Solo datos generales aquí; cada página declara su título, descripción y URL canónica.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "SoluzIA" },
      { property: "og:site_name", content: "SoluzIA" },
      { property: "og:locale", content: "es_CO" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: serializeStructuredData(siteStructuredData) }],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700;800;900&display=swap" },
      { rel: "icon", href: "/favicon.png?v=20261207", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=20261207", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: RouteError,
});

function RootShell({ children }: { children: ReactNode }) {
  // El idioma del documento sigue a la ruta para lectores de pantalla y buscadores.
  const lang = useRouterState({ select: (state) => languageForPath(state.location.pathname) });
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {/* Versión discreta del sitio, generada por scripts/version.mjs. */}
        <span
          aria-hidden="true"
          className="fixed bottom-1 left-1 z-10 text-[10px] text-muted-foreground/40 select-none"
        >
          v{SITE_VERSION}
        </span>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <VoiceWidget />
    </QueryClientProvider>
  );
}
