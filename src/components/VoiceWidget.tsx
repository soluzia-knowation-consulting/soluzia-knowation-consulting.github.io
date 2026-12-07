import { createElement, useEffect } from "react";

/**
 * Asistente público oficial: la librería administra audio, permisos y conversación.
 * Se monta en la raíz para conservar una sola instancia al navegar entre páginas.
 * No necesita credenciales privadas ni llamadas propias al servicio de ElevenLabs.
 */
export function VoiceWidget() {
  useEffect(() => {
    if (document.getElementById("elevenlabs-convai-script")) return;
    const script = document.createElement("script");
    script.id = "elevenlabs-convai-script";
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);
  }, []);

  return createElement("elevenlabs-convai", {
    "agent-id": "agent_0201keakwbh3f44vqf50axe29fsr",
  });
}