import { PanelLeft, Settings } from "lucide-react";
import type { CSSProperties } from "react";
import { UserAvatar } from "../brand/avatar";
import { Selo } from "../brand/selo";
import { NAV, PROJECTS, type NavId } from "../content";
import { rise } from "../animations/motion";

type SidebarProps = {
  collapsed?: boolean;
  activeNav?: NavId;
  activeProject?: string;
  onToggle?: () => void;
  onNav?: (id: NavId) => void;
  onProject?: (id: string) => void;
  /** filme: progresso de entrada de cada bloco (cabeçalho, navegação, projetos, rodapé) */
  reveal?: { head?: number; nav?: number; projects?: number; foot?: number };
  style?: CSSProperties;
};

export function Sidebar({ collapsed = false, activeNav = "new", activeProject, onToggle, onNav, onProject, reveal, style }: SidebarProps) {
  return (
    <aside className={`si-sidebar${collapsed ? " is-collapsed" : ""}`} style={style} aria-label="Navegação da Syntropic Intelligence">
      <div className="si-sb-head" style={rise(reveal?.head, 0.4)}>
        <Selo color="clay" size="1.75em" />
        <div className="si-sb-brand">
          <b>SYNTROPIC</b>
          <span>INTELLIGENCE</span>
        </div>
        <button type="button" className="si-icon-btn si-sb-toggle" onClick={onToggle} aria-label={collapsed ? "Expandir barra lateral" : "Recolher barra lateral"} aria-expanded={!collapsed}>
          <PanelLeft size="1.1em" strokeWidth={1.8} />
        </button>
      </div>

      <nav className="si-nav" style={rise(reveal?.nav, 0.4)}>
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`si-nav-item${id === "new" ? " si-nav-new" : ""}${activeNav === id && id !== "new" ? " is-active" : ""}`}
            onClick={() => (id === "new" && collapsed ? onToggle?.() : onNav?.(id))}
            aria-current={activeNav === id ? "page" : undefined}
            title={collapsed ? label : undefined}
          >
            {id === "new" ? (
              <span className="si-nav-ico"><Icon size="0.95em" strokeWidth={2.1} /></span>
            ) : (
              <Icon size="1.15em" strokeWidth={1.8} />
            )}
            <span className="si-nav-label si-sb-fade">{label}</span>
          </button>
        ))}
      </nav>

      <div style={rise(reveal?.projects, 0.4)}>
        <div className="si-sb-label si-sb-fade">Projetos</div>
        <div className="si-nav">
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`si-nav-item${activeProject === p.id ? " is-active" : ""}`}
              onClick={() => onProject?.(p.id)}
              title={collapsed ? p.label : undefined}
            >
              <span className="si-project-dot" style={{ background: p.color }} />
              <span className="si-nav-label si-sb-fade">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="si-sb-foot" style={rise(reveal?.foot, 0.4)}>
        <div className="si-user">
          <UserAvatar />
          <div className="si-sb-fade">
            <div className="si-user-name">Fundador</div>
            <div className="si-user-plan">Plano Demonstração</div>
          </div>
          <button type="button" className="si-icon-btn si-sb-fade" aria-label="Configurações">
            <Settings size="1.1em" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </aside>
  );
}
