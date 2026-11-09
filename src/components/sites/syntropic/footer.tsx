"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { CampoSintropia } from "./campo-sintropia";
import { ArrowRight, ChevronDown, External } from "./icons";
import { openCookieSettings } from "./cookie-banner";
import { SyntropicName } from "./syntropic-name";
import { footerApoio, footerContactTitle, footerFrase, footerGroups, footerLogin, footerMission, footerMissionTitle, home, linkDiagnostico, linkInstagram, linkTiktok, linkWhatsApp, type FooterGroup } from "@/config/links";


/**
 * Acordeão do footer (medido em 2026-11-07): gatilho 52px; ao abrir, a partir de 768px os subitens sobem para a
 * linha do gatilho (margin-top −52px) nas colunas 4–8 de 8 (≥1512: 3–6 de 6); altura+opacidade em .4s cubic-bezier(.4,0,.2,1).
 */
function Group({ g, open, onToggle }: { g: FooterGroup; open: boolean; onToggle: () => void }) {
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    const el = inner.current; if (!el) return;
    const measure = () => setH(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const sub = "a-foot-sub relative flex items-center py-4 sm:h-[52px] [&:not(:first-child)]:border-t [&:not(:first-child)]:border-[var(--color-gray-700)]";
  const items = [
    ...(g.privacy ? [<li key="privacy" className={sub}><button type="button" onClick={openCookieSettings} className="a-foot-sublink text-left md:mr-10">Preferências de privacidade</button></li>] : []),
    ...g.items.map((l, i) => (
      <li key={l.id} className={sub}>
        <SiteLink to={l} className={`a-foot-sublink inline-flex min-w-0 items-center gap-1 ${i === 0 && !g.privacy ? "md:mr-10" : ""}`}>{l.label}{l.kind === "externo" && <External className="shrink-0" />}</SiteLink>
      </li>
    )),
  ];
  return (
    <div className="a-foot-item overflow-hidden">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`footer-${g.id}`} onClick={onToggle} className="a-foot-trigger flex h-[52px] w-full items-center justify-between gap-4 border-t border-[var(--color-gray-700)] py-3 text-left">
          <span className="truncate">{g.label}</span>
          <ChevronDown className={`relative z-[1] size-5 shrink-0 transition-transform duration-150 ease-out ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div id={`footer-${g.id}`} role="region" aria-label={g.label} className="a-foot-panel md:grid md:grid-cols-8 md:gap-4 min-[1512px]:grid-cols-6" style={{ height: open ? h : 0, opacity: open ? 1 : 0 }} {...(open ? {} : { inert: true })}>
        <div ref={inner} className="ml-6 md:col-start-4 md:col-end-9 md:-mt-[52px] md:ml-0 min-[1512px]:col-start-3 min-[1512px]:col-end-7">
          <ul className="a-meta text-[var(--color-gray-400)]">{items}</ul>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [underNav, setUnderNav] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // logo do footer some quando o footer entra sob o header (borda a 84+80px acima do topo do footer, medido)
    const onScroll = () => { const t = logo.current?.getBoundingClientRect().top ?? 999; setUnderNav(t < 84); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer ref={ref} data-escuro className="theme-slate relative -mt-px bg-[var(--color-gray-950)] pb-16 pt-16 text-[var(--color-gray-400)] md:pt-24">
      <div className="a-container mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end md:gap-4">
        <h2 className="s-rod-frase md:col-span-8">{footerFrase}</h2>
        <div className="md:col-span-4">
          <p className="max-w-[36ch] text-[16px] leading-[1.5]">{footerApoio}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4"><SiteLink to={linkWhatsApp} className="s-rod-botao">Falar no WhatsApp<ArrowRight className="size-4" /></SiteLink><SiteLink to={linkDiagnostico} className="text-[15px] font-medium text-[var(--s-ivory)] underline underline-offset-4">Fazer o diagnóstico</SiteLink></div>
        </div>
      </div>
      <div className="a-container grid gap-y-10 md:grid-cols-12 md:gap-x-4 md:gap-y-0">
        <div ref={logo} className={`max-md:mb-8 md:col-span-4 md:col-start-1 md:row-start-1 min-[1512px]:col-span-3 self-start transition-opacity duration-150 ease-out ${underNav ? "pointer-events-none opacity-0" : ""}`}>
                      <SiteLink to={home} aria-label="Syntropic Studio, início" data-logo="syntropic" className="inline-block">
              <span className="flex h-6 items-center md:hidden"><SyntropicName mode="full" dark /></span>
              <span className="hidden h-6 items-center md:flex"><SyntropicName mode="full" dark /></span>
            </SiteLink>
            <CampoSintropia colunas={11} className="mt-8 hidden aspect-square w-full max-w-[220px] md:block" />
        </div>
        <div className="a-foot-groups border-b border-[var(--color-gray-700)] md:col-span-8 md:col-start-5 md:row-start-1 min-[1512px]:col-span-6 min-[1512px]:col-start-4">
          {footerGroups.map((g) => (<Group key={g.id} g={g} open={openId === g.id} onToggle={() => setOpenId(openId === g.id ? null : g.id)} />))}
        </div>
        <div className="grid gap-7 max-md:mt-10 md:col-span-8 md:col-start-5 md:row-start-2 md:mt-[78px] md:grid-cols-2 md:gap-x-8 md:gap-y-0 min-[1512px]:col-span-2 min-[1512px]:col-start-11 min-[1512px]:row-start-1 min-[1512px]:mt-0 min-[1512px]:flex min-[1512px]:flex-col min-[1512px]:gap-8">
          <section>
            <h3 className="a-meta text-[var(--color-gray-050)]">{footerMissionTitle}</h3>
            <p className="a-meta max-w-[360px] text-pretty text-[var(--color-gray-500)]">{footerMission}</p>
          </section>
          <section>
            <h3 className="a-meta text-[var(--color-gray-050)]">{footerContactTitle}</h3>
            <ul className="mt-1">
              {footerLogin.map((l) => (
                <li key={l.id}><SiteLink to={l} className="inline-flex min-h-10 items-center gap-1.5 a-meta text-[var(--color-gray-500)] transition-colors duration-150 hover:text-white md:min-h-0">{l.label}<External /></SiteLink></li>
              ))}
            </ul>
          </section>
        </div>
        <div className="order-last max-md:mt-[41px] md:order-none md:mb-[6px] md:col-span-4 md:col-start-1 md:row-start-2 md:self-end min-[1512px]:col-span-3 min-[1512px]:row-start-1">
          <p className="text-[11px] leading-4 tracking-[0.01em] text-[var(--color-gray-500)]">© 2026 Syntropic Studio</p>
          <ul className="mt-4 flex items-center gap-3">
            <li><SiteLink to={linkInstagram} aria-label="Instagram" className="grid size-8 place-items-center rounded-md text-[var(--color-gray-400)] transition-colors hover:text-white"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg></SiteLink></li>
            <li><SiteLink to={linkTiktok} aria-label="TikTok" className="grid size-8 place-items-center rounded-md text-[var(--color-gray-400)] transition-colors hover:text-white"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3v12.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.3 3 2.2 5 5.5 5.3" /></svg></SiteLink></li>
            <li><SiteLink to={linkWhatsApp} aria-label="WhatsApp" className="grid size-8 place-items-center rounded-md text-[var(--color-gray-400)] transition-colors hover:text-white"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 20l1.3-4.3A8 8 0 1 1 8.4 19L4 20z" /></svg></SiteLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
