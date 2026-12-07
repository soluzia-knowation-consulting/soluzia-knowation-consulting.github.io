import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("abre Forms como solución propia en lugar de enviar al contacto de OCR", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/forms").at(-1)?.routeId).toBe("/forms");
  });

  it("abre la solución de producción incluida en el nuevo mockup", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/optima").at(-1)?.routeId).toBe("/optima");
  });

  it("abre la política en la dirección acentuada solicitada", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    // matchRoutes recibe el pathname ya decodificado por el historial del router.
    const pathname = decodeURI("/pol%C3%ADtica-de-tratamiento-de-datos");
    expect(router.matchRoutes(pathname).at(-1)?.routeId).toBe("/política-de-tratamiento-de-datos");
  });

  it("abre los términos y condiciones en su dirección pública", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/terminos-y-condiciones").at(-1)?.routeId).toBe("/terminos-y-condiciones");
  });
});
