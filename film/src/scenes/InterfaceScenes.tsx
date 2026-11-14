import type { CSSProperties } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, ease, mix, progress, rise, typed } from "../../../src/components/intelligence/animations/motion";
import { Composer } from "../../../src/components/intelligence/Composer/Composer";
import { FILM_PROMPT, type ModelId } from "../../../src/components/intelligence/content";
import { Header } from "../../../src/components/intelligence/Header/Header";
import { HomeHero, Suggestions } from "../../../src/components/intelligence/Home/HomeHero";
import { UserMessage } from "../../../src/components/intelligence/Message/Messages";
import { Sidebar } from "../../../src/components/intelligence/Sidebar/Sidebar";
import { cameraAt, cameraStyle, type CameraKey } from "../lib/camera";
import { ClickRing, Cursor, cursorAt, type CursorKey } from "../lib/Cursor";
import { WORLD } from "../lib/world";

/**
 * CENAS 02, 03 e 04 · a mesma interface escura, contínua (quadros 090–335).
 *
 * 02 Apresentação (090–179): sidebar → cabeçalho → "Boa noite." → título → compositor → pausa.
 * 03 Interação  (180–269): foco no campo → digitação → ponteiro ao seletor → menu → Syntropic Pro.
 * 04 Envio      (270–335): ponteiro ao envio → clique → mensagem enviada → a interface sai de cena.
 */

const CAMERA: CameraKey[] = [
  { f: 90, x: 500, y: 900, s: 1.1 },
  { f: 114, x: 560, y: 830, s: 1.08 },
  { f: 136, x: WORLD.colCenter, y: 900, s: 1.0 },
  { f: 152, x: WORLD.colCenter, y: 920, s: 1.0 },
  { f: 172, x: WORLD.colCenter, y: 960, s: 1.07 },
  { f: 186, x: WORLD.colCenter, y: 965, s: 1.085, ease: ease.camera },
  { f: 228, x: WORLD.colCenter, y: 955, s: 1.12, ease: ease.camera },
  { f: 248, x: 1180, y: 740, s: 1.17 },
  { f: 262, x: 1180, y: 760, s: 1.17, ease: ease.camera },
  { f: 282, x: 1190, y: 950, s: 1.15 },
  { f: 300, x: 1215, y: 950, s: 1.18, ease: ease.camera },
  { f: 334, x: WORLD.colCenter, y: 900, s: 1.05 },
];

const CURSOR: CursorKey[] = [
  { f: 222, x: 1300, y: 1210 },
  { f: 238, x: WORLD.modelBtn.x, y: WORLD.modelBtn.y },
  { f: 243, x: WORLD.modelBtn.x, y: WORLD.modelBtn.y },
  { f: 254, x: WORLD.proItem.x, y: WORLD.proItem.y },
  { f: 266, x: WORLD.proItem.x + 40, y: WORLD.proItem.y + 30 },
  { f: 284, x: WORLD.sendBtn.x, y: WORLD.sendBtn.y },
];

/** Digitação com ritmo humano: pequenas pausas nos espaços, sempre progressiva. */
function typingProgress(f: number) {
  const start = 192, end = 228;
  const t = clamp((f - start) / (end - start));
  return t <= 0 ? 0 : 0.5 * t + 0.5 * ease.inOut(t);
}

