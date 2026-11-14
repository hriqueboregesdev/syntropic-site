import type { CSSProperties } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, ease, mix, progress, typed } from "../../../src/components/intelligence/animations/motion";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { Composer } from "../../../src/components/intelligence/Composer/Composer";
import { FILM_PROMPT, type ModelId } from "../../../src/components/intelligence/content";
import { cameraAt, cameraStyle, type CameraKey } from "../lib/camera";
import { focusIn, motionBlur } from "./fx";

/**
 * Interface (088–322), como na referência: saudação e compositor surgem pelo foco,
 * a câmera mergulha no texto digitado, viaja até o seletor de modelos, abre o menu,
 * escolhe o Syntropic Pro, mergulha na barra inferior e termina no botão de envio.
 */
const FS = 30;
const COMPOSER = { left: 70, top: 960, width: 940 };
export const TARGETS = {
  modelBtn: { x: 535, y: 1142 },
  send: { x: 945, y: 1142 },
};

const CAMERA: CameraKey[] = [
  { f: 88, x: 540, y: 1000, s: 1.0 },
  { f: 132, x: 540, y: 1010, s: 1.07, ease: ease.camera },
  { f: 152, x: 540, y: 1030, s: 1.12, ease: ease.camera },
  { f: 168, x: 330, y: 1030, s: 1.9 },
  { f: 186, x: 540, y: 1040, s: 2.0, ease: ease.camera },
  { f: 200, x: 560, y: 1120, s: 2.15 },
  { f: 216, x: 720, y: 840, s: 1.42 },
  { f: 240, x: 720, y: 850, s: 1.46, ease: ease.camera },
  { f: 254, x: 620, y: 1135, s: 2.7 },
  { f: 272, x: 860, y: 1138, s: 2.95, ease: ease.camera },
  { f: 288, x: 935, y: 1140, s: 3.15 },
  { f: 322, x: 945, y: 1120, s: 3.7, ease: ease.camera },
];

export function InterfaceV2() {
  const f = useCurrentFrame();
  if (f < 86 || f > 322) return null;

  // câmera e desfoque de movimento proporcional à velocidade dela
  const cam = cameraAt(f, CAMERA);
  const a = cameraAt(f - 0.5, CAMERA), b = cameraAt(f + 0.5, CAMERA);
  const screenV = Math.hypot((b.x * b.s - a.x * a.s), (b.y * b.s - a.y * a.s)) + Math.abs(b.s - a.s) * 600;
  const camBlur = motionBlur(screenV, 0.045, 7);
  const wipeBlur = progress(f, 292, 320, ease.in) * 18;
  const totalBlur = camBlur + wipeBlur;

  // entradas
  const greet = progress(f, 96, 114, ease.out);
  const name = progress(f, 106, 124, ease.out);
  const composerIn = progress(f, 100, 122, ease.out);

  // digitação
  const typing = progress(f, 134, 182, ease.linear);
  const text = typed(FILM_PROMPT, typing);
  const isTyping = f >= 134 && f < 183;
  const caret = f >= 126 && f < 290 && (isTyping || Math.floor((f - 126) / 14) % 2 === 0);
  const glow = mix(0.25, 1, progress(f, 130, 200, ease.inOut));

  // seletor
  const btnHover = f >= 192 && f < 246;
  const menu = f < 204 ? 0 : f < 236 ? progress(f, 204, 216, ease.out) : 1 - progress(f, 236, 246, ease.inOut);
  const hovered: ModelId | null = f >= 216 && f < 222 ? "core" : f >= 222 && f < 240 ? "pro" : null;
  const model: ModelId = f >= 232 ? "pro" : "core";

  // envio: contorno → preenchido → clique
  const fill = progress(f, 278, 286, ease.inOut);
  const press = f >= 282 && f < 292 ? Math.sin(((f - 282) / 10) * Math.PI) : 0;
  const sendStyle: CSSProperties = {
    background: `rgba(217,119,87,${fill.toFixed(3)})`,
    boxShadow: `inset 0 0 0 ${mix(2.5, 0, fill).toFixed(2)}px rgba(250,249,245,0.75)`,
    color: "#FAF9F5",
  };

  const world: CSSProperties = {
    ...cameraStyle(cam),
    width: 1080,
    height: 1920,
    filter: totalBlur > 0.15 ? `blur(${(totalBlur / Math.max(1, cam.s * 0.6)).toFixed(2)}px)` : undefined,
  };

  return (
    <AbsoluteFill style={{ opacity: progress(f, 86, 96, ease.inOut) }}>
      <div style={world} className="si-film">
        {/* luz Clay sob o compositor, cresce durante a digitação */}
        <div
          style={{
            position: "absolute",
            left: COMPOSER.left - 160,
            width: COMPOSER.width + 320,
            top: COMPOSER.top - 40,
            height: 520,
            opacity: glow * composerIn,
            background: "radial-gradient(50% 50% at 50% 55%, rgba(217,119,87,0.75) 0%, rgba(165,70,43,0.32) 45%, rgba(20,20,19,0) 75%)",
          }}
        />
        <div className="si-app si-theme-dark" style={{ position: "absolute", inset: 0, fontSize: FS, background: "transparent", ["--si-menu-w" as string]: "21.5em" } as CSSProperties}>
          {/* saudação */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", alignItems: "center", gap: "0.45em", fontSize: "2.05em", fontWeight: 600, letterSpacing: "-0.02em", color: "#FAF9F5" }}>
            <span style={{ ...focusIn(greet, { blur: 20, y: -40 }), display: "flex", alignItems: "center", gap: "0.42em" }}>
              <Selo color="clay" size="0.9em" />
              Boa noite,
            </span>
            <span style={focusIn(name, { blur: 26, x: 70, y: -60, scale: 0.9 })}>Henrique</span>
          </div>

          {/* compositor */}
          <div style={{ position: "absolute", left: COMPOSER.left, width: COMPOSER.width, top: COMPOSER.top, ...focusIn(composerIn, { blur: 22, y: 90, scale: 0.96 }) }}>
            <Composer
              value={text}
              model={model}
              menuProgress={menu}
              hoveredModel={hovered}
              modelBtnHover={btnHover}
              focused={f >= 126 && f < 300}
              caret={caret}
              sendPressed={press > 0.05}
              sendScale={1 - 0.12 * press}
              sendStyle={sendStyle}
              contextPercent={4 + Math.round(clamp(typing) * 3)}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
