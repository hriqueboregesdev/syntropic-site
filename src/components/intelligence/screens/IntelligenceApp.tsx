"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import "../themes/intelligence.css";
import { BUILD_STEPS, DISCLOSURE, FILM_PROMPT, PROCESSING, type ModelId, type NavId, modelById } from "../content";
import { Composer } from "../Composer/Composer";
import { DashboardPreview } from "../Dashboard/DashboardPreview";
import { Header } from "../Header/Header";
import { HomeHero } from "../Home/HomeHero";
import { ProcessingView } from "../Processing/ProcessingView";
import { Sidebar } from "../Sidebar/Sidebar";
import type { ThemeName } from "../themes/tokens";
import { ConversationScreen } from "./ConversationScreen";

type Phase = "home" | "processing" | "conversation";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const NARROW = "(max-width: 860px)";
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Syntropic Intelligence · interface interativa (tema escuro e claro). */
export function IntelligenceApp() {
  const [theme, setTheme] = useState<ThemeName>("dark");
  // Em telas estreitas a barra lateral começa recolhida e abre por cima do conteúdo.
  const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false);
  const [collapsedWide, setCollapsedWide] = useState(false);
  const [openNarrow, setOpenNarrow] = useState(false);
  const collapsed = narrow ? !openNarrow : collapsedWide;
  const toggleSidebar = () => (narrow ? setOpenNarrow((o) => !o) : setCollapsedWide((c) => !c));
  const [nav, setNav] = useState<NavId>("new");
  const [model, setModel] = useState<ModelId>("pro");
  const [menuOpen, setMenuOpen] = useState(false);
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const [phase, setPhase] = useState<Phase>("home");
  const [prompt, setPrompt] = useState("");
  const [procLine, setProcLine] = useState(0);
  const [stepsDone, setStepsDone] = useState<number | undefined>(undefined);
  const [preview, setPreview] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const runId = useRef(0);

  // Fecha o menu de modelos com Esc ou clique fora.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".si-model-wrap")) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [menuOpen]);

  const run = useCallback(async (message: string) => {
    const id = ++runId.current;
    const alive = () => runId.current === id;
    setPrompt(message);
    setText("");
    setMenuOpen(false);
    setStepsDone(undefined);
    setProcLine(0);
    setPhase("processing");
    await wait(1400);
    if (!alive()) return;
    setProcLine(1);
    await wait(1400);
    if (!alive()) return;
    setPhase("conversation");
    await wait(900);
    for (let i = 0; i <= BUILD_STEPS.length; i++) {
      if (!alive()) return;
      setStepsDone(i);
      await wait(i === BUILD_STEPS.length ? 0 : 850);
    }
  }, []);

  const send = () => {
    const msg = text.trim();
    if (msg) void run(msg);
  };

  const newChat = () => {
    runId.current++;
    setPhase("home");
    setPrompt("");
    setStepsDone(undefined);
    setText("");
    setNav("new");
    setPresenting(false);
  };

  // "Apresentar": demonstração automática, como no filme.
  const present = async () => {
    newChat();
    const id = runId.current;
    setPresenting(true);
    setFocused(true);
    await wait(500);
    const chars = Array.from(FILM_PROMPT);
    for (let i = 1; i <= chars.length; i++) {
      if (runId.current !== id) return;
      setText(chars.slice(0, i).join(""));
      await wait(28);
    }
    await wait(450);
    if (runId.current !== id) return;
    setMenuOpen(true);
    await wait(900);
    if (runId.current !== id) return;
    setModel("pro");
    setMenuOpen(false);
    await wait(500);
    if (runId.current !== id) return;
    setFocused(false);
    setPresenting(false);
    void run(FILM_PROMPT);
  };

  const info = modelById(model);

  return (
    <div className={`si-app si-web si-theme-${theme}`} style={{ height: "100dvh" }} data-presenting={presenting || undefined}>
      <Sidebar
        collapsed={collapsed}
        activeNav={nav}
        onToggle={toggleSidebar}
        onNav={(id) => (id === "new" ? newChat() : setNav(id))}
        activeProject={phase === "conversation" ? "plataforma" : undefined}
      />
      <main className="si-main">
        <Header
          area={phase === "home" ? "Nova conversa" : "Plataforma de gestão de projetos"}
          modelName={info.name}
          theme={theme}
          sidebarCollapsed={collapsed}
          onToggleSidebar={toggleSidebar}
          onTheme={setTheme}
          onPresent={present}
        />
        <div className="si-content">
          <div className="si-column" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {phase === "home" ? (
              <HomeHero onPick={(p) => { setText(p); inputRef.current?.focus(); }} />
            ) : (
              <ConversationScreen prompt={prompt} stepsDone={phase === "conversation" ? stepsDone : undefined} onOpenPreview={() => setPreview(true)} />
            )}
          </div>
        </div>
        <div className="si-composer-zone">
          <div className="si-column">
            <Composer
              value={text}
              onChange={setText}
              onSend={send}
              model={model}
              menuOpen={menuOpen}
              onToggleMenu={() => setMenuOpen((o) => !o)}
              onSelectModel={(m) => { setModel(m); setMenuOpen(false); }}
              focused={focused}
              onFocusChange={setFocused}
              inputRef={inputRef}
              contextPercent={phase === "home" ? 4 : 18}
              note={DISCLOSURE}
            />
          </div>
        </div>

        {phase === "processing" && (
          <ProcessingView live subtitle={PROCESSING.phases[procLine]} />
        )}
      </main>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Prévia da plataforma"
          onClick={() => setPreview(false)}
          style={{ position: "absolute", inset: 0, zIndex: 60, display: "grid", placeItems: "center", padding: "2em", background: "rgba(20,20,19,0.62)" }}
        >
          <div style={{ position: "relative", width: "min(62em, 100%)" }} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="si-icon-btn" onClick={() => setPreview(false)} aria-label="Fechar prévia" style={{ position: "absolute", top: "-2.8em", right: 0, color: "#FAF9F5" }}>
              <X size="1.2em" />
            </button>
            <DashboardPreview />
          </div>
        </div>
      )}
    </div>
  );
}
