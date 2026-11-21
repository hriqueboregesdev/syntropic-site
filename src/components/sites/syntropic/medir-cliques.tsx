"use client";
import { useEffect } from "react";

/**
 * Medição agregada dos toques nos botões de contato (21/11/2026): conta quantas vezes cada página levou alguém ao
 * WhatsApp, ao e-mail ou ao briefing. Sem cookies, sem identificar ninguém: só o tipo do toque e a página.
 * Os números ficam em /api/metricas (worker/eventos.js).
 */
function tipoDoLink(href: string): string | null {
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("/briefing")) return "briefing";
  return null;
}

export function MedirCliques() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const t = tipoDoLink(href.replace(location.origin, ""));
      if (!t) return;
      try {
        navigator.sendBeacon("/api/evento", new Blob([JSON.stringify({ t, p: location.pathname })], { type: "application/json" }));
      } catch { /* a medição nunca atrapalha o clique */ }
    };
    document.addEventListener("click", aoClicar, { capture: true });
    return () => document.removeEventListener("click", aoClicar, { capture: true });
  }, []);
  return null;
}
