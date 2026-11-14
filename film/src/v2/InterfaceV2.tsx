import type { CSSProperties } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { SITE_PROMPT, type ModelId } from "../../../src/components/intelligence/content";
import { cameraSmooth, cameraStyle, type CameraKey } from "../lib/camera";
import { drift, focusIn, motionBlur } from "./fx";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { chipBox, MENU, menuRowY, RC, RefComposer, RefModelMenu } from "./RefComposer";
import { textWidth } from "./measure";
import { Pointer, pointerAt, pressAt } from "./Pointer";

/** Posição do cursor de texto (mundo), com quebra de linha igual à do compositor. */
function caretPos(text: string) {
  const maxW = RC.width - RC.pad * 2;
  const words = text.split(" ");
  let line = "", row = 0;
  for (let i = 0; i < words.length; i++) {
    const tryLine = line ? `${line} ${words[i]}` : words[i];
    if (textWidth(tryLine, RC.textSize, 500, -0.01) > maxW && line) {
      row++;
      line = words[i];
    } else line = tryLine;
  }
  return { x: RC.left + RC.pad + textWidth(line, RC.textSize, 500, -0.01), y: RC.top + 38 + RC.textSize * 1.35 * (row + 0.5) };
}

/**
 * Interface (088–322) em tela cheia, como na referência:
 * saudação e compositor entram pelo foco e ocupam a largura do quadro; a digitação acende o Clay;
 * a câmera mergulha no texto, segue até "Syntropic Core · Médio", o menu abre para baixo,
 * o destaque desliza até o Syntropic Pro; mergulho na barra inferior até o envio, que surge
 * em contorno e se preenche de Clay no clique.
 */
const T0 = 134, T1 = 188; // digitação
const PER = (T1 - T0) / Array.from(SITE_PROMPT).length;

