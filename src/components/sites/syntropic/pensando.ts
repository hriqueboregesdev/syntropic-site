/**
 * "Pensando" dos cartões "Em breve" da coleção (aba Modelos, 18/11/2026). Pedido do Henrique: algo vivo e aleatório,
 * como o Claude e o Gemini pensando. Cada cartão tem três bolinhas numa coreografia própria (luz, gangorra, onda, conta, respira) e uma frase que troca sozinha.
 * Também usado na seção "Em breve" da página de Serviço (19/11/2026), com frases próprias de cada serviço.
 * Os tempos e valores são sorteados a cada passo, então nunca se repete igual. Espelhado em scripts/previa-artefato/extra-home.js.
 */
const FRASES = [
  "Pensando no próximo ramo…", "Escolhendo as cores…", "Desenhando a abertura…", "Testando no celular…",
  "Ajustando os detalhes…", "Escrevendo os textos…", "Separando as fotos…", "Afinando a tipografia…",
];

const sorteia = (min: number, max: number) => min + Math.random() * (max - min);

export function ligaPensando(): () => void {
  const cartoes = [...document.querySelectorAll<HTMLElement>("[data-pensa]")];
  if (!cartoes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const timers: number[] = [];
  const repete = (fn: () => void, min: number, max: number) => {
    const passo = () => { fn(); timers.push(window.setTimeout(passo, sorteia(min, max))); };
    timers.push(window.setTimeout(passo, sorteia(0, max)));
  };

  cartoes.forEach((c) => {
    const frase = c.querySelector<HTMLElement>("[data-pensa-frase]");
    /* cada cartão pode trazer as próprias frases em data-frases (separadas por "|"); sem isso, valem as dos modelos */
    const lista = c.dataset.frases ? c.dataset.frases.split("|") : FRASES;
    if (frase) {
      let atual = frase.textContent ?? "";
      repete(() => {
        let nova = atual;
        while (nova === atual && lista.length > 1) nova = lista[Math.floor(Math.random() * lista.length)];
        atual = nova;
        frase.classList.add("troca");
        timers.push(window.setTimeout(() => { frase.textContent = nova; frase.classList.remove("troca"); }, 280));
      }, 2400, 4200);
    }
    /* bolinhas: a coreografia é só CSS; aqui só sorteamos um ritmo levemente diferente para cada cartão (uma vez) */
    c.style.setProperty("--vel", `${sorteia(.9, 1.15).toFixed(2)}`);
  });
  return () => timers.forEach((t) => clearTimeout(t));
}
