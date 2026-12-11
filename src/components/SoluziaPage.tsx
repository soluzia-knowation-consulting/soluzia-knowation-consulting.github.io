/**
 * SoluziaPage — renderiza una página del mockup SoluzIA a partir de su HTML estático.
 *
 * Por qué así: el mockup entregado es HTML/CSS final; renderizarlo tal cual garantiza
 * fidelidad visual y facilita migrar el contenido a cualquier otra plataforma (CMS, Astro, etc.).
 * Este componente añade el comportamiento que antes hacía el <script> del mockup:
 *  - Navegación interna sin recargar (intercepta clics en enlaces "/...").
 *  - Cuenta regresiva a la fecha de cumplimiento FSMA 204 (20 jul 2028).
 *  - Indicativo telefónico según el país seleccionado en formularios.
 */
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, type MouseEvent } from "react";
import { countdownTo } from "@/lib/countdown";

/** Fecha de cumplimiento de la regla FSMA 204 de la FDA. */
const FSMA_DEADLINE = new Date(2028, 6, 20);

export function SoluziaPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // Cuenta regresiva (meses y días restantes)
    const { months, days } = countdownTo(FSMA_DEADLINE, new Date());
    root.querySelectorAll('[data-countdown="months"]').forEach((e) => (e.textContent = String(months)));
    root.querySelectorAll('[data-countdown="days"]').forEach((e) => (e.textContent = String(days)));

    // Indicativo telefónico por país
    const cleanups: Array<() => void> = [];
    root.querySelectorAll<HTMLSelectElement>('select[name="pais"]').forEach((sel) => {
      const onChange = () => {
        const dial = sel.closest("form")?.querySelector("[data-dial]");
        if (dial) dial.textContent = sel.value;
      };
      sel.addEventListener("change", onChange);
      cleanups.push(() => sel.removeEventListener("change", onChange));
    });

    // Formulario de contacto con persistencia propia (Cloudflare Worker + D1):
    // el HTML estático no ejecuta <script>, así que enviamos con fetch y
    // mostramos el resultado en línea, sin recargar la página.
    root.querySelectorAll<HTMLFormElement>("[data-contact-form]").forEach((form) => {
      if (form.dataset["loaded"]) return;
      form.dataset["loaded"] = "1";
      const status = form.querySelector<HTMLElement>("[data-contact-status]");
      const show = (text: string, ok: boolean) => {
        if (!status) return;
        status.textContent = text;
        status.style.color = ok ? "" : "#b45309";
        status.style.display = "block";
      };
      const onSubmit = async (event: SubmitEvent) => {
        event.preventDefault();
        // Validación de selección múltiple: al menos una solución de interés.
        const productBoxes = Array.from(
          form.querySelectorAll<HTMLInputElement>('input[name="products"]'),
        );
        if (productBoxes.length > 0 && !productBoxes.some((el) => el.checked)) {
          show(form.dataset["productsError"] ?? "Seleccione al menos una solución.", false);
          return;
        }
        const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        button?.setAttribute("disabled", "");
        const data = Object.fromEntries(new FormData(form).entries());
        // Selección múltiple de soluciones y consentimientos (checkboxes).
        const products = Array.from(
          form.querySelectorAll<HTMLInputElement>('input[name="products"]:checked'),
        )
          .map((el) => el.value)
          .join(", ");
        const consent = form.querySelector<HTMLInputElement>('input[name="consent"]')?.checked ?? false;
        const marketingOptin =
          form.querySelector<HTMLInputElement>('input[name="marketing_optin"]')?.checked ?? false;
        try {
          const response = await fetch(form.dataset["endpoint"] ?? "", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...data,
              products,
              consent,
              marketing_optin: marketingOptin,
              locale: document.documentElement.lang || "es",
            }),
          });
          if (!response.ok) throw new Error(String(response.status));
          show(form.dataset["success"] ?? "¡Gracias!", true);
          form.reset();
        } catch {
          show(form.dataset["failure"] ?? "No se pudo enviar el mensaje.", false);
        } finally {
          button?.removeAttribute("disabled");
        }
      };
      form.addEventListener("submit", onSubmit);
      cleanups.push(() => form.removeEventListener("submit", onSubmit));
    });

    // Desplazamiento al fragmento (#ancla) tras navegar
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    return () => cleanups.forEach((fn) => fn());
  }, [html]);

  /** Delega los clics de enlaces internos al router (SPA). */
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href || !href.startsWith("/") || a.target === "_blank") return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const [path, hash] = href.split("#");
    if (path === location.pathname && hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
      return;
    }
    navigate(hash ? { to: path || "/", hash } : { to: path || "/" }).then(() => {
      if (hash) document.getElementById(hash)?.scrollIntoView();
    });
  };

  return <div className="soluzia-page" ref={ref} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