export function InterfaceV2() {
  const f = useCurrentFrame();
  if (f < 80 || f > 326) return null;

  const model: ModelId = f >= 241 ? "pro" : "core";
  const chip = chipBox(model);
  const chipCore = chipBox("core");

  const CAMERA: (CameraKey & { hold?: boolean })[] = [
    { f: 88, x: 540, y: 1000, s: 1.0, hold: true },
    { f: 150, x: 540, y: 1000, s: 1.07, ease: ease.camera },
    { f: 206, x: chipCore.cx + 40, y: RC.rowY - 10, s: 2.15 },
    { f: 224, x: chipCore.left + MENU.width / 2 - 10, y: 1360, s: 1.32 },
    { f: 246, x: chipCore.left + MENU.width / 2, y: 1370, s: 1.35, ease: ease.camera },
    { f: 260, x: 700, y: RC.rowY, s: 2.6 },
    { f: 278, x: 880, y: RC.rowY, s: 2.85, ease: ease.camera },
    { f: 290, x: RC.send.cx - 10, y: RC.rowY, s: 3.15 },
    { f: 322, x: RC.send.cx, y: RC.rowY - 6, s: 3.8, ease: ease.camera },
  ];

  // durante a digitação a câmera acompanha a escrita, letra a letra
  const follow = (t: number) => {
    let sx = 0, sy = 0;
    for (let k = 0; k < 8; k++) {
      const n = t - k < T0 ? 0 : Math.min(Array.from(SITE_PROMPT).length, Math.floor((t - k - T0) / PER) + 1);
      const c = caretPos(Array.from(SITE_PROMPT).slice(0, n).join(""));
      sx += c.x; sy += c.y;
    }
    return { x: Math.min(Math.max(sx / 8 - 60, 330), 760), y: sy / 8 + 30, s: 1.75 };
  };
  const camAt = (t: number) => {
    const k = cameraSmooth(t, CAMERA);
    const w = progress(t, T0 - 6, T0 + 14, ease.inOut) * (1 - progress(t, T1 + 2, T1 + 16, ease.inOut));
    if (w <= 0) return k;
    const fo = follow(t);
    return { f: t, x: mix(k.x, fo.x, w), y: mix(k.y, fo.y, w), s: mix(k.s, fo.s, w) };
  };
  const cam = camAt(f);
  const a = camAt(f - 0.5), b = camAt(f + 0.5);
  const screenV = Math.hypot(b.x * b.s - a.x * a.s, b.y * b.s - a.y * a.s) + Math.abs(b.s - a.s) * 600;
  const camBlur = motionBlur(screenV, 0.012, 2) + progress(f, 294, 320, ease.in) * 16;

  // entradas
  const greet = progress(f, 90, 114, ease.out);
  const name = progress(f, 106, 126, ease.out);
  const box = progress(f, 94, 122, ease.out);

  // digitação: cada letra nasce em Clay e esfria para Ivory
  const total = Array.from(SITE_PROMPT).length;
  const count = f < T0 ? 0 : Math.min(total, Math.floor((f - T0) / PER) + 1);
  const text = Array.from(SITE_PROMPT).slice(0, count).join("");
  const caret = f >= 124 && f < 292 && (f < T1 + 2 || Math.floor((f - 124) / 14) % 2 === 0);
  const glow = mix(0.35, 1, progress(f, T0, 200, ease.inOut)) * (1 + drift(f, 50, 0.08));

  // modelo
  const chipActive = f < 200 ? 0 : f < 252 ? progress(f, 200, 207, ease.out) : 1 - progress(f, 252, 262, ease.inOut);
  const menu = f < 207 ? 0 : f < 246 ? progress(f, 207, 221, ease.out) : 1 - progress(f, 246, 256, ease.inOut);
  const highlight = progress(f, 229, 237, ease.inOut); // Core → Pro, acompanhando o ponteiro

  // envio
  const sendIn = progress(f, T1 - 4, T1 + 10, ease.out);
  const sendFill = progress(f, 278, 284, ease.inOut);
  const press = f >= 284 && f < 294 ? Math.sin(((f - 284) / 10) * Math.PI) : 0;

  const world: CSSProperties = {
    ...cameraStyle(cam),
    width: 1080,
    height: 1920,
    filter: camBlur > 0.15 ? `blur(${(camBlur / Math.max(1, cam.s * 0.6)).toFixed(2)}px)` : undefined,
  };

  return (
    <AbsoluteFill style={{ opacity: progress(f, 82, 102, ease.inOut) }}>
      <div style={world}>
        {/* luz Clay que cresce sob o compositor */}
        <div
          style={{
            position: "absolute",
            left: -120,
            right: -120,
            top: RC.top + 40,
            height: 760,
            opacity: clamp(glow) * box,
            background: "radial-gradient(45% 40% at 30% 30%, rgba(217,119,87,0.7) 0%, rgba(165,70,43,0.28) 45%, rgba(20,20,19,0) 75%)",
          }}
        />
        {/* saudação */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, fontFamily: "'Syntropic Sans', sans-serif", fontSize: 84, fontWeight: 600, letterSpacing: "-0.03em", color: "#FAF9F5", whiteSpace: "nowrap" }}>
          <span style={{ ...focusIn(greet, { blur: 22, y: -50 }), display: "flex", alignItems: "center", gap: 24 }}>
            <Selo color="clay" size={78} />
            Boa noite,
          </span>
          <span style={focusIn(name, { blur: 28, x: 90, y: -70, scale: 0.88 })}>Henrique</span>
        </div>

        <div style={{ position: "absolute", inset: 0, ...focusIn(box, { blur: 24, y: 120, scale: 0.95 }), translate: `0 ${drift(f, 75, 6).toFixed(2)}px` }}>
          <RefComposer
            text={text}
            charBirth={(i) => T0 + i * PER}
            f={f}
            caret={caret}
            model={model}
            chipActive={chipActive}
            sendIn={sendIn}
            sendFill={sendFill}
            sendScale={1 - 0.12 * press}
            glow={clamp(glow)}
          />
        </div>
        <RefModelMenu left={chip.left - 10} progress={menu} highlight={highlight} selected={model} />
      </div>
      {(() => {
        // ponteiro: clica no seletor, escolhe o Syntropic Pro e envia
        const rowX = chipCore.left - 10 + 230;
        const end = caretPos(SITE_PROMPT);
        const P = [
          { f: 186, x: end.x + 70, y: end.y + 120 },
          { f: 204, x: chipCore.cx - 30, y: RC.rowY + 6 },
          { f: 214, x: chipCore.cx - 20, y: RC.rowY + 10 },
          { f: 226, x: rowX, y: menuRowY(0) + 8 },
          { f: 236, x: rowX + 10, y: menuRowY(1) + 4 },
          { f: 246, x: rowX + 14, y: menuRowY(1) + 10 },
          { f: 262, x: 720, y: RC.rowY + 26 },
          { f: 280, x: RC.send.cx - 4, y: RC.rowY + 4 },
          { f: 300, x: RC.send.cx + 10, y: RC.rowY + 30 },
        ];
        const toScreen = (wx: number, wy: number) => ({ x: 540 + (wx - cam.x) * cam.s, y: 960 + (wy - cam.y) * cam.s });
        const pw = pointerAt(f, P);
        const ps = toScreen(pw.x, pw.y);
        const clickF = [207, 240, 285];
        const clicks = clickF.map((c) => ({ f: c, ...toScreen(pointerAt(c, P).x, pointerAt(c, P).y) }));
        const op = progress(f, 186, 196, ease.out) * (1 - progress(f, 292, 302, ease.inOut));
        return <Pointer x={ps.x} y={ps.y} opacity={op} press={pressAt(f, clickF)} clicks={clicks} f={f} size={74} />;
      })()}
    </AbsoluteFill>
  );
}
