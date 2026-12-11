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
/** Script publicado del feed de Curator.io (publicaciones de X en la página de Eventos). */
const CURATOR_SRC = "https://cdn.curator.io/published/748ca583-476a-4a03-b625-fae6bae04e5d.js";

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

    // Feed de Curator.io (publicaciones de X en la página de Eventos): los <script>
    // dentro de innerHTML no se ejecutan, así que (re)inyectamos el script publicado
    // tras cada montaje — Curator pinta el feed en su contenedor. Si en 14 segundos no
    // hay contenido (bloqueadores, caída del servicio), se muestra la tarjeta de
    // respaldo con el enlace al perfil en X.
    root.querySelectorAll<HTMLElement>("[data-curator-feed]").forEach((el) => {
      if (el.dataset["loaded"]) return;
      el.dataset["loaded"] = "1";
      const container = el.querySelector<HTMLElement>("[id^='curator-feed']");
      if (!container) return;
      const showFallback = () => {
        container.style.display = "none";
        el.querySelectorAll<HTMLElement>(".x-fallback").forEach((f) => (f.style.display = "flex"));
      };
      // En navegación SPA el script ya no se reejecuta solo: retiramos las marcas
      // previas para que el loader oficial corra de nuevo sobre el contenedor nuevo.
      document.querySelectorAll('script[data-curator-script="1"]').forEach((n) => n.remove());
      const started = Date.now();
      const poll = window.setInterval(() => {
        // El widget cargado mide bastante más que el enlace "Powered by Curator.io".
        if (container.offsetHeight > 120) {
          window.clearInterval(poll);
          el.querySelectorAll<HTMLElement>(".x-fallback").forEach((f) => (f.style.display = "none"));
        } else if (Date.now() - started > 14000) {
          window.clearInterval(poll);
          showFallback();
        }
      }, 400);
      cleanups.push(() => window.clearInterval(poll));
      const s = document.createElement("script");
      s.src = CURATOR_SRC;
      s.async = true;
      s.charset = "UTF-8";
      s.dataset["curatorScript"] = "1";
      s.onerror = () => {
        window.clearInterval(poll);
        showFallback();
      };
      document.head.appendChild(s);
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
