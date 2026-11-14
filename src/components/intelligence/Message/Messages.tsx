import { Check, FileCode, FileText } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Selo } from "../brand/selo";

export function UserMessage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div className="si-msg-user" style={style}>{children}</div>;
}

export function AssistantMessage({ children, meta, style }: { children: ReactNode; meta?: string; style?: CSSProperties }) {
  return (
    <div className="si-msg-ai" style={style}>
      <Selo color="clay" size="1.75em" style={{ marginTop: "0.1em" }} />
      <div className="si-msg-ai-body">
        {meta ? <div className="si-msg-meta">{meta}</div> : null}
        {children}
      </div>
    </div>
  );
}

export function ThinkingIndicator({ label = "Pensando…" }: { label?: string }) {
  return (
    <span className="si-thinking">
      <span className="si-thinking-dots" aria-hidden><i /><i /><i /></span>
      {label}
    </span>
  );
}

export function FileCard({ name, meta, kind = "code" }: { name: string; meta: string; kind?: "code" | "doc" }) {
  const Icon = kind === "code" ? FileCode : FileText;
  return (
    <div className="si-filecard">
      <span className="si-filecard-ico"><Icon size="1.1em" strokeWidth={1.8} /></span>
      <span style={{ minWidth: 0 }}>
        <span className="si-filecard-name">{name}</span>
        <span className="si-filecard-meta">{meta}</span>
      </span>
    </div>
  );
}

/** Bloco de código com realce simples nas cores da marca. Tokens: [tipo, texto]. */
export type CodeToken = ["k" | "s" | "f" | "c" | "t" | "p", string];

export function CodeBlock({ filename, language, lines }: { filename: string; language: string; lines: CodeToken[][] }) {
  return (
    <div className="si-code">
      <div className="si-code-head"><FileCode size="1.1em" strokeWidth={1.8} /><span>{filename}</span><span>{language}</span></div>
      <pre>
        {lines.map((line, i) => (
          <div key={i}>
            {line.length === 0 ? " " : line.map(([k, text], j) => <span key={j} className={k === "p" ? undefined : `si-tk-${k}`}>{text}</span>)}
          </div>
        ))}
      </pre>
    </div>
  );
}

export function CompletionNotice({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="si-done" role="status">
      <span className="si-done-ico"><Check size="1.1em" strokeWidth={3.2} /></span>
      <span><b>{title}</b><span>{subtitle}</span></span>
    </div>
  );
}
