import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, PerguntasAbrir } from "@/components/sites/syntropic/pagina";
import { FechamentoEscuro, Fileira, PainelDetalhe } from "@/components/sites/syntropic/pagina-ref";
import { linkDiagnostico, linkWhatsAppCom } from "@/config/links";
import { comoTrabalhamos as ct } from "@/config/paginas";

export const metadata: Metadata = { title: "Como trabalhamos · Syntropic Studio", description: ct.apoio };

/** Molde: página Company da referência. Etapas numeradas em fileira, um painel bege por etapa, perguntas e faixa escura. */
export default function ComoTrabalhamos() {
  const n = ct.passos.length;
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={ct.titulo} apoio={ct.apoio} cta={ct.cta} ctaLink={linkDiagnostico} />
        <Fileira rotulo="Etapas do processo" colunas={3} numerado itens={ct.passos.map((p) => ({ titulo: p.titulo, texto: p.recebe.join(" · "), href: `#${p.id}` }))} />
        {ct.passos.map((p, i) => (
          <PainelDetalhe key={p.id} id={p.id} rotulo={`Etapa ${i + 1}`} titulo={p.titulo} texto={p.texto} imagem={p.imagem} legenda={p.legenda} ultimo={i === n - 1}
            listas={[{ rotulo: "O que você recebe", itens: p.recebe }]} />
        ))}
        <PerguntasAbrir id="perguntas" titulo={ct.perguntas.titulo} itens={ct.perguntas.itens} tituloClasse="s-ref-h2" />
      </main>
      <FechamentoEscuro titulo={ct.fechamento.titulo} cta={ct.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi como a Syntropic Studio trabalha e quero começar uma conversa sobre a minha empresa.")} />
      <Footer />
    </>
  );
}
