/**
 * Painel "monte a sua mensagem" da aba Contato (teste 19/11/2026). A pessoa escolhe o que precisa e o ramo; o balão mostra
 * a mensagem pronta e o botão abre a conversa com esse texto. Não é formulário: nada é enviado ao site nem guardado.
 * Ao trocar uma opção, o balão mostra "digitando" (três pontos) por um instante e então o texto novo.
 * Código puro de DOM, para o site e a prévia usarem o mesmo arquivo.
 */
const PRECISA: Record<string, string> = {
  "site-novo": "quero um site novo",
  "melhorar": "quero melhorar o site que já tenho",
  "google": "quero aparecer melhor no Google",
  "whatsapp": "quero organizar o WhatsApp Business da empresa",
  "outra": "quero conversar sobre um projeto",
};
const RAMO: Record<string, string> = {
  "alimentacao": "de alimentação",
  "saude": "da área da saúde",
  "beleza": "de beleza",
  "servicos": "de serviços",
  "comercio": "de comércio",
  "outro": "",
};
const PADRAO = "Olá! Vim pelo site da Syntropic Studio e quero conversar sobre a minha empresa.";

export function textoDaMensagem(precisa?: string, ramo?: string): string {
  if (!precisa && !ramo) return PADRAO;
  const empresa = ramo && RAMO[ramo] ? `Tenho uma empresa ${RAMO[ramo]}` : "Tenho uma empresa";
  return `Olá! ${empresa} e ${PRECISA[precisa ?? "outra"] ?? PRECISA.outra}.`;
}

export function ligaMensagem(): () => void {
  const raiz = document.querySelector<HTMLElement>("[data-mensagem]");
  if (!raiz) return () => {};
  const balao = raiz.querySelector<HTMLElement>("[data-mensagem-balao]");
  const texto = raiz.querySelector<HTMLElement>("[data-mensagem-texto]");
  const link = raiz.querySelector<HTMLAnchorElement>("[data-mensagem-link]");
  const base = link?.dataset.base ?? "";
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let espera = 0;

  const escolhido = (nome: string) => raiz.querySelector<HTMLInputElement>(`input[name="${nome}"]:checked`)?.value;
  const atualiza = (animar: boolean) => {
    const t = textoDaMensagem(escolhido("precisa"), escolhido("ramo"));
    if (link) link.href = `${base}?text=${encodeURIComponent(t)}`;
    window.clearTimeout(espera);
    if (!animar || reduz || !balao || !texto) { if (texto) texto.textContent = t; balao?.classList.remove("digitando"); return; }
    balao.classList.add("digitando");
    espera = window.setTimeout(() => { texto.textContent = t; balao.classList.remove("digitando"); }, 520);
  };
  const aoMudar = (e: Event) => { if ((e.target as HTMLElement).matches("input[type=radio]")) atualiza(true); };
  raiz.addEventListener("change", aoMudar);
  atualiza(false);
  return () => { raiz.removeEventListener("change", aoMudar); window.clearTimeout(espera); };
}
