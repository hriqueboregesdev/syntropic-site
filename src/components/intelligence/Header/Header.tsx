import { Ellipsis, Moon, MonitorPlay, PanelLeft, Sun } from "lucide-react";
import type { CSSProperties } from "react";
import { rise } from "../animations/motion";
import type { ThemeName } from "../themes/tokens";

type HeaderProps = {
  area?: string;
  modelName: string;
  status?: string;
  theme: ThemeName;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
  onTheme?: (t: ThemeName) => void;
  onPresent?: () => void;
  /** filme: entrada do título, do indicador e das ações */
  reveal?: { title?: number; status?: number; actions?: number };
  style?: CSSProperties;
};

/** Cabeçalho discreto: área atual, modelo ativo, disponibilidade e controles de apresentação. */
export function Header({ area = "Nova conversa", modelName, status = "Disponível", theme, sidebarCollapsed, onToggleSidebar, onTheme, onPresent, reveal, style }: HeaderProps) {
  return (
    <header className="si-header" style={style}>
      {sidebarCollapsed && (
        <button type="button" className="si-icon-btn" onClick={onToggleSidebar} aria-label="Expandir barra lateral">
          <PanelLeft size="1.1em" strokeWidth={1.8} />
        </button>
      )}
      <div className="si-header-title" style={rise(reveal?.title, 0.35)}>
        <b>SYNTROPIC INTELLIGENCE</b>
        <span className="si-hide-sm">/ {area}</span>
      </div>
      <div className="si-status" style={rise(reveal?.status, 0.35)} role="status">
        <i className="si-dot" />
        <span className="si-status-text">{status}</span>
      </div>
      <div className="si-header-actions" style={rise(reveal?.actions, 0.35)}>
        <span className="si-model-badge si-hide-sm"><i />{modelName}</span>
        <div className="si-seg" role="group" aria-label="Tema">
          <button type="button" className={theme === "dark" ? "is-on" : ""} onClick={() => onTheme?.("dark")} aria-pressed={theme === "dark"} aria-label="Tema escuro">
            <Moon size="0.95em" strokeWidth={1.9} />
          </button>
          <button type="button" className={theme === "light" ? "is-on" : ""} onClick={() => onTheme?.("light")} aria-pressed={theme === "light"} aria-label="Tema claro">
            <Sun size="0.95em" strokeWidth={1.9} />
          </button>
        </div>
        <button type="button" className="si-present-btn si-hide-sm" onClick={onPresent}>
          <MonitorPlay size="1.05em" strokeWidth={1.8} />
          Apresentar
        </button>
        <button type="button" className="si-icon-btn" aria-label="Mais opções">
          <Ellipsis size="1.15em" strokeWidth={1.9} />
        </button>
      </div>
    </header>
  );
}
