"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SiteLink } from "./site-link";
import { ArrowRight } from "./icons";
import type { Related } from "@/config/related";

/**
 * Chip "···" + popover "Related articles" (medidos no original em 2026-11-07, docs/research/anthropic-com/12):
 * popover 320px, p-16, gap 12, raio 16, borda gray-250, sombra 0 4px 5px rgba(0,0,0,.07), entrada scale(.95)+opacity 150ms.
 * Posição: abaixo do chip (sideOffset 8, alinhado ao início com −16px); sem espaço, acima; sem espaço nos dois, à direita.
 * Alinhamento vira "end" quando estoura a lateral. Fecha com Esc, clique fora ou no X; o foco volta ao chip.
 */
const W = 320, GAP = 8, ALIGN = -16, PAD = 8, HEADER = 84;

type Pos = { x: number; y: number; origin: string };

function place(chip: DOMRect, h: number): Pos {
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const top = HEADER + 16, bottom = vh - 16;
  let x = chip.left + ALIGN, ox = chip.width / 2 - ALIGN;
  if (x + W > vw - PAD) { x = chip.right - ALIGN - W; ox = W - chip.width / 2 + ALIGN; }
  x = Math.max(PAD, Math.min(x, vw - PAD - W));
  // candidatos na ordem do original (bottom → top → right); o primeiro que cabe vence, senão o que estoura menos ("bestFit")
  const below = { y: chip.bottom + GAP, over: Math.max(0, chip.bottom + GAP + h - bottom), origin: `${ox}px -${GAP}px` };
  const above = { y: chip.top - GAP - h, over: Math.max(0, top - (chip.top - GAP - h)), origin: `${ox}px calc(100% + ${GAP}px)` };
  let ry = chip.top + ALIGN; if (ry + h > bottom) ry = chip.bottom - ALIGN - h; ry = Math.max(top, ry);
  const rx = chip.right + GAP;
  const right = { y: ry, x: rx, over: Math.max(0, rx + W - (vw - PAD)) + Math.max(0, ry + h - bottom), origin: `-${GAP}px ${chip.top + chip.height / 2 - ry}px` };
  const pick = [below, above, right].reduce((best, c) => (c.over < best.over ? c : best));
  const fx = pick === right ? rx : x;
  return { x: fx + scrollX, y: pick.y + scrollY, origin: pick.origin };
}

function Constellation({ data }: { data: Related }) {
  const clip = useId().replace(/:/g, "");
  return (
    <div className="aspect-[280/105] w-full">
      <svg viewBox="0 0 280 105" preserveAspectRatio="xMidYMid meet" className="block size-full overflow-visible">
        <defs><clipPath id={clip}><circle cx="0" cy="0" r={data.nodes[0]?.r ?? 10.733} /></clipPath></defs>
        {data.edges.map((e, i) => (<line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} className="a-rel-edge" style={{ animationDelay: `${120 + i * 40}ms` }} stroke="var(--color-gray-950)" strokeWidth={1} />))}
        {data.nodes.map((n, i) => (
          <g key={n.link.id} transform={`translate(${n.x}, ${n.y})`}>
            <g className="a-rel-node" style={{ animationDelay: `${i * 40}ms` }}>
              <circle r={n.r} fill="var(--color-gray-050)" />
              {n.image && <image href={n.image} x={-n.r} y={-n.r} width={n.r * 2} height={n.r * 2} clipPath={`url(#${clip})`} preserveAspectRatio="xMidYMid slice" />}
            </g>
            {n.current && <circle r={n.r + 2} fill="none" stroke="var(--color-gray-950)" strokeWidth={1} />}
          </g>
        ))}
        {data.nodes.map((n) => (
          <SiteLink key={`hit-${n.link.id}`} to={n.link} aria-label={n.link.label}>
            <circle cx={n.x} cy={n.y} r={n.r + 6} fill="transparent" className="cursor-pointer" pointerEvents="all" />
          </SiteLink>
        ))}
      </svg>
    </div>
  );
}

