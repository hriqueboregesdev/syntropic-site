/**
 * Campo da sintropia (página Sobre, teste 19/11/2026): pontos soltos que se organizam numa grade conforme a pessoa rola a
 * página, de "Ruído" para "Sentido".
 * - Soltos, os pontos não ficam parados: flutuam devagar, cada um no seu ritmo (a desordem é viva).
 * - Ao rolar, cada ponto entra no lugar fazendo uma curva própria, com o seu atraso; o progresso é suavizado, para o
 *   movimento continuar macio mesmo quando a rolagem dá saltos.
 * - Já em ordem, a flutuação some, as linhas da grade se desenham (CSS, por --p) e uma onda de brilho atravessa a grade.
 * Só roda enquanto o painel está na tela. Com movimento reduzido, o campo já aparece em ordem e parado.
 * Sem JavaScript, o CSS deixa os pontos na grade.
 */
type Ponto = { el: HTMLElement; x0: number; y0: number; x1: number; y1: number; d: number; s0: number; sw: number; f1: number; f2: number; ph: number };

const suave = (t: number) => t * t * (3 - 2 * t);
const limita = (v: number) => Math.min(1, Math.max(0, v));

export function ligaSintropia(): () => void {
  const campos = [...document.querySelectorAll<HTMLElement>("[data-sintropia]")];
  if (!campos.length) return () => {};
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limpezas: (() => void)[] = [];

  campos.forEach((campo) => {
    const area = campo.querySelector<HTMLElement>(".sb-campo-area");
    if (!area) return;
    const pontos: Ponto[] = [...area.querySelectorAll<HTMLElement>(".sb-ponto")].map((el) => {
      const n = (k: string) => Number(el.dataset[k] ?? 0);
      return { el, x0: n("x0"), y0: n("y0"), x1: n("x1"), y1: n("y1"), d: n("d"), s0: n("s0"), sw: n("sw"), f1: n("f1"), f2: n("f2"), ph: n("ph") };
    });
    let alvo = reduz ? 1 : 0, atual = alvo, lado = area.clientWidth, raf = 0, visivel = false;

    const progresso = () => {
      const r = campo.getBoundingClientRect(), vh = window.innerHeight;
      const inicio = vh * 0.92, fim = vh * 0.6 - r.height / 2; // do topo entrando por baixo até o painel quase no meio da tela
      return limita((inicio - r.top) / (inicio - fim));
    };

    const desenha = (tempo: number) => {
      raf = 0;
      if (!reduz) { alvo = progresso(); atual += (alvo - atual) * 0.08; if (Math.abs(alvo - atual) < 0.0005) atual = alvo; }
      const tz = tempo / 1000, px = lado / 100;
      campo.style.setProperty("--p", atual.toFixed(4));
      campo.classList.toggle("em-ordem", atual > 0.97);
      for (const p of pontos) {
        const e = suave(limita((atual - p.d) / 0.7));
        const dx = p.x1 - p.x0, dy = p.y1 - p.y0, curva = Math.sin(Math.PI * e) * p.sw; // desvio para o lado: o caminho é uma curva
        const flut = reduz ? 0 : 6 * (1 - e);                                           // a flutuação some quando o ponto chega
        const x = (p.x0 + dx * e - dy * curva) * px + Math.sin(tz * p.f1 + p.ph) * flut;
        const y = (p.y0 + dy * e + dx * curva) * px + Math.cos(tz * p.f2 + p.ph * 1.7) * flut;
        p.el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(-50%, -50%)`;
        p.el.style.width = `${(p.s0 + (10 - p.s0) * e).toFixed(2)}px`;
      }
      if (visivel && !reduz) raf = requestAnimationFrame(desenha);
    };

    const io = new IntersectionObserver(([en]) => {
      visivel = en.isIntersecting;
      if (visivel && !raf) raf = requestAnimationFrame(desenha);
    });
    io.observe(campo);
    const aoRedimensionar = () => { lado = area.clientWidth; if (!raf) raf = requestAnimationFrame(desenha); };
    window.addEventListener("resize", aoRedimensionar);
    campo.classList.add("com-js");
    desenha(performance.now());
    limpezas.push(() => { io.disconnect(); window.removeEventListener("resize", aoRedimensionar); if (raf) cancelAnimationFrame(raf); });
  });

  return () => limpezas.forEach((f) => f());
}
