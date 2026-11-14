import { BarChart3, CalendarDays, FolderKanban, LayoutDashboard, Search, Settings, Users } from "lucide-react";
import type { CSSProperties } from "react";
import { clamp, ease, rise } from "../animations/motion";
import { palette } from "../themes/tokens";

/**
 * Prévia do produto que a inteligência constrói: "Prumo", uma plataforma
 * cenográfica de gestão inteligente de projetos. Sempre em Ivory e Clay.
 */

export type DashboardReveal = { rail?: number; top?: number; kpis?: number; chart?: number; projects?: number; tasks?: number };

const WEEKS = [42, 55, 48, 63, 58, 72, 69, 84];
const PLAN = [50, 52, 56, 60, 64, 68, 72, 76];
const PROJECTS = [
  { name: "Portal do cliente", pct: 82, color: palette.olive },
  { name: "Aplicativo de campo", pct: 64, color: palette.blue },
  { name: "Integração financeira", pct: 47, color: palette.clay },
  { name: "Central de relatórios", pct: 31, color: palette.gray },
];
const TASKS = [
  { name: "Revisar fluxo de aprovação", when: "Hoje", chip: "Prioridade", bg: "rgba(217,119,87,.16)", fg: "#A5462B" },
  { name: "Publicar painel da equipe", when: "Amanhã", chip: "Em curso", bg: "rgba(106,155,204,.18)", fg: "#3F6E9C" },
  { name: "Validar integrações", when: "Sex.", chip: "Pronto", bg: "rgba(120,140,93,.18)", fg: "#56673F" },
];
const AVATARS = [palette.clay, palette.blue, palette.olive, palette.dark];

const step = (p: number | undefined, i: number, n: number) => (p === undefined ? undefined : ease.out(clamp(p * (n + 1) - i)));

function Chart({ p }: { p?: number }) {
  const W = 300, H = 120, pad = 6, bw = 22, gap = (W - pad * 2 - bw * WEEKS.length) / (WEEKS.length - 1);
  const grow = p === undefined ? 1 : p;
  const linePts = PLAN.map((v, i) => `${pad + i * (bw + gap) + bw / 2},${H - (v / 100) * H}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H + 4}`} style={{ width: "100%", height: "auto", display: "block" }} aria-hidden>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke={palette.softGray} strokeWidth="1" />)}
      {WEEKS.map((v, i) => {
        const local = clamp(grow * 1.6 - i * 0.08);
        const h = (v / 100) * H * ease.out(local);
        return <rect key={i} x={pad + i * (bw + gap)} y={H - h} width={bw} height={h} rx="5" fill={i === WEEKS.length - 1 ? palette.clay : "#E3B9A8"} />;
      })}
      <polyline points={linePts} fill="none" stroke={palette.blue} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="420" strokeDashoffset={420 * (1 - clamp(grow * 1.3 - 0.3))} />
    </svg>
  );
}

export function DashboardPreview({ reveal, style }: { reveal?: DashboardReveal; style?: CSSProperties }) {
  const r = reveal ?? {};
  const has = reveal !== undefined;
  const v = (k: keyof DashboardReveal) => (has ? r[k] ?? 0 : undefined);
  return (
    <div className="si-dash" style={style} aria-label="Prévia da plataforma Prumo">
      <div className="si-dash-rail" style={{ opacity: has ? v("rail") : undefined }}>
        <div className="si-dash-logo">P</div>
        {[LayoutDashboard, FolderKanban, CalendarDays, Users, BarChart3].map((Icon, i) => (
          <span key={i} className={`si-dash-rail-ico${i === 0 ? " is-on" : ""}`} style={rise(step(v("rail"), i, 5), 0.4)}>
            <Icon size="1.05em" strokeWidth={1.8} />
          </span>
        ))}
        <span className="si-dash-rail-ico" style={{ marginTop: "auto", ...rise(v("rail"), 0.4) }}><Settings size="1.05em" strokeWidth={1.8} /></span>
      </div>

      <div className="si-dash-main">
        <div className="si-dash-top" style={rise(v("top"), 0.5)}>
          <div>
            <div className="si-dash-title">Visão geral</div>
            <div className="si-dash-sub">Prumo · Gestão inteligente de projetos</div>
          </div>
          <div className="si-dash-search"><Search size="1.1em" strokeWidth={2} />Buscar projetos</div>
          <div className="si-dash-avatars">
            {AVATARS.map((c, i) => <i key={i} style={{ background: c }}>{"ACMR"[i]}</i>)}
          </div>
        </div>

        <div className="si-dash-kpis">
          {[
            { label: "Projetos ativos", value: "24", delta: "+3 neste mês" },
            { label: "Entregas no prazo", value: "96%", delta: "+4 pontos" },
            { label: "Horas planejadas", value: "1.284", delta: "Equilíbrio da equipe" },
          ].map((k, i) => (
            <div key={k.label} className="si-kpi" style={rise(step(v("kpis"), i, 3), 0.6)}>
              <div className="si-kpi-label">{k.label}</div>
              <div className="si-kpi-value">{k.value}</div>
              <div className="si-kpi-delta">{k.delta}</div>
            </div>
          ))}
        </div>

        <div className="si-dash-row">
          <div className="si-dash-card" style={rise(v("chart"), 0.6)}>
            <div className="si-dash-card-head">
              <span className="si-dash-card-title">Progresso semanal</span>
              <span className="si-dash-card-tag">8 semanas</span>
            </div>
            <Chart p={v("chart")} />
            <div className="si-dash-legend">
              <span><i style={{ background: palette.clay }} />Entregas</span>
              <span><i style={{ background: palette.blue }} />Planejado</span>
            </div>
          </div>
          <div className="si-dash-card" style={rise(v("projects"), 0.6)}>
            <div className="si-dash-card-head">
              <span className="si-dash-card-title">Projetos</span>
              <span className="si-dash-card-tag">Ativos</span>
            </div>
            {PROJECTS.map((p, i) => {
              const fill = has ? ease.out(clamp((v("projects") ?? 0) * 1.5 - i * 0.12)) : 1;
              return (
                <div key={p.name} className="si-proj">
                  <span className="si-proj-name">{p.name}</span>
                  <span className="si-proj-pct">{Math.round(p.pct * fill)}%</span>
                  <span className="si-proj-track"><i style={{ width: `${p.pct * fill}%`, background: p.color }} /></span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="si-dash-tasks">
          {TASKS.map((t, i) => (
            <div key={t.name} className="si-task" style={rise(step(v("tasks"), i, 3), 0.6)}>
              <span className="si-task-name">{t.name}</span>
              <span className="si-task-meta">
                {t.when}
                <span className="si-task-chip" style={{ background: t.bg, color: t.fg }}>{t.chip}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
