import { ArrowRight, CakeSlice, Clock, Gift, Coffee, MapPin, Menu, MessageCircle, Navigation, Phone } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bezier, clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { focusIn, focusOut, motionBlur } from "./fx";

/**
 * O site completo em tela cheia (426–526): um site de negócio local (fictício: Ateliê Aurora)
 * monta seção por seção e a câmera rola por ele: início, botão de WhatsApp, serviços e Perfil no Google.
 * É o que a Syntropic Studio entrega: site completo + WhatsApp + Google.
 */
const SANS = "'Syntropic Sans', sans-serif";
const INK = "#141413", MUTED = "#6E6C66", CLAY = "#D97757", CLAY7 = "#A5462B", OLIVE = "#788C5D", SOFT = "#E8E6DC", IVORY = "#FAF9F5";

const scrollAt = (f: number) => mix(0, -1290, progress(f, 474, 514, bezier(0.65, 0, 0.3, 1)));

function Reveal({ p, children, style, y = 40, blur = 16 }: { p: number; children: ReactNode; style?: CSSProperties; y?: number; blur?: number }) {
  return <div style={{ ...style, ...focusIn(p, { blur, y }) }}>{children}</div>;
}

export function SiteFull() {
  const f = useCurrentFrame();
  if (f < 424 || f > 528) return null;

  const scroll = scrollAt(f);
  const sBlur = motionBlur(scrollAt(f + 0.5) - scrollAt(f - 0.5), 0.1, 6);
  const out = progress(f, 512, 526, ease.inOut);
  const titleWords = "Doces feitos à mão, do pedido à sua mesa.".split(" ");

  const card = (i: number, Icon: typeof CakeSlice, title: string, text: string) => (
    <Reveal key={title} p={progress(f, 482 + i * 5, 494 + i * 5, ease.out)} style={{ display: "flex", gap: 30, alignItems: "flex-start", padding: "38px 40px", borderRadius: 34, background: "#F3F1EA", border: `2px solid ${SOFT}` }}>
      <span style={{ flex: "none", width: 96, height: 96, borderRadius: 26, display: "grid", placeItems: "center", background: "rgba(217,119,87,0.14)", color: CLAY7 }}><Icon size={50} strokeWidth={1.8} /></span>
      <span>
        <span style={{ display: "block", fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em" }}>{title}</span>
        <span style={{ display: "block", marginTop: 8, fontSize: 32, fontWeight: 500, color: MUTED, lineHeight: 1.35 }}>{text}</span>
      </span>
    </Reveal>
  );

  return (
    <AbsoluteFill style={{ fontFamily: SANS, color: INK, ...(f < 512 ? focusIn(progress(f, 424, 434, ease.out), { blur: 20, y: 0, scale: 1.03 }) : focusOut(out, { blur: 26, scale: 1.05, y: -30 })) }}>
      <AbsoluteFill style={{ background: IVORY }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${scroll.toFixed(2)}px)`, filter: sBlur > 0.1 ? `blur(${sBlur.toFixed(2)}px)` : undefined }}>
        {/* cabeçalho */}
        <Reveal p={progress(f, 428, 440, ease.out)} y={-30} style={{ height: 156, padding: "0 64px", display: "flex", alignItems: "center", gap: 22, borderBottom: `2px solid ${SOFT}` }}>
          <span style={{ width: 70, height: 70, borderRadius: 20, background: CLAY, color: IVORY, display: "grid", placeItems: "center", fontSize: 40, fontWeight: 700 }}>A</span>
          <span style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.02em" }}>Ateliê Aurora</span>
          <Menu size={52} strokeWidth={2} style={{ marginLeft: "auto" }} />
        </Reveal>

        {/* início */}
        <div style={{ padding: "84px 64px 0", background: `radial-gradient(90% 60% at 100% 0%, rgba(217,119,87,0.16), rgba(250,249,245,0) 70%)` }}>
          <Reveal p={progress(f, 432, 444, ease.out)} style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.16em", color: CLAY7 }}>CONFEITARIA EM PASSOS, MG</Reveal>
          <div style={{ marginTop: 26, fontSize: 112, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.0, fontStretch: "92%" }}>
            {titleWords.map((w, i) => (
              <span key={i} style={{ display: "inline-block", marginRight: "0.22em", ...focusIn(progress(f, 434 + i * 1.6, 446 + i * 1.6, ease.out), { blur: 18, y: 50 }) }}>{w}</span>
            ))}
          </div>
          <Reveal p={progress(f, 446, 458, ease.out)} style={{ marginTop: 34, fontSize: 40, fontWeight: 500, color: MUTED, lineHeight: 1.35 }}>
            Bolos sob encomenda, doces para festas e cestas de café da manhã.
          </Reveal>
          <div style={{ marginTop: 52, ...focusIn(progress(f, 450, 462, ease.out), { blur: 16, y: 30, scale: 0.92 }) }}>
            <div style={{ height: 124, borderRadius: 34, background: OLIVE, color: IVORY, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: 44, fontWeight: 700, boxShadow: "0 18px 40px rgba(86,103,63,0.28)" }}>
              <MessageCircle size={52} strokeWidth={2.2} />
              Pedir pelo WhatsApp
            </div>
          </div>
          <Reveal p={progress(f, 455, 466, ease.out)} style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, color: CLAY7 }}>
            Ver serviços <ArrowRight size={40} strokeWidth={2.4} />
          </Reveal>
          {/* ilustração abstrata em camadas (sem foto) */}
          <div style={{ position: "relative", marginTop: 64, height: 470, borderRadius: 44, overflow: "hidden", background: "linear-gradient(160deg, #F2D3C6 0%, #E8A68F 55%, #D97757 100%)", ...focusIn(progress(f, 456, 470, ease.out), { blur: 20, y: 60 }) }}>
            {[
              { w: 560, h: 120, b: 70, c: IVORY, d: 460 },
              { w: 440, h: 110, b: 190, c: SOFT, d: 464 },
              { w: 320, h: 100, b: 300, c: "#F7E6DE", d: 468 },
            ].map((l) => (
              <div key={l.w} style={{ position: "absolute", left: "50%", bottom: l.b, width: l.w, height: l.h, marginLeft: -l.w / 2, borderRadius: 30, background: l.c, boxShadow: "0 16px 30px rgba(165,70,43,0.25)", transform: `translateY(${(mix(-140, 0, ease.out(clamp((f - l.d) / 10)))).toFixed(2)}px)`, opacity: clamp((f - l.d) / 5) }} />
            ))}
            <div style={{ position: "absolute", left: "50%", bottom: 400, width: 26, height: 60, marginLeft: -13, borderRadius: 13, background: CLAY7, opacity: clamp((f - 472) / 4) }} />
          </div>
        </div>

        {/* serviços */}
        <div style={{ padding: "96px 64px 0", display: "flex", flexDirection: "column", gap: 26 }}>
          <Reveal p={progress(f, 478, 490, ease.out)} style={{ fontSize: 70, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 8 }}>Serviços</Reveal>
          {card(0, CakeSlice, "Bolos sob encomenda", "Escolha sabor, tamanho e data de entrega.")}
          {card(1, Gift, "Doces para festas", "Kits prontos para aniversários e eventos.")}
          {card(2, Coffee, "Cestas de café da manhã", "Montadas e entregues no horário combinado.")}
        </div>

        {/* Perfil da Empresa no Google */}
        <Reveal p={progress(f, 494, 506, ease.out)} style={{ margin: "70px 64px 0", padding: 44, borderRadius: 36, background: "#F3F1EA", border: `2px solid ${SOFT}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ width: 72, height: 72, borderRadius: "50%", background: "#6A9BCC", color: IVORY, display: "grid", placeItems: "center", fontSize: 40, fontWeight: 700 }}>G</span>
            <span>
              <span style={{ display: "block", fontSize: 42, fontWeight: 700 }}>Ateliê Aurora</span>
              <span style={{ display: "block", fontSize: 30, fontWeight: 500, color: MUTED }}>Perfil da Empresa no Google</span>
            </span>
          </div>
          <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 14, fontSize: 34, fontWeight: 500, color: MUTED }}>
            <span style={{ display: "flex", alignItems: "center", gap: 14 }}><Clock size={36} />Aberto hoje · 8h às 18h</span>
            <span style={{ display: "flex", alignItems: "center", gap: 14 }}><MapPin size={36} />Passos, MG</span>
          </div>
          <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[[Phone, "Ligar"], [Navigation, "Rotas"], [MessageCircle, "WhatsApp"]].map(([Icon, label]) => {
              const I = Icon as typeof Phone;
              return (
                <span key={label as string} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, height: 86, borderRadius: 24, background: IVORY, border: `2px solid ${SOFT}`, fontSize: 32, fontWeight: 700, color: label === "WhatsApp" ? "#56673F" : INK }}>
                  <I size={34} strokeWidth={2} />{label as string}
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* botão flutuante de WhatsApp, presente em todas as páginas */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 150,
          width: 136,
          height: 136,
          borderRadius: "50%",
          background: OLIVE,
          color: IVORY,
          display: "grid",
          placeItems: "center",
          boxShadow: "0 20px 44px rgba(86,103,63,0.4)",
          ...focusIn(progress(f, 468, 480, bezier(0.3, 1.4, 0.5, 1)), { blur: 12, y: 60, scale: 0.4 }),
        }}
      >
        <MessageCircle size={66} strokeWidth={2.1} />
      </div>
    </AbsoluteFill>
  );
}
