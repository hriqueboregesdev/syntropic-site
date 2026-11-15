"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIG, moeda } from "@/lib/briefing/core.js";

type Pacote = "essencial" | "completo" | "";
type Pagamento = "vista" | "entrada";
const K = "briefing_syntropic_escolha";
const valor = (n: number) => `R$ ${moeda(n).replace(/,00$/, "")}`;

const PACOTES = [
  { id: "essencial" as const, nome: "Essencial", desc: "Para ser encontrado e receber a primeira mensagem.", valor: 1490,
    itens: ["Site completo, rápido no celular", "Textos e imagens organizados por nós", "Botão de WhatsApp em todas as páginas", "Perfil da Empresa no Google configurado", "Domínio e certificado de segurança", "No ar em até 7 dias úteis"] },
  { id: "completo" as const, nome: "Completo", desc: "Para ser encontrado e responder bem, mesmo quando você não pode.", valor: 2490, recomendado: true,
    itens: ["Tudo do Essencial", "WhatsApp Business configurado: perfil, horário, boas-vindas e ausência", "Respostas prontas para as perguntas de sempre", "Catálogo, agenda e etiquetas no WhatsApp", "30 dias de ajustes após a entrega"] },
];

/** Escolha do pacote, da forma de pagamento e da assistência. O botão leva tudo para o formulário (e o contrato). */
export function EscolhaPacote({ validade }: { validade: string }) {
  const [e, setE] = useState<{ pacote: Pacote; pagamento: Pagamento; mensal: boolean; retomar: boolean; lancamento: boolean }>({ pacote: "completo", pagamento: "vista", mensal: false, retomar: false, lancamento: false });
  const { pacote, pagamento, mensal, retomar, lancamento } = e;
  const setPacote = (pacote: Pacote) => setE((x) => ({ ...x, pacote }));
  const setPagamento = (pagamento: Pagamento) => setE((x) => ({ ...x, pagamento }));
  const setMensal = (mensal: boolean) => setE((x) => ({ ...x, mensal }));

  // O link e a última escolha neste aparelho só existem no navegador: lidos uma vez, depois da hidratação
  // (a página é exportada como estática, então o primeiro desenho é sempre o padrão).
  useEffect(() => {
    let lido = null as null | typeof e;
    try {
      const q = new URLSearchParams(location.search);
      const salvo = JSON.parse(localStorage.getItem(K) || "null");
      const p = q.get("pacote") ?? salvo?.pacote;
      const pg = q.get("pagamento") ?? salvo?.pagamento;
      lido = {
        pacote: p === "essencial" || p === "completo" || p === "" ? p : "completo",
        pagamento: pg === "entrada" ? "entrada" : "vista",
        mensal: q.get("mensal") === "1" || !!salvo?.mensal,
        retomar: !!localStorage.getItem("briefing_syntropic"),
        // condição de lançamento: só chega pelo link que o Henrique envia (lancamento=1)
        lancamento: q.get("lancamento") === "1",
      };
    } catch { /* sem armazenamento: segue o padrão */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única de dados que só existem no navegador
    if (lido) setE(lido);
  }, []);
  useEffect(() => { try { localStorage.setItem(K, JSON.stringify({ pacote, pagamento, mensal })); } catch { /* ignora */ } }, [pacote, pagamento, mensal]);

  const href = useMemo(() => {
    if (!pacote) return "/briefing/preencher";
    const q = new URLSearchParams({ pacote, pagamento });
    if (mensal) q.set("mensal", "1");
    if (lancamento && pacote === CONFIG.lancamento.pacote) q.set("lancamento", "1");
    return `/briefing/preencher?${q}`;
  }, [pacote, pagamento, mensal, lancamento]);

  /** Preço mostrado: o de lançamento só no Essencial e só quando o link traz a condição. */
  const precoDe = (id: Pacote, tabela: number) => (lancamento && id === CONFIG.lancamento.pacote ? CONFIG.lancamento.valor : tabela);
  const p = PACOTES.find((x) => x.id === pacote);

  // Barra fixa no celular: aparece enquanto a escolha está na tela e o botão principal ainda não.
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLAnchorElement>(null);
  const [barra, setBarra] = useState(false);
  useEffect(() => {
    const c = caixa.current, b = botao.current;
    if (!c || !b || !("IntersectionObserver" in window)) return;
    const vis = { c: false, b: false };
    const atualiza = () => setBarra(vis.c && !vis.b);
    // a escolha conta como "na tela" só quando passa da metade de baixo: na abertura, o botão do topo já basta
    const ioC = new IntersectionObserver(([x]) => { vis.c = x.isIntersecting; atualiza(); }, { rootMargin: "0px 0px -50% 0px" });
    const ioB = new IntersectionObserver(([x]) => { vis.b = x.isIntersecting; atualiza(); });
    ioC.observe(c); ioB.observe(b);
    return () => { ioC.disconnect(); ioB.disconnect(); };
  }, []);
  const rotuloBotao = retomar ? "Continuar o briefing" : "Começar o briefing";
  const metade = p ? precoDe(p.id, p.valor) / 2 : 0;

  return (
    <div className="b-escolha" ref={caixa}>
      <fieldset>
        <legend className="sr-only">Pacote</legend>
        <div className="grid gap-4 md:grid-cols-2">
          {PACOTES.map((x) => (
            <label key={x.id} className={`b-pacote ${x.recomendado ? "b-pacote-escuro" : ""}`}>
              <input type="radio" name="pacote" value={x.id} checked={pacote === x.id} onChange={() => setPacote(x.id)} className="sr-only" />
              <span className="flex items-center gap-3">
                <span className="s-pg-h3 !text-[20px] !text-inherit">{x.nome}</span>
                {x.recomendado && <span className="b-selo">Recomendado</span>}
                <span className="b-marca ml-auto" aria-hidden />
              </span>
              <span className="b-pacote-desc mt-1 block">{x.desc}</span>
              <span className="b-pacote-preco mt-5 block">{valor(precoDe(x.id, x.valor))}</span>
              <span className="b-pacote-desc block">pagamento único</span>
              {lancamento && x.id === CONFIG.lancamento.pacote && (
                <span className="b-pacote-desc block">Condição de lançamento para os {CONFIG.lancamento.vagas} primeiros clientes (tabela: {valor(x.valor)}). Não inclui o WhatsApp Business configurado.</span>
              )}
              <ul className="b-pacote-itens mt-5">{x.itens.map((i) => <li key={i}>{i}</li>)}</ul>
            </label>
          ))}
        </div>
        <label className="s-diag-opcao b-opcao mt-3">
          <input type="radio" name="pacote" value="" checked={pacote === ""} onChange={() => setPacote("")} />
          <span><span className="block">Ainda não decidi</span><span className="b-opcao-sub">Responda só o briefing. A gente conversa e manda o contrato depois.</span></span>
        </label>
        <p className="s-pg-texto mt-3">Prefere entender antes? <Link href="/diagnostico" className="font-medium text-[var(--s-dark)] underline underline-offset-4">Faça o diagnóstico rápido</Link> e veja por onde começar.</p>
      </fieldset>

      {pacote && (
        <div className="mt-8 grid gap-6">
          <fieldset>
            <legend className="s-pg-h3 mb-3">Como prefere pagar?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="s-diag-opcao b-opcao">
                <input type="radio" name="pagamento" checked={pagamento === "vista"} onChange={() => setPagamento("vista")} />
                <span><span className="block">À vista, por Pix</span><span className="b-opcao-sub">Na assinatura do contrato.</span></span>
              </label>
              <label className="s-diag-opcao b-opcao">
                <input type="radio" name="pagamento" checked={pagamento === "entrada"} onChange={() => setPagamento("entrada")} />
                <span><span className="block">Entrada e saldo</span><span className="b-opcao-sub">{valor(metade)} na assinatura e {valor(metade)} antes de o site ir ao ar.</span></span>
              </label>
            </div>
          </fieldset>
          <label className="s-diag-opcao b-opcao">
            <input type="checkbox" checked={mensal} onChange={(e) => setMensal(e.target.checked)} />
            <span><span className="block">Quero a assistência mensal, {valor(CONFIG.mensalidadePadrao)} por mês</span><span className="b-opcao-sub">Hospedagem, manutenção, pequenas alterações e suporte direto com quem fez. Cancela quando quiser; o site continua seu.</span></span>
          </label>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" aria-live="polite">
        <Link href={href} ref={botao} className="s-botao">{rotuloBotao}</Link>
        <p className="s-pg-texto">
          {p ? <><strong className="font-semibold text-[var(--s-dark)]">{p.nome}, {valor(precoDe(p.id, p.valor))}</strong>{pagamento === "vista" ? " à vista" : " em duas vezes"}{mensal ? `, com assistência de ${valor(CONFIG.mensalidadePadrao)} por mês` : ""}. O contrato sai com esses valores no fim do briefing.</> : "Você responde só o briefing. O contrato vem depois da conversa."}
        </p>
      </div>
      <p className="s-legenda-ed !max-w-none">{validade}</p>

      <div className="b-barra" data-visivel={barra || undefined} aria-hidden={!barra} inert={!barra}>
        <p className="b-barra-txt">{p ? <><strong>{p.nome}</strong> {valor(precoDe(p.id, p.valor))}</> : <strong>Só o briefing</strong>}</p>
        <Link href={href} className="s-botao">{rotuloBotao}</Link>
      </div>
    </div>
  );
}
