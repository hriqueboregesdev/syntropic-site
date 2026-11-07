import { ArrowLeft, ArrowRight } from "./icons";

interface Props { index: number; count: number; onPrev: () => void; onNext: () => void; tone?: "light" | "dark" }

/** Controles do carrossel mobile: anterior · contador mono "01 / 04" · próximo (botões 28×28, raio 8). */
export function CarouselControls({ index, count, onPrev, onNext, tone = "light" }: Props) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const btn = tone === "light"
    ? "border-[var(--color-gray-200)] bg-[var(--color-gray-100)] text-[var(--color-gray-700)] hover:bg-[var(--color-gray-200)]"
    : "border-[var(--color-gray-700)] bg-[var(--color-gray-850,#1f1e1d)] text-[var(--color-gray-050)] hover:bg-[var(--color-gray-800)]";
  const base = `grid size-7 place-items-center rounded-lg border transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none ${btn}`;
  return (
    <div className="flex h-7 items-center justify-between">
      <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={onPrev} className={base}><ArrowLeft className="size-4" /></button>
      <span className="a-mono text-[11px] leading-[16.5px] text-[var(--color-gray-600)]" aria-live="polite">{pad(index + 1)} / {pad(count)}</span>
      <button type="button" aria-label="Next slide" disabled={index === count - 1} onClick={onNext} className={base}><ArrowRight className="size-4" /></button>
    </div>
  );
}
