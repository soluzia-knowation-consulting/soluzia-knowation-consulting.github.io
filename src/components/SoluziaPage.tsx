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

/** Cuenta de HubSpot que recibe las solicitudes de contacto. */
const HUBSPOT_PORTAL_ID = "49621103";
type HubspotWindow = { hbspt?: { forms: { create: (o: Record<string, string>) => void } } };
let hubspotPromise: Promise<void> | null = null;

/** Inserta una sola vez el script de formularios de HubSpot. */
function loadHubspot(): Promise<void> {
  hubspotPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://js.hsforms.net/forms/embed/v2.js";
    s.charset = "utf-8";
    s.onload = () => resolve();
    s.onerror = () => { hubspotPromise = null; reject(new Error("HubSpot no cargó")); };
    document.head.appendChild(s);
  });
  return hubspotPromise;
}

/** Widgets oficiales de X (líneas de tiempo incrustadas). */
type XWindow = {
  twttr?: {
    widgets: {
      /** Reemplaza los anclas .twitter-timeline del subárbol dado por el feed incrustado. */
      load: (target?: HTMLElement) => void;
    };
  };
};
let xWidgetsPromise: Promise<void> | null = null;

/** Inserta una sola vez el script oficial de widgets de X. */
function loadXWidgets(): Promise<void> {
  xWidgetsPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.charset = "utf-8";
    s.onload = () => resolve();
    s.onerror = () => { xWidgetsPromise = null; reject(new Error("X widgets no cargó")); };
    document.head.appendChild(s);
  });
  return xWidgetsPromise;
}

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

    // Formularios HubSpot: los <script> dentro de innerHTML no se ejecutan, así que
    // cargamos el script oficial una vez y creamos cada formulario en su contenedor.
    const hubspotTargets = root.querySelectorAll<HTMLElement>("[data-hubspot-form]");
    if (hubspotTargets.length) {
      loadHubspot().then(() => {
        hubspotTargets.forEach((el) => {
          if (el.dataset["loaded"]) return;
          el.dataset["loaded"] = "1";
          (window as unknown as HubspotWindow).hbspt?.forms.create({
            portalId: HUBSPOT_PORTAL_ID,
            formId: el.dataset["hubspotForm"] ?? "",
            region: "na1",
            target: `#${el.id}`,
          });
        });
      });
    }

    // Línea de tiempo de X (Twitter): cargamos widgets.js una vez y le pedimos que
    // convierta el ancla .twitter-timeline en el feed incrustado. El ancla es el código
    // canónico del generador oficial de X; si el iframe no aparece en 12 segundos
    // (bloqueadores, cortes de X), se muestra la tarjeta de respaldo con el enlace al perfil.
    root.querySelectorAll<HTMLElement>("[data-x-timeline]").forEach((el) => {
      if (el.dataset["loaded"]) return;
      el.dataset["loaded"] = "1";
      const showFallback = () => el.querySelectorAll<HTMLElement>(".x-fallback").forEach((f) => (f.style.display = "flex"));
      loadXWidgets()
        .then(() => {
          const widgets = (window as unknown as XWindow).twttr?.widgets;
          if (!widgets) throw new Error("widgets.js no expuso twttr");
          widgets.load(el);
          return new Promise<void>((resolve, reject) => {
            const started = Date.now();
            const poll = window.setInterval(() => {
              if (el.querySelector("iframe")) {
                window.clearInterval(poll);
                resolve();
              } else if (Date.now() - started > 12000) {
                window.clearInterval(poll);
                reject(new Error("X no incrustó la línea de tiempo"));
              }
            }, 400);
            cleanups.push(() => window.clearInterval(poll));
          });
        })
        .then(() => {
          el.querySelectorAll<HTMLElement>(".x-fallback").forEach((f) => (f.style.display = "none"));
        })
        .catch(() => {
          // Sin feed: la tarjeta de respaldo con el enlace al perfil queda visible.
          delete el.dataset["loaded"];
          showFallback();
        });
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
