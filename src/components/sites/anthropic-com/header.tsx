"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SiteLink } from "./site-link";
import { ChevronDown, External, Menu } from "./icons";
import { MenuOverlay } from "./menu-overlay";
import { SyntropicName, type SyntropicNameMode } from "../syntropic/syntropic-name";
import { home, idiomas, navGroups, newsLink, type NavGroup, type SiteLinkDef } from "@/config/links";

function PanelLink({ item, onClose }: { item: SiteLinkDef; onClose: () => void }) {
  return (
    <SiteLink to={item} onClick={onClose} className="flex h-7 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 leading-[25.5px] text-[var(--color-gray-950)] transition-colors duration-150 hover:bg-[var(--color-gray-100)]">
      {item.label}{item.kind === "externo" && <External />}
    </SiteLink>
  );
}

function NavMenu({ group, open, onToggle, onClose, decorative }: { group: NavGroup; open: boolean; onToggle: () => void; onClose: () => void; decorative?: boolean }) {
  const panelId = `nav-panel-${group.id}`;
  return (
    <div className="relative">
      <button type="button" className="a-pill" tabIndex={decorative ? -1 : undefined} aria-haspopup="menu" aria-expanded={open} aria-controls={decorative ? undefined : panelId} onClick={onToggle}>
        {group.label}
        <ChevronDown className={`-ml-1 -mr-[3px] size-5 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && !decorative && (
        <div id={panelId} className={`absolute top-[36px] z-50 rounded-2xl border border-[var(--color-gray-250)] bg-white p-[10px] shadow-[0_4px_24px_rgba(0,0,0,0.05)] ${group.align === "right" ? "right-[-8px]" : "left-[-8px]"}`}>
          {group.columns ? (
            <div className="grid grid-cols-[repeat(3,161px)] gap-x-2">
              {group.columns.map((col) => (
                <div key={col.heading} className="flex flex-col gap-1">
                  <p className="a-meta flex h-7 items-center px-4 text-[var(--color-gray-450,#9c9a92)]">{col.heading}</p>
                  {col.items.map((item) => (<PanelLink key={item.id} item={item} onClose={onClose} />))}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-flow-col gap-1" style={{ gridTemplateRows: `repeat(${group.split ?? group.items.length}, 28px)`, gridAutoColumns: "minmax(177px, auto)" }}>
              {group.items.map((item) => (<PanelLink key={item.id} item={item} onClose={onClose} />))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* faixa de largura do logo: <1024 só o símbolo à esquerda · 1024–1099 lockup completo · ≥1100 completo que vira símbolo ao rolar */
type Bucket = "sm" | "lg" | "nav";
const mqLg = "(min-width: 1024px)", mqNav = "(min-width: 1100px)";
const subscribeMq = (cb: () => void) => {
  const a = window.matchMedia(mqLg), b = window.matchMedia(mqNav);
  a.addEventListener("change", cb); b.addEventListener("change", cb);
  return () => { a.removeEventListener("change", cb); b.removeEventListener("change", cb); };
};
const readBucket = (): Bucket => (window.matchMedia(mqNav).matches ? "nav" : window.matchMedia(mqLg).matches ? "lg" : "sm");

/** recolher: o nome vira "S/" ao rolar em todas as páginas, como na home (pedido do Henrique, 08/11/2026). */
export function Header({ recolher = true }: { recolher?: boolean } = {}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkInset, setDarkInset] = useState<number | null>(null);
  const bucket = useSyncExternalStore(subscribeMq, readBucket, () => "nav" as Bucket);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMenuOpen(false); menuBtnRef.current?.focus(); };
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // footer escuro passando sob o header: a parte sobreposta fica escura (clip-path), como a camada [data-clip-path-nav] do original
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const f = document.querySelector("footer");
      const top = f ? f.getBoundingClientRect().top : Infinity;
      setDarkInset(top < 84 ? Math.max(0, top) : null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpenId(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenId(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [openId]);

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));
  const left = navGroups.filter((g) => g.side === "left");
  const right = navGroups.filter((g) => g.side === "right");
  /* seletor de idioma por extenso, sem bandeiras (DESIGN-SYSTEM): mesmo lugar do "Try Claude" da referência */
  const lang: NavGroup = { id: "idioma", label: "Português", align: "right", side: "right", items: idiomas.map((i) => i.link) };
  const logoMode: SyntropicNameMode = recolher && bucket === "nav" && scrolled ? "mark" : "full";

  const bar = (dark: boolean) => (
    <nav className="a-container relative flex h-full items-center justify-between" aria-label={dark ? undefined : "Principal"}>
      <div className="hidden items-center gap-2 nav:flex">
        <SiteLink to={newsLink} tabIndex={dark ? -1 : undefined} className="a-pill">{newsLink.label}</SiteLink>
        {left.map((g) => (<NavMenu key={g.id} group={g} decorative={dark} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} />))}
      </div>
      <SiteLink to={home} tabIndex={dark ? -1 : undefined} aria-label="Syntropic Studio, início" data-logo="syntropic" className="max-lg:-my-2 max-lg:py-2 nav:absolute nav:left-1/2 nav:top-1/2 nav:-translate-x-1/2 nav:-translate-y-1/2">
        {/* as duas variantes saem no HTML e o CSS escolhe: antes da hidratação o nome completo não estoura 360 px */}
        {/* celular/tablet: nome inteiro à esquerda que recolhe em "S/" ao rolar, como no computador */}
        <span className="flex h-10 items-center lg:hidden"><SyntropicName mode={recolher && scrolled ? "mark" : "full"} esquerda dark={dark} /></span>
        <span className="hidden h-6 items-center lg:flex"><SyntropicName mode={logoMode} dark={dark} /></span>
      </SiteLink>
      <div className="flex items-center gap-2">
        {right.map((g) => (<div key={g.id} className="hidden nav:block"><NavMenu group={g} decorative={dark} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} /></div>))}
        <div className="hidden sm:block"><NavMenu group={lang} decorative={dark} open={openId === lang.id} onToggle={() => toggle(lang.id)} onClose={() => setOpenId(null)} /></div>
        <button ref={dark ? undefined : menuBtnRef} type="button" tabIndex={dark ? -1 : undefined} aria-label="Abrir menu" aria-expanded={menuOpen} aria-haspopup="dialog" className="a-pill !size-10 !justify-center !p-0 sm:!size-7" onClick={() => { setOpenId(null); setMenuOpen(true); }}><Menu className="size-5" /></button>
      </div>
    </nav>
  );

  return (
    <header ref={ref} className="sticky top-0 z-40 h-[84px] bg-[var(--color-gray-050)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Pular para o conteúdo</a>
      {bar(false)}
      {darkInset !== null && (
        <div aria-hidden className="a-header-dark absolute inset-0 bg-[var(--color-gray-950)]" style={{ clipPath: `inset(${darkInset}px 0 0 0)` }}>{bar(true)}</div>
      )}
      {menuOpen && <MenuOverlay onClose={closeMenu} />}
    </header>
  );
}
