import { CLAY, DARK, LOCKUP_H, LOCKUP_W, NAME_LETTERS, NAME_TRANSFORM, SELO_D, SELO_TRANSFORM, SELO_W } from "./selo-paths";

/**
 * Animação do logo do header no lugar da do original (autorizada pelo Henrique em 2026-11-07).
 * Mesma mecânica da Anthropic (wordmark ↔ símbolo ao rolar), com o lockup oficial do Selo:
 *  - "full": selo + nome "syntropic studio" (lockup horizontal oficial, sem distorção);
 *  - "mark": só o selo, centralizado na caixa do logo (as letras saem em cascata, o selo desliza ao centro);
 *  - "mark-left": só o selo, à esquerda (telas < 1024px, como o "A\" do original).
 * Tempos: letras 280ms com cascata de 22ms; selo 600ms cubic-bezier(.65,0,.35,1). Sem movimento com prefers-reduced-motion.
 */
export type SyntropicLogoMode = "full" | "mark" | "mark-left";

export function SyntropicLogo({ mode, className, dark }: { mode: SyntropicLogoMode; className?: string; dark?: boolean }) {
  const full = mode === "full";
  const shift = mode === "mark" ? (LOCKUP_W - SELO_W) / 2 : 0;
  const n = NAME_LETTERS.length;
  return (
    <svg viewBox={`0 0 ${LOCKUP_W} ${LOCKUP_H}`} className={className} aria-hidden data-mode={mode}>
      <g className="s-logo-selo" style={{ transform: `translateX(${shift}px)` }}>
        <path fillRule="evenodd" d={SELO_D} fill={CLAY} transform={SELO_TRANSFORM} />
      </g>
      <g transform={NAME_TRANSFORM} fill={dark ? "#FAF9F5" : DARK}>
        {NAME_LETTERS.map((d, i) => (
          <path
            key={i} d={d} className="s-logo-letter"
            style={{ opacity: full ? 1 : 0, transform: full ? "none" : "translateX(-24px)", transitionDelay: `${(full ? i : n - 1 - i) * 22}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}
