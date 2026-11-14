import { ArrowUp, ChevronDown, Mic, Paperclip, SlidersHorizontal } from "lucide-react";
import type { CSSProperties, KeyboardEvent, Ref } from "react";
import { HOME, modelById, type ModelId } from "../content";
import { ModelMenu } from "../ModelSelector/ModelMenu";

type ComposerProps = {
  value: string;
  /** web: com onChange vira um campo de texto real; sem ele (filme), o texto é desenhado com cursor próprio */
  onChange?: (v: string) => void;
  onSend?: () => void;
  model: ModelId;
  menuOpen?: boolean;
  menuProgress?: number;
  hoveredModel?: ModelId | null;
  onToggleMenu?: () => void;
  onSelectModel?: (id: ModelId) => void;
  focused?: boolean;
  /** filme: cursor de texto visível neste quadro */
  caret?: boolean;
  modelBtnHover?: boolean;
  sendPressed?: boolean;
  sendScale?: number;
  /** filme: estilo extra do botão de envio (ex.: contorno antes de preencher) */
  sendStyle?: CSSProperties;
  contextPercent?: number;
  note?: string;
  inputRef?: Ref<HTMLTextAreaElement>;
  onFocusChange?: (f: boolean) => void;
  style?: CSSProperties;
};

function ContextRing({ percent }: { percent: number }) {
  const r = 7, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 18 18" style={{ width: "1.35em", height: "1.35em" }} aria-hidden>
      <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <circle cx="9" cy="9" r={r} fill="none" stroke="#D97757" strokeWidth="2" strokeLinecap="round" strokeDasharray={`${(c * percent) / 100} ${c}`} transform="rotate(-90 9 9)" />
    </svg>
  );
}

/** Compositor de mensagens premium. */
export function Composer({
  value, onChange, onSend, model, menuOpen, menuProgress, hoveredModel, onToggleMenu, onSelectModel,
  focused, caret, modelBtnHover, sendPressed, sendScale, sendStyle, contextPercent = 4, note, inputRef, onFocusChange, style,
}: ComposerProps) {
  const info = modelById(model);
  const canSend = value.trim().length > 0;
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) onSend?.();
    }
  };
  const isMenuOpen = menuProgress !== undefined ? menuProgress > 0.001 : menuOpen;

  return (
    <div style={style}>
      <div className={`si-composer${focused ? " is-focused" : ""}`}>
        {onChange ? (
          <textarea
            ref={inputRef}
            className="si-composer-input"
            rows={2}
            value={value}
            placeholder={HOME.placeholder}
            aria-label="Mensagem"
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKey}
            onFocus={() => onFocusChange?.(true)}
            onBlur={() => onFocusChange?.(false)}
          />
        ) : (
          <div className="si-composer-input" aria-hidden>
            {value ? <span>{value}</span> : null}
            {caret ? <span className="si-caret" /> : null}
            {!value ? <span className="si-placeholder">{HOME.placeholder}</span> : null}
          </div>
        )}
        <div className="si-composer-bar">
          <button type="button" className="si-icon-btn" aria-label="Anexar arquivos"><Paperclip size="1.1em" strokeWidth={1.8} /></button>
          <button type="button" className="si-chip-btn"><SlidersHorizontal size="1em" strokeWidth={1.8} /><span className="si-hide-sm">Ferramentas</span></button>
          <div className="si-model-wrap">
            <button
              type="button"
              className={`si-chip-btn si-model-btn${isMenuOpen ? " is-open" : ""}${modelBtnHover ? " is-hover" : ""}`}
              onClick={onToggleMenu}
              aria-haspopup="listbox"
              aria-expanded={!!isMenuOpen}
              aria-controls="si-model-menu"
            >
              {info.name}
              <ChevronDown size="0.95em" strokeWidth={2} style={{ transform: isMenuOpen ? "rotate(180deg)" : undefined }} />
            </button>
            <ModelMenu id="si-model-menu" selected={model} open={menuOpen} progress={menuProgress} hovered={hoveredModel} onSelect={onSelectModel} />
          </div>
          <div className="si-bar-right">
            <span className="si-context si-hide-sm" title="Contexto utilizado"><ContextRing percent={contextPercent} />{contextPercent}%</span>
            <button type="button" className="si-icon-btn" aria-label="Ditar por voz"><Mic size="1.1em" strokeWidth={1.8} /></button>
            <button
              type="button"
              className={`si-send${sendPressed ? " is-pressed" : ""}`}
              disabled={onChange ? !canSend : false}
              onClick={onSend}
              aria-label="Enviar mensagem"
              style={sendScale !== undefined || sendStyle ? { ...sendStyle, ...(sendScale !== undefined ? { transform: `scale(${sendScale.toFixed(4)})` } : null) } : undefined}
            >
              <ArrowUp size="1.15em" strokeWidth={2.3} />
            </button>
          </div>
        </div>
      </div>
      {note ? <p className="si-composer-note">{note}</p> : null}
    </div>
  );
}
