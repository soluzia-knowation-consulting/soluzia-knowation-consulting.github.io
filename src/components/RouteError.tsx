import { useEffect } from "react";
import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { isUnauthorizedError } from "@/lib/unauthorized-redirect";

/** Frontera compartida: las páginas con 401 vuelven siempre al inicio español. */
export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const shouldRedirect = isUnauthorizedError(error) && router.state.location.pathname !== "/";

  useEffect(() => {
    if (shouldRedirect) {
      void router.navigate({ to: "/", replace: true });
      return;
    }
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error, router, shouldRedirect]);

  if (shouldRedirect) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button onClick={() => { void router.invalidate().then(() => reset()); }}>Try again</Button>
          <Button asChild variant="outline"><Link to="/">Go home</Link></Button>
        </div>
      </div>
    </div>
  );
}