"use client";

import { useEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { ChevronDown, External, MarkA, Menu, Search, Wordmark } from "./icons";
import { MenuOverlay } from "./menu-overlay";
import { home, navGroups, newsLink, searchLink, type NavGroup, type SiteLinkDef } from "@/config/links";

function PanelLink({ item, onClose }: { item: SiteLinkDef; onClose: () => void }) {
  return (
    <SiteLink to={item} onClick={onClose} className="flex h-7 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 leading-[25.5px] text-[var(--color-gray-950)] transition-colors duration-150 hover:bg-[var(--color-gray-100)]">
      {item.label}{item.kind === "externo" && <External />}
    </SiteLink>
  );
}

function NavMenu({ group, open, onToggle, onClose }: { group: NavGroup; open: boolean; onToggle: () => void; onClose: () => void }) {
  const panelId = `nav-panel-${group.id}`;
  return (
    <div className="relative">
      <button type="button" className="a-pill" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        {group.label}
        <ChevronDown className="-ml-1 -mr-[3px] size-5" />
      </button>
      {open && (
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
            <div className="grid grid-flow-col gap-1" style={{ gridTemplateRows: `repeat(${group.items.length > 4 ? Math.ceil(group.items.length / 2) : group.items.length}, 28px)`, gridAutoColumns: "minmax(177px, auto)" }}>
              {group.items.map((item) => (<PanelLink key={item.id} item={item} onClose={onClose} />))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMenuOpen(false); menuBtnRef.current?.focus(); };
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
  const left = navGroups.filter((g) => ["research", "policy", "commitments"].includes(g.id));
  const right = navGroups.filter((g) => ["company", "try-claude"].includes(g.id));

  return (
    <header ref={ref} className="sticky top-0 z-40 h-[84px] bg-[var(--color-gray-050)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to main content</a>
      <nav className="a-container relative flex h-full items-center justify-between" aria-label="Main">
        <div className="hidden items-center gap-2 nav:flex">
          <SiteLink to={newsLink} className="a-pill">News</SiteLink>
          {left.map((g) => (<NavMenu key={g.id} group={g} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} />))}
        </div>
        {/* caixa do logo 170×24 a partir de 768px. <1024: mark à esquerda · 1024–1099: wordmark · ≥1100: wordmark centralizado que vira mark ao rolar */}
        <SiteLink to={home} aria-label="Anthropic" className="text-[var(--color-gray-950)] nav:absolute nav:left-1/2 nav:top-1/2 nav:-translate-x-1/2 nav:-translate-y-1/2">
          <span className="relative block h-6 w-[35px] md:w-[170px]">
            <Wordmark className={`absolute inset-0 m-auto hidden h-[19px] w-[170px] transition-opacity duration-300 lg:block ${scrolled ? "nav:opacity-0" : "opacity-100"}`} />
            <MarkA className={`absolute inset-y-0 left-0 my-auto transition-opacity nav:inset-x-0 nav:mx-auto duration-300 lg:opacity-0 ${scrolled ? "nav:opacity-100" : ""}`} />
          </span>
        </SiteLink>
        <div className="flex items-center gap-2">
          {right.map((g) => (<div key={g.id} className={g.id === "company" ? "hidden nav:block" : ""}><NavMenu group={g} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} /></div>))}
          <SiteLink to={searchLink} aria-label="Search" className="a-pill !size-7 !justify-center !p-0"><Search className="size-5" /></SiteLink>
          <button ref={menuBtnRef} type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-haspopup="dialog" className="a-pill !size-7 !justify-center !p-0" onClick={() => { setOpenId(null); setMenuOpen(true); }}><Menu className="size-5" /></button>
        </div>
      </nav>
      {menuOpen && <MenuOverlay onClose={closeMenu} />}
    </header>
  );
}
