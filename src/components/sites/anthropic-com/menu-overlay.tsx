"use client";

import { useEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { CarouselControls } from "./carousel-controls";
import { MenuMarquee, NewsCard } from "./menu-marquee";
import { ArrowRight, ChevronDown, CloseX, Download, External, LinkedIn, MarkA, Press, Support, XIcon, Youtube } from "./icons";
import { openCookieSettings } from "./cookie-banner";
import { SyntropicName } from "../syntropic/syntropic-name";
import { useAnthropicLogo } from "../syntropic/use-logo-choice";
import { home, menuActions, menuGroups, menuNews, navGroups, newsLink, socials, type NavGroup, type SiteLinkDef } from "@/config/links";

const socialIcon = { YouTube: Youtube, X: XIcon, LinkedIn } as const;

/** Colunas exatamente como no original (esquerda/direita); `privacy` = botão "Privacy choices" no topo da 1ª coluna. */
function SubLinks({ columns, onNavigate, tone, privacy }: { columns: SiteLinkDef[][]; onNavigate: () => void; tone: "nav" | "acc"; privacy?: boolean }) {
  const cls = `a-meta flex h-8 items-center gap-1.5 transition-colors duration-150 hover:text-[var(--color-gray-050)] ${tone === "nav" ? "text-[var(--color-gray-500)]" : "text-[var(--color-gray-400)]"}`;
  return (
    <div className="grid grid-cols-2 gap-x-4 py-4">
      {columns.map((col, c) => (
        <ul key={c}>
          {privacy && c === 0 && (<li><button type="button" onClick={() => { openCookieSettings(); onNavigate(); }} className={`${cls} text-left`}>Privacy choices</button></li>)}
          {col.map((l) => (
            <li key={l.id}>
              <SiteLink to={l} onClick={onNavigate} className={cls}>{l.label}{l.kind === "externo" && <External />}</SiteLink>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
const navColumns = (g: NavGroup) => (g.split ? [g.items.slice(0, g.split), g.items.slice(g.split)] : [g.items]);

const contactIcon = { press: Press, support: Support, download: Download } as const;

/** Grupo com colunas tituladas + cartões de contato (Company). */
function GroupBody({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  if (!group.columns) return <SubLinks columns={navColumns(group)} onNavigate={onNavigate} tone="nav" />;
  return (
    <div className="py-4">
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3">
        {group.columns.map((col) => (
          <div key={col.heading}>
            <p className="a-meta flex h-8 items-center text-[var(--color-gray-300)]">{col.heading}</p>
            <ul>{col.items.map((l) => (<li key={l.id}><SiteLink to={l} onClick={onNavigate} className="a-meta flex h-8 items-center gap-1.5 text-[var(--color-gray-500)] transition-colors duration-150 hover:text-[var(--color-gray-050)]">{l.label}{l.kind === "externo" && <External />}</SiteLink></li>))}</ul>
          </div>
        ))}
      </div>
      {group.contacts && (
        <ul className="mt-4 grid gap-2 md:grid-cols-3">
          {group.contacts.map((c) => { const Icon = contactIcon[c.icon]; return (
            <li key={c.label}>
              <SiteLink to={c.link} onClick={onNavigate} className="block rounded-xl bg-[var(--color-gray-850)] px-4 py-3 text-[11px] leading-[17px] transition-colors duration-150 hover:bg-[var(--color-gray-800)]">
                <span className="flex items-center gap-3 text-[var(--color-gray-050)]"><Icon className="size-5" />{c.label}</span>
                <span className="mt-1.5 block text-[var(--color-gray-500)]">{c.detail}</span>
              </SiteLink>
            </li>
          ); })}
        </ul>
      )}
    </div>
  );
}

function Collapse({ open, id, children }: { open: boolean; id: string; children: React.ReactNode }) {
  return (
    <div id={id} className={`grid transition-[grid-template-rows] duration-100 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
      <div className="overflow-hidden" {...(open ? {} : { inert: true })}>{children}</div>
    </div>
  );
}

export function MenuOverlay({ onClose }: { onClose: () => void }) {
  const anthropicLogo = useAnthropicLogo();
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [openAcc, setOpenAcc] = useState<string | null>(null);
  const [tryOpen, setTryOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const f = [...(rootRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [])].filter((el) => !el.closest("[inert]") && el.tabIndex !== -1 && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const nav = navGroups.filter((g) => g.id !== "try-claude");
  const acc = menuGroups;
  const tryGroup = navGroups.find((g) => g.id === "try-claude");
  const goStrip = (i: number) => { const ul = stripRef.current; if (!ul) return; const n = Math.max(0, Math.min(menuNews.length - 1, i)); const li = ul.children[n] as HTMLElement; ul.scrollTo({ left: li.offsetLeft - ul.offsetLeft, behavior: "smooth" }); setSlide(n); };
  const itemCls = "flex h-[38px] items-center text-[28px] font-semibold leading-[38px] md:h-10 md:text-[30px] md:leading-[40px]";

  return (
    <div ref={rootRef} role="dialog" aria-modal="true" aria-labelledby="menu-title" className="theme-slate a-menu-in fixed inset-0 z-[60] flex flex-col bg-[var(--color-gray-950)] text-[var(--color-gray-050)]">
      <h2 id="menu-title" className="sr-only">Menu</h2>
      <MenuMarquee />
      <div className="a-container relative z-10 flex h-[84px] w-full shrink-0 items-center justify-between">
        <SiteLink to={home} onClick={onClose} aria-label={anthropicLogo ? "Anthropic" : "Syntropic Studio"} data-logo={anthropicLogo ? "anthropic" : "syntropic"} className="md:invisible">
          {anthropicLogo ? <MarkA /> : <span className="flex h-6 items-center"><SyntropicName mode="mark-left" dark /></span>}
        </SiteLink>
        <button ref={closeRef} type="button" aria-label="Close menu" onClick={onClose} className="grid size-7 place-items-center rounded-lg border border-[var(--color-gray-700)] bg-[var(--color-gray-950)] text-[var(--color-gray-050)] transition-colors duration-150 hover:bg-[var(--color-gray-800)] focus-visible:outline-[var(--color-sky-interactive,#90c3f6)]"><CloseX /></button>
      </div>
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain md:pointer-events-none [scrollbar-width:thin]">
        <div className="a-container pointer-events-none flex min-h-full w-full flex-col pb-16 pt-16 md:flex-row md:justify-end md:pt-16">
          <nav className="pointer-events-auto flex w-full flex-col md:w-[45%]" aria-label="Menu">
            <div className="flex flex-col gap-4">
              <SiteLink to={home} onClick={onClose} className={`${itemCls} w-fit text-[var(--color-gray-050)]`}>Home</SiteLink>
              <SiteLink to={newsLink} onClick={onClose} className={`${itemCls} w-fit text-[var(--color-gray-500)] transition-colors duration-150 hover:text-[var(--color-gray-050)]`}>News</SiteLink>
              {nav.map((g) => {
                const open = openNav === g.id;
                return (
                  <div key={g.id}>
                    <h3>
                      <button type="button" aria-expanded={open} aria-controls={`menu-nav-${g.id}`} onClick={() => setOpenNav(open ? null : g.id)} className={`${itemCls} gap-4 transition-colors duration-150 hover:text-[var(--color-gray-050)] ${open ? "text-[var(--color-gray-050)]" : "text-[var(--color-gray-500)]"}`}>
                        {g.label}<ChevronDown className={`size-5 transition-transform duration-100 ${open ? "rotate-180" : ""}`} />
                      </button>
                    </h3>
                    <Collapse open={open} id={`menu-nav-${g.id}`}><GroupBody group={g} onNavigate={onClose} /></Collapse>
                  </div>
                );
              })}
            </div>
            <div className="mt-16 md:hidden">
              <ul ref={stripRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]" onScroll={(e) => { const el = e.currentTarget; const w = (el.children[1] as HTMLElement | undefined)?.offsetLeft ?? 1; setSlide(Math.round(el.scrollLeft / Math.max(1, w - (el.children[0] as HTMLElement).offsetLeft))); }}>
                {menuNews.map((n) => (<li key={n.link.id} className="shrink-0 snap-start"><NewsCard item={n} /></li>))}
              </ul>
              <div className="mt-4"><CarouselControls tone="dark" index={slide} count={menuNews.length} onPrev={() => goStrip(slide - 1)} onNext={() => goStrip(slide + 1)} /></div>
            </div>
            <div className="mt-16 md:mt-28">
              <ul className="border-b border-[var(--color-gray-700)]">
                {acc.map((g) => {
                  const open = openAcc === g.id;
                  return (
                    <li key={g.id} className="border-t border-[var(--color-gray-700)]">
                      <h3>
                        <button type="button" aria-expanded={open} aria-controls={`menu-acc-${g.id}`} onClick={() => setOpenAcc(open ? null : g.id)} className="a-meta flex h-[58px] w-full items-center justify-between text-left text-[var(--color-gray-400)] transition-colors duration-150 hover:text-[var(--color-gray-050)]">
                          {g.label}<ChevronDown className={`size-5 transition-transform duration-100 ${open ? "rotate-180" : ""}`} />
                        </button>
                      </h3>
                      <Collapse open={open} id={`menu-acc-${g.id}`}><SubLinks columns={g.columns} privacy={g.privacy} onNavigate={onClose} tone="acc" /></Collapse>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-y-6">
              <div className="a-meta flex flex-wrap items-center gap-4">
                <div className="relative">
                  <button type="button" aria-expanded={tryOpen} onClick={() => setTryOpen((v) => !v)} className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[var(--color-gray-700)] bg-[var(--color-gray-800)] px-4 text-[var(--color-gray-050)] transition-colors duration-150 hover:bg-[var(--color-gray-750)]">
                    Try Claude<ChevronDown className="-mr-1 size-4" />
                  </button>
                  {tryOpen && tryGroup && (
                    <ul className="absolute bottom-full left-0 mb-2 min-w-[162px] rounded-2xl border border-[var(--color-gray-700)] bg-[var(--color-gray-800)] p-2.5">
                      {tryGroup.items.map((l) => (<li key={l.id}><SiteLink to={l} onClick={onClose} className="flex h-7 items-center rounded-lg px-4 hover:bg-[var(--color-gray-750)]">{l.label}</SiteLink></li>))}
                    </ul>
                  )}
                </div>
                {menuActions.map((l) => (
                  <SiteLink key={l.id} to={l} onClick={onClose} className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[var(--color-gray-700)] bg-[var(--color-gray-800)] px-4 text-[var(--color-gray-050)] transition-colors duration-150 hover:bg-[var(--color-gray-750)]">
                    {l.label}{l.id === "menu-contact-sales" && <ArrowRight className="size-4" />}
                  </SiteLink>
                ))}
              </div>
              <ul className="flex items-center gap-6 text-[var(--color-gray-400)]">
                {socials.map((s) => { const Icon = socialIcon[s.label as keyof typeof socialIcon]; return (<li key={s.id}><SiteLink to={s} aria-label={s.label} className="block transition-colors duration-150 hover:text-[var(--color-gray-050)]"><Icon className="size-4" /></SiteLink></li>); })}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
