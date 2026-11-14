import type { CSSProperties } from "react";
import { clamp, ease } from "../animations/motion";

/** Estrutura do produto antes do conteúdo: os mesmos blocos da prévia, ainda sem dados. */
export function DashboardSkeleton({ p = 1, style }: { p?: number; style?: CSSProperties }) {
  const at = (i: number, n = 12) => ease.out(clamp(p * (n + 2) - i));
  const bar = (w: string, h = "0.7em", i = 0, clay = false): CSSProperties => ({
    width: w, height: h, borderRadius: "99em", background: clay ? "rgba(217,119,87,0.55)" : "#E8E6DC", opacity: at(i), transformOrigin: "left center", transform: `scaleX(${at(i).toFixed(4)})`,
  });
  const box: CSSProperties = { border: "1.5px dashed #D6D4CA", borderRadius: "0.95em", background: "rgba(232,230,220,0.25)" };
  return (
    <div className="si-dash" style={{ boxShadow: "none", borderStyle: "dashed", borderColor: "#CFCDC4", background: "transparent", ...style }} aria-hidden>
      <div className="si-dash-rail" style={{ background: "rgba(232,230,220,0.6)", opacity: at(0) }}>
        <div style={{ width: "2em", height: "2em", borderRadius: "0.6em", background: "rgba(217,119,87,0.45)", marginBottom: "0.5em" }} />
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: "1.3em", height: "1.3em", borderRadius: "0.4em", background: "#E8E6DC", margin: "0.45em 0" }} />)}
      </div>
      <div className="si-dash-main">
        <div className="si-dash-top" style={{ height: "2.4em" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.45em" }}>
            <div style={bar("8em", "0.9em", 1)} />
            <div style={bar("13em", "0.55em", 2)} />
          </div>
          <div style={{ marginLeft: "auto", ...bar("7em", "1.6em", 2) }} />
        </div>
        <div className="si-dash-kpis">
          {[3, 4, 5].map((i) => (
            <div key={i} style={{ ...box, height: "5.6em", padding: "0.85em", display: "flex", flexDirection: "column", gap: "0.55em", opacity: at(i) }}>
              <div style={bar("60%", "0.55em", i)} />
              <div style={bar("40%", "1.3em", i + 1, i === 3)} />
            </div>
          ))}
        </div>
        <div className="si-dash-row">
          <div style={{ ...box, height: "13.4em", padding: "0.9em", display: "flex", alignItems: "flex-end", gap: "0.6em", opacity: at(6) }}>
            {[40, 55, 48, 62, 58, 72, 68, 84].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h * at(7 + i * 0.3)}%`, borderRadius: "0.35em", background: i === 7 ? "rgba(217,119,87,0.5)" : "#E8E6DC" }} />
            ))}
          </div>
          <div style={{ ...box, height: "13.4em", padding: "0.9em", display: "flex", flexDirection: "column", gap: "1.05em", opacity: at(7) }}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={bar(`${85 - i * 14}%`, "0.5em", 8 + i * 0.5)} />)}
          </div>
        </div>
        <div className="si-dash-tasks">
          {[10, 11, 12].map((i) => <div key={i} style={{ ...box, height: "3.9em", opacity: at(i) }} />)}
        </div>
      </div>
    </div>
  );
}
