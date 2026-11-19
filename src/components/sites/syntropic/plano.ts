/**
 * "Monte o seu plano" da página de Serviço (19/11/2026). A pessoa marca os serviços; o resumo mostra cada item, o pacote
 * quando a escolha bate com um (e quanto economiza), o total e a assistência mensal. Os botões levam a escolha para o
 * briefing e para o WhatsApp, com o texto pronto.
 * Sem imports e só com DOM: os preços vêm dos atributos da página (gerados a partir de src/config/precos.ts), então o site
 * e a prévia usam o mesmo arquivo (espelhado em scripts/previa-artefato/extra-home.js).
 */
type PacoteDOM = { nome: string; servicos: string[]; valor: number };

const reais = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

export function ligaPlano(): () => void {
  const raiz = document.querySelector<HTMLElement>("[data-plano]");
  if (!raiz) return () => {};
  const pacotes: PacoteDOM[] = JSON.parse(raiz.dataset.pacotes ?? "[]");
  const caixas = [...raiz.querySelectorAll<HTMLInputElement>('input[name="servico"]')];
  const mensal = raiz.querySelector<HTMLInputElement>('input[name="mensal"]');
  const valorMensal = Number(mensal?.dataset.valor ?? 0);
  const q = <T extends HTMLElement>(s: string) => raiz.querySelector<T>(s);
  const lista = q<HTMLUListElement>("[data-plano-itens]");
  const vazio = q("[data-plano-vazio]");
  const linhaPacote = q("[data-plano-pacote]");
  const total = q("[data-plano-total]");
  const totalBarra = q("[data-plano-total-barra]");
  const linhaMensal = q("[data-plano-mensal]");
  const notaMensal = q("[data-plano-nota-mensal]");
  const briefing = q<HTMLAnchorElement>("[data-plano-briefing]");
  const whats = q<HTMLAnchorElement>("[data-plano-whats]");
  const baseWhats = whats?.dataset.base ?? "";

  const atualiza = () => {
    const escolhidos = caixas.filter((c) => c.checked);
    const ids = escolhidos.map((c) => c.value);
    const soma = escolhidos.reduce((t, c) => t + Number(c.dataset.valor), 0);
    const pacote = pacotes.find((p) => p.servicos.length === ids.length && p.servicos.every((id) => ids.includes(id)));
    const valor = pacote ? pacote.valor : soma;
    const temSite = ids.includes("site");

    // a assistência acompanha o site: sem site, ela fica desligada
    if (mensal) { mensal.disabled = !temSite; if (!temSite) mensal.checked = false; }
    notaMensal?.toggleAttribute("hidden", temSite);
    const comMensal = !!mensal?.checked;

    raiz.querySelectorAll<HTMLElement>("[data-plano-preset]").forEach((b) => {
      const alvo = (b.dataset.planoPreset ?? "").split(",");
      b.setAttribute("aria-pressed", String(alvo.length === ids.length && alvo.every((id) => ids.includes(id))));
    });

    if (lista) {
      lista.replaceChildren(...escolhidos.map((c) => {
        const li = document.createElement("li");
        const nome = document.createElement("span"); nome.textContent = c.dataset.nome ?? c.value;
        const preco = document.createElement("span"); preco.textContent = reais(Number(c.dataset.valor));
        li.append(nome, preco);
        return li;
      }));
    }
    vazio?.toggleAttribute("hidden", ids.length > 0);
    if (linhaPacote) {
      linhaPacote.toggleAttribute("hidden", !pacote);
      if (pacote) linhaPacote.textContent = `Pacote ${pacote.nome}: você economiza ${reais(soma - pacote.valor)}`;
    }
    if (total) total.textContent = ids.length ? reais(valor) : "R$ 0";
    if (totalBarra) totalBarra.textContent = (ids.length ? reais(valor) : "R$ 0") + (comMensal ? ` + ${reais(valorMensal)}/mês` : "");
    linhaMensal?.toggleAttribute("hidden", !comMensal);
    if (linhaMensal && comMensal) linhaMensal.textContent = `+ ${reais(valorMensal)} por mês de assistência`;

    const nomes = escolhidos.map((c) => c.dataset.nome ?? c.value);
    const descricao = pacote ? `o pacote ${pacote.nome} (${nomes.join(", ")})` : nomes.join(", ");
    const texto = ids.length
      ? `Olá! Montei um plano no site da Syntropic: ${descricao}, total de ${reais(valor)}${comMensal ? ` e a assistência mensal de ${reais(valorMensal)}` : ""}. Quero conversar sobre ele.`
      : "Olá! Quero ajuda para montar o plano certo para a minha empresa.";
    if (whats) whats.href = `${baseWhats}?text=${encodeURIComponent(texto)}`;
    if (briefing) {
      // o destino é a página do briefing (na página de Serviço) ou o formulário (na própria /briefing);
      // condições que só vêm no link da Syntropic (lançamento, prazo, entrada, assistente) seguem junto
      const p = new URLSearchParams();
      const doLink = new URLSearchParams(location.search);
      for (const k of ["lancamento", "prazo", "entrada", "ia"]) { const v = doLink.get(k); if (v) p.set(k, v); }
      if (ids.length) p.set("servicos", ids.join(","));
      if (comMensal) p.set("mensal", "1");
      const destino = briefing.dataset.destino ?? "/briefing";
      briefing.href = `${destino}${p.toString() ? `?${p}` : ""}`;
      briefing.toggleAttribute("aria-disabled", !ids.length);
      briefing.classList.toggle("desligado", !ids.length);
    }
  };

  const aoMudar = (e: Event) => { if ((e.target as HTMLElement).matches("input")) atualiza(); };
  const aoClicar = (e: Event) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-plano-preset]");
    if (b) {
      const alvo = (b.dataset.planoPreset ?? "").split(",");
      caixas.forEach((c) => { c.checked = alvo.includes(c.value); });
      atualiza();
      return;
    }
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("[data-plano-briefing]");
    if (a && a.hasAttribute("aria-disabled")) e.preventDefault(); // nada marcado: o botão não leva a lugar nenhum
  };
  raiz.addEventListener("change", aoMudar);
  raiz.addEventListener("click", aoClicar);
  // escolha que chegou pelo endereço (?servicos=site,google&mensal=1), vinda da página de Serviço
  const doLink = new URLSearchParams(location.search);
  const doEndereco = (doLink.get("servicos") ?? "").split(",").filter(Boolean);
  if (doEndereco.length) {
    caixas.forEach((c) => { c.checked = doEndereco.includes(c.value); });
    if (mensal) mensal.checked = doLink.get("mensal") === "1";
  }
  atualiza();
  return () => { raiz.removeEventListener("change", aoMudar); raiz.removeEventListener("click", aoClicar); };
}