export function MoreChip({ data }: { data: Related }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const close = useCallback((focus = true) => { setShown(false); setOpen(false); if (focus) btnRef.current?.focus(); }, []);

  useLayoutEffect(() => {
    if (!open || !btnRef.current || !popRef.current) return;
    const update = () => { if (btnRef.current && popRef.current) setPos(place(btnRef.current.getBoundingClientRect(), popRef.current.offsetHeight)); };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open]);

  useEffect(() => {
    if (!open || !pos) return;
    const raf = requestAnimationFrame(() => { setShown(true); popRef.current?.focus({ preventScroll: true }); });
    return () => cancelAnimationFrame(raf);
  }, [open, pos]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { const t = e.target as Node; if (!popRef.current?.contains(t) && !btnRef.current?.contains(t)) close(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open, close]);

  return (
    <div className="relative -m-2 flex shrink-0 p-2">
      <button
        ref={btnRef} type="button" aria-label={`Related to ${data.label}`} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined}
        onClick={() => (open ? close(false) : (setPos(null), setOpen(true)))}
        className={`a-chip relative inline-grid h-[18px] w-9 place-items-center rounded-full border after:absolute after:-inset-2 after:content-[''] ${open ? "a-chip-open" : ""}`}
      >
        <svg width="12" height="2" viewBox="0 0 12 2" aria-hidden className={`a-chip-icon ${open ? "" : "a-chip-icon-on"}`}><circle cx="1" cy="1" r="1" fill="currentColor" /><circle cx="6" cy="1" r="1" fill="currentColor" /><circle cx="11" cy="1" r="1" fill="currentColor" /></svg>
        <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden className={`a-chip-icon ${open ? "a-chip-icon-on" : ""}`}><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
      </button>
      {open && createPortal(
        <div
          ref={popRef} id={id} role="dialog" aria-label="Related articles" tabIndex={-1}
          data-side={pos ? undefined : "measuring"}
          style={{ position: "absolute", left: pos?.x ?? -9999, top: pos?.y ?? 0, transformOrigin: pos?.origin }}
          className={`a-rel-pop z-[45] flex w-[320px] flex-col items-start gap-3 rounded-2xl border border-[var(--color-gray-250)] bg-white p-4 text-[var(--color-gray-950)] shadow-[0_4px_5px_rgba(0,0,0,0.07)] outline-none ${shown ? "a-rel-pop-in" : ""}`}
        >
          <div className="flex w-full gap-3">
            <h3 className="a-h6 flex-1">Related articles</h3>
            <button type="button" aria-label="Close" onClick={() => close()} className="grid size-7 translate-x-0.5 -translate-y-0.5 place-items-center rounded-lg border border-[var(--color-gray-200)] bg-white text-[#4d4c48] transition-colors duration-200 hover:bg-[var(--color-gray-100)]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M15.1465 4.14642C15.3418 3.95121 15.6583 3.95118 15.8536 4.14642C16.0487 4.34168 16.0488 4.65822 15.8536 4.85346L10.7071 9.99997L15.8536 15.1465C16.0487 15.3417 16.0488 15.6583 15.8536 15.8535C15.6828 16.0244 15.4187 16.0461 15.2247 15.918L15.1465 15.8535L10 10.707L4.85352 15.8535C4.65827 16.0486 4.34168 16.0486 4.14648 15.8535C3.95129 15.6583 3.95142 15.3418 4.14648 15.1465L9.293 9.99997L4.14648 4.85346C3.95142 4.65818 3.95129 4.34162 4.14648 4.14642C4.34168 3.95128 4.65825 3.95138 4.85352 4.14642L10 9.29294L15.1465 4.14642Z" /></svg>
            </button>
          </div>
          <div className="flex w-full flex-col gap-4">
            <p className="a-caption text-[var(--color-gray-600)]">{data.summary}</p>
            <Constellation data={data} />
            <ul className="flex flex-col gap-2">
              {data.cards.map((c) => (
                <li key={c.link.id}>
                  <div className="relative min-w-min overflow-hidden rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-gray-050)] p-4 text-[#30302e] transition-colors duration-[250ms] ease-out has-[a:hover]:bg-[var(--color-gray-150)]">
                    <header className="mb-2 flex items-center justify-between gap-4 text-[11px] leading-[1.5] tracking-[0.018em] text-[var(--color-gray-600)]">
                      <div className="flex gap-4">{c.eyebrows.map((e) => (<p key={e}>{e}</p>))}</div>
                    </header>
                    <div className="a-caption a-clamp" style={{ "--lines": c.lines } as React.CSSProperties}>
                      <SiteLink to={c.link} className="text-[var(--color-gray-950)] after:absolute after:inset-0 after:content-['']">{c.link.label}</SiteLink>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <SiteLink to={data.viewMore} rel="nofollow" className="a-caption inline-flex h-7 items-center gap-1 rounded-lg border border-[var(--color-gray-200)] bg-[var(--color-gray-050)] pl-4 pr-3 text-[var(--color-gray-700)] transition-colors duration-200 hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-950)]">
            View more<ArrowRight className="size-4" />
          </SiteLink>
        </div>,
        document.body,
      )}
    </div>
  );
}
