import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Selo } from "../brand/selo";
import { HOME, SUGGESTIONS } from "../content";
import { rise } from "../animations/motion";

type HomeHeroProps = {
  /** filme: entrada da saudação, do título, da descrição e dos cartões */
  reveal?: { greeting?: number; title?: number; description?: number; cards?: number };
  showSuggestions?: boolean;
  onPick?: (prompt: string) => void;
};

/** Página inicial: saudação, título, descrição e quatro sugestões. */
export function HomeHero({ reveal, showSuggestions = true, onPick }: HomeHeroProps) {
  return (
    <div className="si-home">
      <div className="si-greet" style={rise(reveal?.greeting)}>
        <Selo color="clay" size="1.15em" />
        {HOME.greeting}
      </div>
      <h1 className="si-title" style={rise(reveal?.title)}>{HOME.title}</h1>
      <p className="si-desc" style={rise(reveal?.description)}>{HOME.description}</p>
      {showSuggestions && <Suggestions style={rise(reveal?.cards)} onPick={onPick} />}
    </div>
  );
}

/** Quatro sugestões de atividade em cartões discretos. */
export function Suggestions({ onPick, style, hovered }: { onPick?: (prompt: string) => void; style?: CSSProperties; hovered?: number }) {
  return (
    <div className="si-suggest" style={style}>
      {SUGGESTIONS.map(({ label, prompt, icon: Icon }, i) => (
        <button key={label} type="button" className={`si-suggest-card${hovered === i ? " is-hover" : ""}`} onClick={() => onPick?.(prompt)}>
          <span className="si-suggest-ico"><Icon size="1.1em" strokeWidth={1.8} /></span>
          {label}
          <ArrowUpRight className="si-suggest-go" size="1em" strokeWidth={2} />
        </button>
      ))}
    </div>
  );
}
