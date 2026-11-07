"use client";

import { useSyncExternalStore } from "react";
import { SiteLink } from "./site-link";
import { cookiePolicy } from "@/config/links";

const KEY = "anthropic-replica-cookie-choice";

const listeners = new Set<() => void>();
let memory: string | null = null;
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
const readChoice = () => { try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; } };

/** "Privacy choices" (footer e menu): reabre as preferências. No original abre o painel de cookies; aqui reexibe o banner local. */
export function openCookieSettings() {
  memory = null;
  try { localStorage.removeItem(KEY); } catch { /* sem storage */ }
  listeners.forEach((l) => l());
}

/** Simulação local: a escolha fica só no localStorage deste navegador; nada é enviado. */
export function CookieBanner() {
  const stored = useSyncExternalStore(subscribe, readChoice, () => "ssr");
  const visible = stored === null;
  const choose = (v: string) => {
    memory = v;
    try { localStorage.setItem(KEY, v); } catch { /* sem storage */ }
    listeners.forEach((l) => l());
  };
  if (!visible) return null;
  const btn = "h-10 rounded-lg border border-white px-4  text-white transition-colors hover:bg-white/15";
  return (
    <div role="dialog" aria-label="Cookie Settings" className="fixed bottom-2 left-2 right-2 z-50 rounded-3xl bg-[var(--color-gray-950)] p-8 text-white md:left-auto md:right-6 md:w-[440px]">
      <h2 className=" font-medium leading-[25px]">Cookie Settings</h2>
      <p className="mt-4 text-[0.88em] leading-5">
        We use cookies to deliver and improve our services, analyze site usage, and if you agree, to customize or personalize your experience and market our services to you. You can read our Cookie Policy <SiteLink to={cookiePolicy} className="underline">here</SiteLink>.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-2">
        <button type="button" className={`${btn} col-span-1 md:col-span-2`} onClick={() => choose("customize")}><span className="md:hidden">Customize</span><span className="hidden md:inline">Customize cookie settings</span></button>
        <button type="button" className={btn} onClick={() => choose("reject")}><span className="md:hidden">Reject</span><span className="hidden md:inline">Reject all cookies</span></button>
        <button type="button" className={`${btn} !bg-white !text-[var(--color-gray-950)] hover:!bg-[var(--color-gray-150)] [transition:background-color_.2s_cubic-bezier(.77,0,.175,1),color_.2s_cubic-bezier(.77,0,.175,1)]`} onClick={() => choose("accept")}><span className="md:hidden">Accept</span><span className="hidden md:inline">Accept all cookies</span></button>
      </div>
    </div>
  );
}