export function InterfaceScenes() {
  const f = useCurrentFrame();
  if (f < 84 || f > 336) return null;

  // ─── Cena 02 · entradas ─────────────────────────────────
  const sidebarIn = progress(f, 90, 106, ease.out);
  const sidebarReveal = {
    head: progress(f, 92, 104, ease.out),
    nav: progress(f, 95, 108, ease.out),
    projects: progress(f, 99, 112, ease.out),
    foot: progress(f, 102, 115, ease.out),
  };
  const headerReveal = {
    title: progress(f, 105, 117, ease.out),
    status: progress(f, 109, 121, ease.out),
    actions: progress(f, 112, 124, ease.out),
  };
  const heroReveal = {
    greeting: progress(f, 120, 134, ease.out),
    title: progress(f, 135, 149, ease.out),
    description: progress(f, 141, 155, ease.out),
  };
  const composerIn = progress(f, 150, 164, ease.out);
  const cardsIn = progress(f, 157, 172, ease.out);

  // ─── Cena 03 · interação ────────────────────────────────
  const focused = f >= 182 && f < 300;
  const text = f >= 300 ? "" : typed(FILM_PROMPT, typingProgress(f));
  const typing = f >= 192 && f < 229;
  const caret = focused && (typing || Math.floor((f - 182) / 15) % 2 === 0);
  const menuProgress = f < 240 ? 0 : f < 260 ? progress(f, 240, 252, ease.out) : 1 - progress(f, 260, 270, ease.inOut);
  const model: ModelId = f >= 258 ? "pro" : "core";
  const hovered: ModelId | null = f >= 250 && f < 262 ? "pro" : null;
  const modelBtnHover = f >= 236 && f < 262;

  // ─── Cena 04 · envio e saída ────────────────────────────
  const press = f >= 287 && f < 297 ? Math.sin(((f - 287) / 10) * Math.PI) : 0;
  const sendScale = 1 - 0.1 * press;
  const sent = progress(f, 302, 316, ease.out);
  const homeOut = progress(f, 297, 305, ease.inOut);
  const exit = progress(f, 310, 334, ease.inOut);

  const cursorPos = cursorAt(f, CURSOR);
  const cursorOpacity = progress(f, 222, 230, ease.out) * (1 - progress(f, 300, 308, ease.inOut));
  const clickPress = (at: number) => (f >= at && f < at + 8 ? Math.sin(((f - at) / 8) * Math.PI) : 0);
  const cursorPressed = Math.max(clickPress(240), clickPress(257), clickPress(287));

  const cam = cameraAt(f, CAMERA);
  const worldStyle: CSSProperties = {
    ...cameraStyle({ ...cam, s: cam.s * mix(1, 0.94, exit) }),
    width: WORLD.width,
    height: WORLD.height,
  };

  return (
    <AbsoluteFill style={{ opacity: Math.min(progress(f, 86, 100, ease.inOut), 1 - exit) }}>
      <div style={worldStyle} className="si-film">
        <div
          className="si-app si-theme-dark"
          style={{ width: WORLD.width, height: WORLD.height, fontSize: WORLD.fs, background: "transparent", ["--si-menu-w" as string]: "21.5em" } as CSSProperties}
        >
          <Sidebar
            activeNav="new"
            reveal={sidebarReveal}
            style={{ opacity: sidebarIn, transform: `translateX(${((1 - sidebarIn) * -24).toFixed(2)}px)` }}
          />
          <main className="si-main">
            <Header modelName={model === "pro" ? "Syntropic Pro" : "Syntropic Core"} theme="dark" reveal={headerReveal} />

            {/* página inicial, posicionada para a área segura do 9:16 */}
            <div style={{ position: "absolute", left: WORLD.colLeft, width: WORLD.colWidth, top: WORLD.heroTop, opacity: 1 - homeOut, transform: `translateY(${(-homeOut * 40).toFixed(2)}px)` }}>
              <HomeHero reveal={heroReveal} showSuggestions={false} />
            </div>

            <div style={{ position: "absolute", left: WORLD.colLeft, width: WORLD.colWidth, top: WORLD.composerTop, zIndex: 5, ...rise(composerIn, 0.8) }}>
              <Composer
                value={text}
                model={model}
                menuProgress={menuProgress}
                hoveredModel={hovered}
                modelBtnHover={modelBtnHover}
                focused={focused}
                caret={caret}
                sendPressed={press > 0.05}
                sendScale={sendScale}
                contextPercent={f >= 300 ? 6 : 4}
              />
            </div>

            <div style={{ position: "absolute", left: WORLD.colLeft, width: WORLD.colWidth, top: WORLD.suggestTop, opacity: (cardsIn) * (1 - homeOut) }}>
              <Suggestions style={rise(cardsIn, 0.8)} />
            </div>

            {/* mensagem enviada */}
            {f >= 300 && (
              <div style={{ position: "absolute", left: WORLD.colLeft, width: WORLD.colWidth, top: WORLD.composerTop - 260, display: "flex", justifyContent: "flex-end", ...rise(sent, 1.2) }}>
                <UserMessage style={{ maxWidth: "88%" }}>{FILM_PROMPT}</UserMessage>
              </div>
            )}
          </main>
        </div>

        <ClickRing x={WORLD.sendBtn.x} y={WORLD.sendBtn.y} p={(f - 289) / 14} />
        <ClickRing x={WORLD.modelBtn.x} y={WORLD.modelBtn.y} p={(f - 240) / 14} />
        <ClickRing x={WORLD.proItem.x} y={WORLD.proItem.y} p={(f - 257) / 14} />
        {cursorOpacity > 0 && <Cursor x={cursorPos.x} y={cursorPos.y} opacity={cursorOpacity} pressed={cursorPressed} />}
      </div>
    </AbsoluteFill>
  );
}
