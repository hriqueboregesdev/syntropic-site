import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { FechamentoEscuro, Fileira, PainelDetalhe, Valores } from "@/components/sites/syntropic/pagina-ref";
import { linkContato, linkWhatsAppCom } from "@/config/links";
import { servicos } from "@/config/paginas";

export const metadata: Metadata = { title: "Serviços · Syntropic Studio", description: servicos.apoio };

/** Molde: página Company da referência. Índice em fileira, um painel bege por frente, apoios em grade e faixa escura. */
export default function Servicos() {
  const n = servicos.frentes.length;
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={servicos.titulo} apoio={servicos.apoio} cta={servicos.cta} ctaLink={linkContato} largo />
        <Fileira rotulo="As três perguntas" colunas={3} itens={servicos.frentes.map((f) => ({ titulo: f.nome, texto: f.pergunta, href: `#${f.id}` }))} />
        {servicos.frentes.map((f, i) => (
          <PainelDetalhe key={f.id} id={f.id} rotulo={f.nome} titulo={f.pergunta} texto={f.texto} imagem={f.imagem} legenda={f.legenda} mais={f.mais} ultimo={i === n - 1}
            listas={[...(f.quando ? [{ rotulo: "Quando faz sentido", itens: f.quando }] : []), { rotulo: "O que entregamos", itens: f.entrega }]} />
        ))}
        <Valores titulo={servicos.rotuloApoio} itens={servicos.apoios.map((a) => ({ id: a.id, titulo: a.pergunta, texto: a.texto, lista: [{ rotulo: "O que entregamos", itens: a.entrega }] }))} />
      </main>
      <FechamentoEscuro titulo={servicos.fechamento.titulo} cta={servicos.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi os serviços no site da Syntropic Studio e quero entender o que faz sentido para a minha empresa.")} />
      <Footer />
    </>
  );
}
