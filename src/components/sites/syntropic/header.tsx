"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SiteLink } from "./site-link";
import { MenuOverlay } from "./menu-overlay";
import { SyntropicName, type SyntropicNameMode } from "./syntropic-name";
import { home, navGroups, newsLink, type NavGroup } from "@/config/links";

/** Item do topo com folha que desce em toda a largura. `instantaneo`: trocando de um item aberto para outro, sem repetir a entrada. */
function NavMenu({ group, open, instantaneo, onToggle, onClose, onHover, decorative }: { group: NavGroup; open: boolean; instantaneo: boolean; onToggle: () => void; onClose: () => void; onHover: (dentro: boolean) => void; decorative?: boolean }) {
  const panelId = `nav-panel-${group.id}`;
  const inicial = group.imagem ? [group.imagem] : [];
  const [vistas, setVistas] = useState(inicial);
  const [foco, setFoco] = useState<string | undefined>();
  const atual = foco ?? group.imagem;
  const verImagem = (img?: string) => { setFoco(img); if (img) setVistas((v) => (v.includes(img) ? v : [...v, img])); };
  return (
    <div className="flex h-[84px] items-center" onPointerEnter={(e) => { if (e.pointerType === "mouse") onHover(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onHover(false); }}>
      <button type="button" className="s-nav" tabIndex={decorative ? -1 : undefined} aria-expanded={open} aria-controls={decorative ? undefined : panelId} onClick={onToggle}>{group.label}</button>
      {open && !decorative && (
        <div id={panelId} data-instantaneo={instantaneo || undefined} className="s-folha absolute inset-x-0 top-[84px] z-50">
          <div className="a-container grid grid-cols-12 gap-x-6">
            {group.intro && <p className="s-folha-frase col-span-4 py-12">{group.intro}</p>}
            <ul className={`col-span-5 grid content-start gap-x-6 py-10 ${group.items.length > 4 ? "grid-cols-2" : ""}`}>
              {group.items.map((item) => (
                <li key={item.id}>
                  <SiteLink to={item} onClick={onClose} className="s-folha-link" onPointerEnter={() => verImagem(item.img)} onFocus={() => verImagem(item.img)}>
                    <span className="s-folha-nome">{item.label}</span>
                    {item.desc && <span className="s-folha-desc">{item.desc}</span>}
                  </SiteLink>
                </li>
              ))}
            </ul>
            <div aria-hidden className="relative col-span-3 min-h-[320px] bg-[var(--s-soft-gray)]">
              {vistas.map((img) => <Image key={img} src={img} alt="" fill sizes="25vw" className="s-mapa-placa object-cover" style={{ opacity: img === atual ? 1 : 0 }} />)}
            </div>
          </div>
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

/** recolher: o nome vira "S\\" ao rolar em todas as páginas, como na home. */
export function Header({ recolher = true }: { recolher?: boolean } = {}) {
  const [aberto, setAberto] = useState<{ id: string | null; instantaneo: boolean }>({ id: null, instantaneo: false });
  const openId = aberto.id;
  const setOpenId = (id: string | null) => setAberto({ id, instantaneo: false });
  const abrir = (id: string) => setAberto((cur) => ({ id, instantaneo: cur.id !== null && cur.id !== id }));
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
      if (dentro) { porHover.current = true; abrir(id); }
      else if (porHover.current) setAberto((cur) => (cur.id === id ? { id: null, instantaneo: false } : cur));
    }, dentro ? 70 : 180);
  };
  const toggle = (id: string) => {
    window.clearTimeout(timer.current);
    if (openId === id && porHover.current) { porHover.current = false; return; }
    porHover.current = false;
    if (openId === id) setOpenId(null); else abrir(id);
  };
  const left = navGroups.filter((g) => g.side === "left");
  const right = navGroups.filter((g) => g.side === "right");
  /* seletor de idioma sai até existirem as versões EN e ES (antes levava a uma página "Em breve") */
  const logoMode: SyntropicNameMode = recolher && bucket === "nav" && scrolled ? "mark" : "full";

  const bar = (dark: boolean) => (
    <nav className="a-container flex h-full items-center justify-between" aria-label={dark ? undefined : "Principal"}>
      <div className="hidden items-center gap-8 nav:flex">
        <SiteLink to={newsLink} tabIndex={dark ? -1 : undefined} className="s-nav">{newsLink.label}</SiteLink>
        {left.map((g) => (<NavMenu key={g.id} group={g} decorative={dark} instantaneo={aberto.instantaneo} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} onHover={(d) => { if (!dark) hover(g.id, d); }} />))}
      </div>
      <SiteLink to={home} tabIndex={dark ? -1 : undefined} aria-label="Syntropic Studio, início" data-logo="syntropic" className="max-lg:-my-2 max-lg:py-2 nav:absolute nav:left-1/2 nav:top-1/2 nav:-translate-x-1/2 nav:-translate-y-1/2">
        {/* as duas variantes saem no HTML e o CSS escolhe: antes da hidratação o nome completo não estoura 360 px */}
        {/* celular/tablet: nome inteiro à esquerda que recolhe em "S\\" ao rolar, como no computador */}
        <span className="flex h-10 items-center lg:hidden"><SyntropicName mode={recolher && scrolled ? "mark" : "full"} esquerda dark={dark} /></span>
        <span className="hidden h-6 items-center lg:flex"><SyntropicName mode={logoMode} dark={dark} /></span>
      </SiteLink>
      <div className="flex items-center gap-8">
        {right.map((g) => (<div key={g.id} className="hidden nav:block"><NavMenu group={g} decorative={dark} instantaneo={aberto.instantaneo} open={openId === g.id} onToggle={() => toggle(g.id)} onClose={() => setOpenId(null)} onHover={(d) => { if (!dark) hover(g.id, d); }} /></div>))}
        <button ref={dark ? undefined : menuBtnRef} type="button" tabIndex={dark ? -1 : undefined} aria-label="Abrir menu" aria-expanded={menuOpen} aria-haspopup="dialog" className="s-nav" onClick={() => { setOpenId(null); setMenuOpen(true); }}>Menu</button>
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
