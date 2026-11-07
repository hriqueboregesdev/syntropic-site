import { BEATS, CAMERA, COLORS, FIELD, FLOAT, TILE_ATLAS, featuredSlides, type FeaturedSlide } from "./data";

type Role = "anchor" | "featured" | "split-parent" | "split-child" | "grid";
interface Tile {
  role: Role; wx: number; wy: number; size: number; dist: number;
  src: "tiles" | "heroes"; crop: [number, number, number, number];
  popStart: number; splitTo?: { wx: number; wy: number }; splitDelay: number; parent?: Tile;
  field: { x: number; y: number }; fx: number; fy: number; px: number; py: number;
}
interface Layout { W: number; H: number; S: number; tiles: Tile[]; order: Tile[]; titleFont: string }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const prog = (b: { start: number; end: number }, t: number) => clamp((t - b.start) / (b.end - b.start));
const mulberry32 = (seed: number) => { let t = seed >>> 0; return () => { t = (t + 0x6d2b79f5) >>> 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };

const span = (n: number) => 305 * n + (n - 1) * 30;
const worldPos = (c: number, n: number) => 335 * c + 15 + span(n) / 2;
export const TOTAL_SECONDS = BEATS.finalHold.end;

export interface CollageOptions {
  canvas: HTMLCanvasElement;
  tiles: HTMLImageElement;
  heroes: HTMLImageElement;
  fonts: { sans: string; serif: string };
  /** retângulo (px CSS, relativo ao canvas) que deve ficar livre para o texto */
  getClearRect: () => { w: number; h: number };
  onCue: () => void;
  reducedMotion: boolean;
  /** só para comparações estáticas: congela o collage neste instante (s) */
  freezeAt?: number;
}

export function createCollage(o: CollageOptions) {
  const ctx = o.canvas.getContext("2d");
  let layout: Layout | null = null;
  let q = 1, raf = 0, last = 0, time = o.freezeAt ?? (o.reducedMotion ? TOTAL_SECONDS : 0), playing = !o.reducedMotion && o.freezeAt === undefined, cued = false, dead = false;

  const stage = () => o.canvas.parentElement as HTMLElement;

  function build(): Layout | null {
    const box = stage().getBoundingClientRect();
    if (!box.width || !box.height || !ctx) return null;
    const W = Math.min(1920, Math.max(720, 1.5 * box.width));
    const H = (W * box.height) / box.width;
    q = Math.min(1.5, (box.width * (window.devicePixelRatio || 1)) / W, Math.sqrt(3.2e6 / (W * H)));
    o.canvas.width = Math.round(W * q); o.canvas.height = Math.round(H * q);
    const S = Math.min(1, H / 900, W / 720);
    const rng = mulberry32(20261102);
    const A = W / 2, Z = H / 2;
    const G = Math.ceil(A / (335 * S)), I = Math.ceil(Z / (335 * S));
    const inView = (c: number, r: number) => c >= -G && c <= G - 1 && r >= -I && r <= I - 1;
    const E = Math.ceil(A / (335 * S * CAMERA.endScale)) + 1, ZZ = Math.ceil(Z / (335 * S * CAMERA.endScale)) + 1;
    const used = new Set<string>(); const key = (c: number, r: number) => `${c},${r}`;
    // ordem embaralhada dos tiles do atlas
    const pool = Array.from({ length: TILE_ATLAS.count }, (_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    let pi = 0; const nextTile = (): [number, number, number, number] => { const idx = pool[pi++ % pool.length]; const s = TILE_ATLAS.cell; return [(idx % TILE_ATLAS.cols) * s, Math.floor(idx / TILE_ATLAS.cols) * s, s, s]; };
    const heroPool = featuredSlides.map((f) => f.crop); let hi = 0;
    const blank = { x: 0, y: 0 };
    const mk = (role: Role, c: number, r: number, n: number, src: Tile["src"], crop: Tile["crop"]): Tile => ({ role, wx: worldPos(c, n), wy: worldPos(r, n), size: span(n), dist: 0, src, crop, popStart: 0, splitDelay: 0, field: blank, fx: 0, fy: 0, px: 0, py: 0 });
    const tiles: Tile[] = [];
    const heroLast = featuredSlides[featuredSlides.length - 1].crop;
    tiles.push(mk("anchor", -1, -1, 2, "heroes", heroLast));
    for (let dc = 0; dc < 2; dc++) for (let dr = 0; dr < 2; dr++) used.add(key(-1 + dc, -1 + dr));
    for (let r = -ZZ; r <= ZZ - 1; r++) for (let c = -E; c <= E - 1; c++) {
      if (used.has(key(c, r))) continue;
      const free4 = c < E - 1 && r < ZZ - 1 && [[0, 0], [1, 0], [0, 1], [1, 1]].every(([a, b]) => !used.has(key(c + a, r + b)) && !inView(c + a, r + b));
      if (free4 && rng() < 0.5) {
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) used.add(key(c + a, r + b));
        const t = mk("featured", c, r, 2, "heroes", heroPool[hi++ % heroPool.length]);
        if (rng() < 0.42 && Math.max(Math.abs(t.wx) / A, Math.abs(t.wy) / Z) < 1.7) {
          t.role = "split-parent"; t.splitTo = { wx: worldPos(c, 1), wy: worldPos(r, 1) }; t.splitDelay = 0.45 * rng();
          tiles.push(t);
          for (const [a, b] of [[1, 0], [0, 1], [1, 1]]) { const ch = mk("split-child", c + a, r + b, 1, "tiles", nextTile()); ch.parent = t; tiles.push(ch); }
        } else tiles.push(t);
      } else { used.add(key(c, r)); tiles.push(mk("grid", c, r, 1, "tiles", nextTile())); }
    }
    let maxDist = 1;
    tiles.forEach((t, i) => { t.dist = Math.hypot(t.wx, t.wy); maxDist = Math.max(maxDist, t.dist); const f = mulberry32(1000 + i); t.fx = FLOAT.freqMin + f() * FLOAT.freqRange; t.fy = FLOAT.freqMin + f() * FLOAT.freqRange; t.px = f() * Math.PI * 2; t.py = f() * Math.PI * 2; });
    tiles.forEach((t) => { if (t.role !== "anchor") t.popStart = BEATS.populate.start + (t.dist / maxDist) * 3.3 + rng() * 0.2; });
    // campo final: espaçamento efetivo = spacing × spread, com jitter e zona livre para o texto
    const pitch = FIELD.spacing * FIELD.spread / 335;
    const clear = o.getClearRect(); const k = W / box.width;
    const halfW = (clear.w * k) / 2 + FIELD.tileSize / 2 + 24, halfH = (clear.h * k) / 2 + FIELD.tileSize / 2 + 24;
    tiles.forEach((t) => {
      let x = t.wx * pitch, y = t.wy * pitch;
      if (t.role !== "anchor") { x += (rng() - 0.5) * 0.5 * FIELD.spacing * FIELD.spread; y += (rng() - 0.5) * 0.5 * FIELD.spacing * FIELD.spread; }
      if (Math.abs(x) < halfW && Math.abs(y) < halfH) { if (halfW - Math.abs(x) < halfH - Math.abs(y)) x = Math.sign(x || 1) * halfW; else y = Math.sign(y || 1) * halfH; }
      t.field = { x, y };
    });
    const order = [...tiles].sort((a, b) => b.dist - a.dist);
    return { W, H, S, tiles, order, titleFont: `400 48px ${o.fonts.serif}` };
  }

  const cameraScale = (L: Layout, t: number) => {
    const s = L.S * Math.exp(lerp(0, Math.log(CAMERA.endScale), easeIO(prog(BEATS.zoom, t))));
    return s * lerp(1, CAMERA.breathe, 1 - Math.pow(1 - prog(BEATS.breatheIn, t), 4));
  };

  function place(L: Layout, t: Tile, time: number) {
    const tt = Math.min(time, BEATS.expand.start);
    const d = cameraScale(L, tt);
    let wx = t.wx, wy = t.wy, size = t.size;
    if (t.role !== "anchor") size *= 1 - Math.pow(1 - clamp((tt - t.popStart) / 0.9), 3);
    const sp = t.role === "split-child" ? t.parent : t.role === "split-parent" ? t : undefined;
    if (sp?.splitTo) {
      const dur = BEATS.subdivide.end - BEATS.subdivide.start;
      const e = easeIO(clamp((tt - BEATS.subdivide.start - sp.splitDelay * dur) / (0.55 * dur)));
      if (t.role === "split-parent") { wx = lerp(t.wx, sp.splitTo.wx, e); wy = lerp(t.wy, sp.splitTo.wy, e); size = lerp(t.size, 305, e); }
      else { wx = lerp(sp.splitTo.wx, t.wx, e); wy = lerp(sp.splitTo.wy, t.wy, e); }
    }
    let x = wx * d, y = wy * d, s = size * d;
    if (time > BEATS.expand.start) {
      const dur = BEATS.expand.end - BEATS.expand.start;
      const delay = 0.25 * dur * Math.min(1, (t.dist * d) / 1100);
      const r = easeIO(Math.pow(clamp((time - BEATS.expand.start - delay) / (0.75 * dur)), 1.8));
      x = lerp(x, t.field.x, r); y = lerp(y, t.field.y, r); s = lerp(s, FIELD.tileSize, r);
      const amp = FLOAT.amp * (1 - Math.exp(-(time - BEATS.expand.start) / FLOAT.rampSeconds)); const ms = 1000 * time;
      x += Math.sin(ms * t.fx + t.px) * amp; y += Math.sin(ms * t.fy + t.py) * amp;
    }
    return { x: L.W / 2 + x, y: L.H / 2 + y, size: s };
  }

  function drawTile(L: Layout, t: Tile, x: number, y: number, size: number) {
    if (size < 0.5 || !ctx) return;
    const img = t.src === "tiles" ? o.tiles : o.heroes; const [sx, sy, sw, sh] = t.crop;
    ctx.fillStyle = "#dedcd1"; ctx.fillRect(x - size / 2, y - size / 2, size, size);
    ctx.drawImage(img, sx, sy, sw, sh, x - size / 2, y - size / 2, size, size);
    void L;
  }

  function rr(x: number, y: number, w: number, h: number, r: number) { if (!ctx) return; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  function wrap(text: string, maxW: number): string[] {
    if (!ctx) return [text]; const out: string[] = []; let line = "";
    for (const w of text.split(" ")) { const tryL = line ? `${line} ${w}` : w; if (ctx.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL; }
    if (line) out.push(line); return out;
  }

  function drawFeatured(L: Layout, slide: FeaturedSlide, cy: number, f: number, withCaption: boolean, capY?: number) {
    if (!ctx) return;
    const cx = L.W / 2;
    ctx.save(); ctx.translate(cx, 0); ctx.scale(f, f); ctx.translate(-cx, 0);
    const x = cx - 305;
    ctx.drawImage(o.heroes, slide.crop[0], slide.crop[1], 640, 640, x, cy - 305, 610, 610);
    if (withCaption) {
      ctx.font = L.titleFont; const lines = wrap(slide.title, 562); const h = 24 + 24 + 8 + 54 * lines.length + 14;
      const y = capY ?? cy + 305 + 16;
      rr(x, y, 610, h, 8); ctx.fillStyle = COLORS.card; ctx.fill(); ctx.strokeStyle = COLORS.cardBorder; ctx.lineWidth = 1; ctx.stroke();
      ctx.textBaseline = "alphabetic"; ctx.font = `400 20px ${o.fonts.sans}`; ctx.fillStyle = COLORS.ink2; ctx.fillText(slide.pillar, x + 24, y + 24 + 20);
      const pw = ctx.measureText(slide.pillar).width + 8; ctx.fillStyle = COLORS.ink4; ctx.fillText(slide.category, x + 24 + pw, y + 24 + 20);
      ctx.font = L.titleFont; ctx.fillStyle = COLORS.ink; lines.forEach((ln, i) => ctx.fillText(ln, x + 24, y + 24 + 20 + 8 + 42 + 54 * i));
    }
    ctx.restore();
  }

  function frame(L: Layout, time: number) {
    if (!ctx) return;
    ctx.setTransform(q, 0, 0, q, 0, 0); ctx.fillStyle = COLORS.ground; ctx.fillRect(0, 0, L.W, L.H);
    if (time < BEATS.settle.start) {
      let i = 0, acc = featuredSlides[0].hold; while (i < featuredSlides.length - 1 && time >= acc) acc += featuredSlides[++i].hold;
      const maxLines = Math.max(...featuredSlides.map((s) => { ctx.font = L.titleFont; return wrap(s.title, 562).length; }));
      const total = 626 + 54 * maxLines + 70; const top = (L.H - total) / 2;
      const f = Math.min(1, (L.H - 48) / total, (L.W - 48) / 610);
      drawFeatured(L, featuredSlides[i], top + 305, f, true);
      return;
    }
    const anchor = L.tiles[0]; const sp = easeIO(prog(BEATS.settle, time));
    L.order.forEach((t) => {
      if (t.role === "anchor") return;
      if (t.role === "split-child" && t.parent && time < BEATS.subdivide.start + t.parent.splitDelay * (BEATS.subdivide.end - BEATS.subdivide.start)) return;
      if (time < t.popStart) return;
      const p = place(L, t, time); drawTile(L, t, p.x, p.y, p.size);
    });
    if (sp < 1) {
      const maxLines = Math.max(...featuredSlides.map((s) => { ctx.font = L.titleFont; return wrap(s.title, 562).length; }));
      const total = 626 + 54 * maxLines + 70; const top = (L.H - total) / 2; const f = Math.min(1, (L.H - 48) / total, (L.W - 48) / 610);
      const size = lerp(610 * f, 640 * L.S, sp); const cy = lerp(L.H / 2 + (top + 305 - L.H / 2) * f, L.H / 2, sp);
      const slide = featuredSlides[featuredSlides.length - 1];
      if (sp < 0.6) drawFeatured(L, slide, top + 305, f * lerp(1, 640 * L.S / (610 * f), sp), true, lerp(top + 305 + 305 + 16, L.H + 40, sp));
      else { ctx.drawImage(o.heroes, slide.crop[0], slide.crop[1], 640, 640, L.W / 2 - size / 2, cy - size / 2, size, size); }
    } else { const p = place(L, anchor, time); drawTile(L, anchor, p.x, p.y, p.size); }
  }

  function tick(now: number) {
    if (dead) return;
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    if (playing) time += dt;
    if (!cued && time >= BEATS.title.start) { cued = true; o.onCue(); }
    if (layout) frame(layout, time);
  }

  const ro = new ResizeObserver(() => { layout = build(); if (layout) frame(layout, time); });
  ro.observe(stage());
  layout = build();
  if (o.reducedMotion || (o.freezeAt ?? 0) >= BEATS.title.start) { cued = true; o.onCue(); }
  raf = requestAnimationFrame(tick);

  return {
    play() { playing = true; },
    pause() { playing = false; },
    isPlaying: () => playing,
    destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); },
  };
}
