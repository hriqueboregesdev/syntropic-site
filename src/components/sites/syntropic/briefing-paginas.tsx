"use client";

import { useEffect } from "react";
import { HTML_FORMULARIO, HTML_VERIFICAR, HTML_VIA } from "@/lib/briefing/marcacao";

/**
 * As três telas do briefing que rodam no navegador. A marcação é fixa (o React não a redesenha) e a lógica,
 * já testada, liga os campos pelo id: formulário em passos, assinatura, vias em A4 e verificação.
 */
export function FormularioBriefing() {
  useEffect(() => { import("@/lib/briefing/formulario.js").then((m) => m.iniciarFormulario()); }, []);
  return <div className="b-fundo" dangerouslySetInnerHTML={{ __html: HTML_FORMULARIO }} />;
}

export function ViaContrato() {
  useEffect(() => {
    let limpar: (() => void) | undefined, saiu = false;
    import("@/lib/briefing/via.js").then((m) => { if (!saiu) limpar = m.iniciarVia(); });
    return () => { saiu = true; limpar?.(); };
  }, []);
  return <div className="b-fundo" dangerouslySetInnerHTML={{ __html: HTML_VIA }} />;
}

export function VerificarContrato() {
  useEffect(() => { import("@/lib/briefing/verificar.js").then((m) => m.iniciarVerificar()); }, []);
  return <div className="b-fundo" dangerouslySetInnerHTML={{ __html: HTML_VERIFICAR }} />;
}
