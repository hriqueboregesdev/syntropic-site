"use client";

import { useEffect } from "react";
import { HTML_FORMULARIO, HTML_VERIFICAR, HTML_VIA } from "@/lib/briefing/marcacao";

/**
 * As três telas do briefing que rodam no navegador. A marcação é fixa (o React não a redesenha) e a lógica,
 * já testada, liga os campos pelo id: formulário em passos, assinatura, vias em A4 e verificação.
 */
export function FormularioBriefing() {
  useEffect(() => { import("@/lib/briefing/formulario.js").then((m) => m.iniciarFormulario()); }, []);
  return <div dangerouslySetInnerHTML={{ __html: HTML_FORMULARIO }} />;
}

export function ViaContrato() {
  useEffect(() => { import("@/lib/briefing/via.js").then((m) => m.iniciarVia()); }, []);
  return <div dangerouslySetInnerHTML={{ __html: HTML_VIA }} />;
}

export function VerificarContrato() {
  useEffect(() => { import("@/lib/briefing/verificar.js").then((m) => m.iniciarVerificar()); }, []);
  return <div dangerouslySetInnerHTML={{ __html: HTML_VERIFICAR }} />;
}
