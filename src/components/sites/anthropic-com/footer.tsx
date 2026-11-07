"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { ChevronDown, External, LinkedIn, MarkA, Wordmark, XIcon, Youtube } from "./icons";
import { openCookieSettings } from "./cookie-banner";
import { SyntropicName } from "../syntropic/syntropic-name";
import { useAnthropicLogo } from "../syntropic/use-logo-choice";
import { footerGroups, footerLogin, footerMission, home, socials, type FooterGroup } from "@/config/links";

const socialIcon = { YouTube: Youtube, X: XIcon, LinkedIn } as const;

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
    ...(g.privacy ? [<li key="privacy" className={sub}><button type="button" onClick={openCookieSettings} className="a-foot-sublink text-left md:mr-10">Privacy choices</button></li>] : []),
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
  const anthropicLogo = useAnthropicLogo();
  const [openId, setOpenId] = useState<string | null>(null);
  const [underNav, setUnderNav] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    // logo do footer some quando o footer entra sob o header (borda a 84+80px acima do topo do footer, medido)
    const onScroll = () => { const t = ref.current?.getBoundingClientRect().top ?? 999; setUnderNav(t < 164); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer ref={ref} className="theme-slate relative -mt-px bg-[var(--color-gray-950)] pb-[81px] pt-12 text-[var(--color-gray-400)] md:pt-20">
      <div className="a-container grid gap-y-10 md:grid-cols-12 md:gap-x-4 md:gap-y-0">
        <div className={`max-md:mb-[69px] md:col-span-4 md:col-start-1 md:row-start-1 min-[1512px]:col-span-3 self-start transition-opacity duration-150 ease-out ${underNav ? "pointer-events-none opacity-0" : ""}`}>
          {anthropicLogo ? (
            <SiteLink to={home} aria-label="Anthropic home" data-logo="anthropic" className="inline-block text-[var(--color-gray-050)]">
              <MarkA className="h-6 w-auto sm:h-[19.09px] xl:hidden" />
              <Wordmark className="hidden h-[19.09px] w-[170px] xl:block" />
            </SiteLink>
          ) : (
            /* mesma regra do original: lockup completo ≥1280, só o símbolo abaixo; nome em Ivory sobre o fundo escuro */
            <SiteLink to={home} aria-label="Syntropic Studio home" data-logo="syntropic" className="inline-block">
              <span className="flex h-6 items-center xl:hidden"><SyntropicName mode="mark-left" dark /></span>
              <span className="hidden h-6 items-center xl:flex"><SyntropicName mode="full" dark /></span>
            </SiteLink>
          )}
        </div>
        <div className="a-foot-groups border-b border-[var(--color-gray-700)] md:col-span-8 md:col-start-5 md:row-start-1 min-[1512px]:col-span-6 min-[1512px]:col-start-4">
          {footerGroups.map((g) => (<Group key={g.id} g={g} open={openId === g.id} onToggle={() => setOpenId(openId === g.id ? null : g.id)} />))}
        </div>
        <div className="grid gap-7 max-md:mt-10 md:col-span-8 md:col-start-5 md:row-start-2 md:mt-[78px] md:grid-cols-2 md:gap-x-8 md:gap-y-0 min-[1512px]:col-span-2 min-[1512px]:col-start-11 min-[1512px]:row-start-1 min-[1512px]:mt-0 min-[1512px]:flex min-[1512px]:flex-col min-[1512px]:gap-8">
          <section>
            <h3 className="a-meta text-[var(--color-gray-050)]">Our mission</h3>
            <p className="a-meta max-w-[360px] text-pretty text-[var(--color-gray-500)]">{footerMission}</p>
          </section>
          <section>
            <h3 className="a-meta text-[var(--color-gray-050)]">Log in</h3>
            <ul className="mt-1">
              {footerLogin.map((l) => (
                <li key={l.id}><SiteLink to={l} className="inline-flex items-center gap-1.5 a-meta text-[var(--color-gray-500)] transition-colors duration-150 hover:text-white">{l.label}<External /></SiteLink></li>
              ))}
            </ul>
          </section>
        </div>
        <div className="order-last max-md:mt-[41px] md:order-none md:mb-[6px] md:col-span-4 md:col-start-1 md:row-start-2 md:self-end min-[1512px]:col-span-3 min-[1512px]:row-start-1">
          <p className="text-[11px] leading-4 tracking-[0.01em] text-[var(--color-gray-500)]">© 2026 Anthropic PBC</p>
          <ul className="mt-[21px] flex gap-3 text-[var(--color-gray-400)]">
            {socials.map((s) => { const Icon = socialIcon[s.label as keyof typeof socialIcon]; return (<li key={s.id}><SiteLink to={s} aria-label={`Link to Anthropic's ${s.label.toLowerCase()} account`} className="flex h-[14px] w-6 items-center justify-center transition-colors duration-150 hover:text-[var(--color-gray-050)]"><Icon className="h-[14px] w-6" /></SiteLink></li>); })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
