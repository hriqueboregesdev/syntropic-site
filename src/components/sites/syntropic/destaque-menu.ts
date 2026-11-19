/**
 * Destaque que acompanha o mouse nos menus (teste 18/11/2026): um único fundo arredondado desliza de uma opção para a
 * outra, como o seletor de abas dos apps. Funciona por delegação no documento, então serve para os painéis do topo e
 * para o menu em tela cheia, que nascem e somem com o React. O mesmo código vai na prévia em artefato (extra-home.js).
 */
const LINKS = ".v6-painel-link, .v6-menu-link";

function posiciona(link: HTMLElement) {
  const caixa = link.closest<HTMLElement>("[data-destaque]");
  const fundo = caixa?.querySelector<HTMLElement>(":scope > .v6-destaque");
  if (!caixa || !fundo) return;
  const rc = caixa.getBoundingClientRect(), rl = link.getBoundingClientRect();
  const primeiro = !fundo.classList.contains("on");
  if (primeiro) fundo.style.transition = "none";
  fundo.style.width = `${rl.width}px`;
  fundo.style.height = `${rl.height}px`;
  fundo.style.transform = `translate(${rl.left - rc.left}px, ${rl.top - rc.top}px)`;
  if (primeiro) { void fundo.offsetWidth; fundo.style.transition = ""; }
  fundo.classList.add("on");
}

export function ligaDestaqueMenu() {
  /* mede de novo enquanto o mouse se mexe: os cartões ainda podem estar entrando com a animação do menu */
  let raf = 0;
  const sobre = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const link = (e.target as Element | null)?.closest?.<HTMLElement>(LINKS);
    if (!link || raf) return;
    raf = requestAnimationFrame(() => { raf = 0; posiciona(link); });
  };
  const sai = (e: PointerEvent) => {
    const caixa = (e.target as Element | null)?.closest?.<HTMLElement>("[data-destaque]");
    if (!caixa || (e.relatedTarget instanceof Node && caixa.contains(e.relatedTarget))) return;
    caixa.querySelector(":scope > .v6-destaque")?.classList.remove("on");
  };
  const foco = (e: FocusEvent) => {
    const link = (e.target as Element | null)?.closest?.<HTMLElement>(LINKS);
    if (link) posiciona(link);
  };
  document.addEventListener("pointerover", sobre);
  document.addEventListener("pointermove", sobre);
  document.addEventListener("pointerout", sai);
  document.addEventListener("focusin", foco);
  return () => { cancelAnimationFrame(raf); document.removeEventListener("pointermove", sobre); document.removeEventListener("pointerover", sobre); document.removeEventListener("pointerout", sai); document.removeEventListener("focusin", foco); };
}
