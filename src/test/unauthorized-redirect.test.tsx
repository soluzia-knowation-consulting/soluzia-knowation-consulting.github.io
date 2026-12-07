import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RouteError } from "@/components/RouteError";
import { isUnauthorizedError, unauthorizedPageRedirect } from "@/lib/unauthorized-redirect";

vi.mock("@/lib/lovable-error-reporting", () => ({ reportLovableError: vi.fn() }));
afterEach(cleanup);

describe("Redirección de páginas 401 al inicio español", () => {
  it.each([{ status: 401 }, { statusCode: 401 }, { response: { status: 401 } }, { cause: { status: 401 } }])(
    "reconoce el estado HTTP explícito %j", (error) => expect(isUnauthorizedError(error)).toBe(true),
  );

  it.each([403, 404, 500])("no redirige otros errores HTTP (%i)", (status) => {
    expect(isUnauthorizedError({ status })).toBe(false);
  });

  it.each(["/forms", "/en/forms", "/en/trace", "/ruta-restringida"])(
    "redirige la apertura directa de %s a / con 302", (path) => {
      const response = unauthorizedPageRedirect(new Request(`https://soluzia.com.co${path}`, {
        headers: { accept: "text/html" },
      }), "router", { statusCode: 401 });
      expect(response?.status).toBe(302);
      expect(response?.headers.get("location")).toBe("/");
      expect(response?.headers.get("cache-control")).toBe("no-store");
    },
  );

  it("evita bucles si el inicio español falla", () => {
    expect(unauthorizedPageRedirect(new Request("https://soluzia.com.co/", {
      headers: { accept: "text/html" },
    }), "router", { status: 401 })).toBeUndefined();
  });

  it("conserva el 401 de funciones y APIs sin redirigir", () => {
    const request = new Request("https://soluzia.com.co/api/private", { headers: { accept: "text/html" } });
    expect(unauthorizedPageRedirect(request, "router", { status: 401 })).toBeUndefined();
    expect(unauthorizedPageRedirect(request, "serverFn", { status: 401 })).toBeUndefined();
    expect(unauthorizedPageRedirect(new Request("https://soluzia.com.co/forms"), "router", { status: 401 })).toBeUndefined();
  });

  it.each(["/forms", "/en/forms"])("al navegar desde %s muestra el inicio español", async (path) => {
    const root = createRootRoute({ component: Outlet, errorComponent: RouteError });
    const home = createRoute({ getParentRoute: () => root, path: "/", component: () => <h1>Inicio en español</h1> });
    const failed = createRoute({ getParentRoute: () => root, path, loader: () => { throw { statusCode: 401 }; } });
    const router = createRouter({
      routeTree: root.addChildren([home, failed]),
      history: createMemoryHistory({ initialEntries: [path] }),
      defaultErrorComponent: RouteError,
      defaultPendingMinMs: 0,
    });
    render(<RouterProvider router={router} />);
    await waitFor(() => expect(screen.getByRole("heading", { name: "Inicio en español" })).toBeInTheDocument());
    expect(router.state.location.pathname).toBe("/");
  });
});