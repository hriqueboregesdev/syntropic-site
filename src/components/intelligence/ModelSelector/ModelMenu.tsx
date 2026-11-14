import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { MODELS, type ModelId } from "../content";

type ModelMenuProps = {
  selected: ModelId;
  open?: boolean;
  /** filme: abertura 0→1 controlada por quadro (substitui a transição CSS) */
  progress?: number;
  hovered?: ModelId | null;
  onSelect?: (id: ModelId) => void;
  id?: string;
};

/** Menu suspenso de modelos (abre para cima, a partir do botão do compositor). */
export function ModelMenu({ selected, open = false, progress, hovered, onSelect, id }: ModelMenuProps) {
  const isOpen = progress !== undefined ? progress > 0.001 : open;
  const style: CSSProperties | undefined =
    progress === undefined
      ? undefined
      : {
          opacity: Math.min(1, progress * 1.6),
          transform: `translateY(${((1 - progress) * 0.5).toFixed(4)}em) scale(${(0.97 + 0.03 * progress).toFixed(4)})`,
          filter: progress < 0.999 ? `blur(${((1 - progress) * 10).toFixed(2)}px)` : undefined,
        };
  return (
    <div id={id} className={`si-menu${isOpen ? " is-open" : ""}`} style={style} role="listbox" aria-label="Modelos" aria-hidden={!isOpen}>
      <div className="si-menu-label">Modelo</div>
      {MODELS.map(({ id: mid, name, description, icon: Icon }) => (
        <button
          key={mid}
          type="button"
          role="option"
          aria-selected={selected === mid}
          tabIndex={isOpen ? 0 : -1}
          className={`si-menu-item${selected === mid ? " is-selected" : ""}${hovered === mid ? " is-hover" : ""}`}
          onClick={() => onSelect?.(mid)}
        >
          <span className="si-menu-ico"><Icon size="1.1em" strokeWidth={1.8} /></span>
          <span>
            <span className="si-menu-name">{name}</span>
            <span className="si-menu-desc">{description}</span>
          </span>
          {selected === mid ? <Check className="si-menu-check" size="1.1em" strokeWidth={2.4} /> : <span />}
        </button>
      ))}
      <div className="si-menu-foot">Modelos conceituais, apresentados para demonstração.</div>
    </div>
  );
}
