"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SiteLink } from "./site-link";
import { ChevronDown, External, Menu } from "./icons";
import { MenuOverlay } from "./menu-overlay";
import { SyntropicName, type SyntropicNameMode } from "./syntropic-name";
import { home, navGroups, newsLink, type NavGroup } from "@/config/links";

function NavMenu({ group, open, onToggle, onClose, onHover, decorative }: { group: NavGroup; open: boolean; onToggle: () => void; onClose: () => void; onHover: (dentro: boolean) => void; decorative?: boolean }) {
  const panelId = `nav-panel-${group.id}`;
  const [foco, setFoco] = useState<string | undefined>();
  const imagem = foco ?? group.imagem;
  const duasColunas = group.items.length > 4;
  return (
    <div className="relative" onPointerEnter={(e) => { if (e.pointerType === "mouse") onHover(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onHover(false); }}>
      <button type="button" className="a-pill" tabIndex={decorative ? -1 : undefined} aria-expanded={open} aria-controls={decorative ? undefined : panelId} onClick={onToggle}>
        {group.label}
        <ChevronDown className={`-ml-1 -mr-[3px] size-5 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && !decorative && (
        <div id={panelId} className={`s-painel absolute top-[36px] z-50 grid grid-cols-[minmax(0,1fr)_220px] gap-2 rounded-2xl border border-[var(--color-gray-250)] bg-[var(--s-ivory)] p-2 shadow-[0_12px_40px_rgba(20,20,19,0.10)] ${duasColunas ? "w-[760px]" : "w-[600px]"} ${group.align === "right" ? "right-[-8px] origin-top-right" : "left-[-8px]"}`} onPointerLeave={() => setFoco(undefined)}>
          <div className="p-2">
            {group.intro && <p className="max-w-[34em] px-3 pb-3 pt-2 text-[20px] font-medium leading-[1.25] [font-family:var(--s-fonte-titulo)] text-[var(--s-dark)]">{group.intro}</p>}
            <ul className={`grid gap-0.5 ${duasColunas ? "grid-cols-2" : ""}`}>
              {group.items.map((item) => (
                <li key={item.id}>
                  <SiteLink to={item} onClick={onClose} className="s-painel-link" onPointerEnter={() => setFoco(item.img)} onFocus={() => setFoco(item.img)}>
                    <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-5 text-[var(--s-dark)]">{item.label}{item.kind === "externo" && <External />}</span>
                    {item.desc && <span className="mt-0.5 block text-[13px] leading-[18px] text-[var(--s-texto-2)]">{item.desc}</span>}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
          {imagem && <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-[var(--s-soft-gray)]"><Image key={imagem} src={imagem} alt="" fill sizes="220px" className="s-peca-troca object-cover" /></div>}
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

/** recolher: o nome vira "S/" ao rolar em todas as páginas, como na home. */
export function Header({ recolher = true }: { recolher?: boolean } = {}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faixa, setFaixa] = useState<[number, number] | null>(null);
  const bucket = useSyncExternalStore(subscribeMq, readBucket, () => "nav" as Bucket);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMenuOpen(false); menuBtnRef.current?.focus(); };
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // footer escuro passando sob o header: a parte sobreposta fica escura (clip-path), como a camada [data-clip-path-nav] do original
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      /* seção escura passando sob o topo: a parte sobreposta do topo fica escura e o símbolo inverte junto */
      let nova: [number, number] | null = null;
      document.querySelectorAll("[data-escuro]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < 84 && r.bottom > 0) nova = [Math.max(0, r.top), Math.max(0, 84 - r.bottom)];
      });
      setFaixa((a) => (a?.[0] === (nova as [number, number] | null)?.[0] && a?.[1] === (nova as [number, number] | null)?.[1] ? a : nova));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  /* símbolo vivo: a barra respira, inclina com a rolagem, olha para o cursor e assume a cor da seção em que está */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raiz = document.documentElement.style;
    let raf = 0, ultimoY = window.scrollY, vel = 0, cursor = 0, atual = 0, acento = "";
    const onMove = (e: PointerEvent) => {
      const logo = document.querySelector("header [data-logo]")?.getBoundingClientRect();
      if (!logo) return;
      const dx = e.clientX - (logo.left + logo.width / 2), dy = e.clientY - (logo.top + logo.height / 2);
      cursor = Math.exp(-(dx * dx + dy * dy) / 90000) * Math.max(-1, Math.min(1, dx / 120)) * 12;
    };
    const quadro = (t: number) => {
      raf = requestAnimationFrame(quadro);
      if (document.hidden) return;
      const y = window.scrollY;
      vel += ((y - ultimoY) - vel) * 0.12; ultimoY = y;
      const alvo = Math.sin(t / 1400) * 3 + Math.max(-14, Math.min(14, vel * 0.5)) + cursor;
      atual += (alvo - atual) * 0.1;
      raiz.setProperty("--s-inclina", `${atual.toFixed(2)}deg`);
      let novo = "";
      document.querySelectorAll<HTMLElement>("[data-acento]").forEach((el) => { const r = el.getBoundingClientRect(); if (r.top <= 120 && r.bottom > 120) novo = el.dataset.acento ?? ""; });
      if (novo !== acento) { acento = novo; if (novo) raiz.setProperty("--s-acento", novo); else raiz.removeProperty("--s-acento"); }
    };
    raf = requestAnimationFrame(quadro);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpenId(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenId(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [openId]);

  /* passar o mouse abre; clique em um painel aberto pelo mouse o mantém aberto, e um segundo clique fecha */
  const timer = useRef(0);
  const porHover = useRef(false);
  const hover = (id: string, dentro: boolean) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (dentro) { setOpenId((cur) => { if (cur !== id) porHover.current = true; return id; }); }
      else if (porHover.current) setOpenId((cur) => (cur === id ? null : cur));
    }, dentro ? 70 : 180);
  };
  const toggle = (id: string) => {
    window.clearTimeout(timer.current);
    if (openId === id && porHover.current) { porHover.current = false; return; }
    porHover.current = false;
    setOpenId((cur) => (cur === id ? null : id));
  };
  const left = navGroups.filter((g) => g.side === "left");
  const right = navGroups.filter((g) => g.side === "right");
  /* seletor de idioma sai até existirem as versões EN e ES (antes levava a uma página "Em breve") */
  const logoMode: SyntropicNameMode = recolher && bucket === "nav" && scrolled ? "mark" : "full";

  const bar = (dark: boolean) => (
    <nav className="a-container relative flex h-full items-center justify-between" aria-label={dark ? undefined : "Principal"}>
      <div className="hidden items-center gap-2 nav:flex">
        <SiteLink to={newsLink} tabIndex={dark ? -1 : undefined} className="a-pill">{newsLink.label}</SiteLink>
        {left.map((g) => (<NavMenu key={g.id} group={g} decorative={dark} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} onHover={(d) => { if (!dark) hover(g.id, d); }} />))}
      </div>
      <SiteLink to={home} tabIndex={dark ? -1 : undefined} aria-label="Syntropic Studio, início" data-logo="syntropic" className="max-lg:-my-2 max-lg:py-2 nav:absolute nav:left-1/2 nav:top-1/2 nav:-translate-x-1/2 nav:-translate-y-1/2">
        {/* as duas variantes saem no HTML e o CSS escolhe: antes da hidratação o nome completo não estoura 360 px */}
        {/* celular/tablet: nome inteiro à esquerda que recolhe em "S/" ao rolar, como no computador */}
        <span className="flex h-10 items-center lg:hidden"><SyntropicName mode={recolher && scrolled ? "mark" : "full"} esquerda dark={dark} /></span>
        <span className="hidden h-6 items-center lg:flex"><SyntropicName mode={logoMode} dark={dark} /></span>
      </SiteLink>
      <div className="flex items-center gap-2">
        {right.map((g) => (<div key={g.id} className="hidden nav:block"><NavMenu group={g} decorative={dark} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} onHover={(d) => { if (!dark) hover(g.id, d); }} /></div>))}
        <button ref={dark ? undefined : menuBtnRef} type="button" tabIndex={dark ? -1 : undefined} aria-label="Abrir menu" aria-expanded={menuOpen} aria-haspopup="dialog" className="a-pill !size-10 !justify-center !p-0 sm:!size-7" onClick={() => { setOpenId(null); setMenuOpen(true); }}><Menu className="size-5" /></button>
      </div>
    </nav>
  );

  return (
    <header ref={ref} className="sticky top-0 z-40 h-[84px] bg-[var(--color-gray-050)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Pular para o conteúdo</a>
      {bar(false)}
      {faixa !== null && (
        <div aria-hidden className="a-header-dark absolute inset-0 bg-[var(--color-gray-950)]" style={{ clipPath: `inset(${faixa[0]}px 0 ${faixa[1]}px 0)` }}>{bar(true)}</div>
      )}
      {menuOpen && <MenuOverlay onClose={closeMenu} />}
    </header>
  );
}
