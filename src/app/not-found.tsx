import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { SiteLink } from "@/components/sites/syntropic/site-link";
import { home, linkContato, linkServicos } from "@/config/links";

// O Next.js já acrescenta <meta name="robots" content="noindex"> em toda resposta 404.
export const metadata: Metadata = { title: "Página não encontrada · Syntropic Studio", description: "O endereço que você abriu não existe neste site.", alternates: { canonical: null }, openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio" } };

const secundario = "inline-flex h-10 items-center rounded-full border border-[var(--color-gray-250)] px-5 text-[15px] font-medium text-[var(--s-dark)] transition-colors hover:bg-[var(--color-gray-100)]";

/** Página 404 do site: mesmo molde de /destino-pendente (cabeçalho, rodapé, tipografia e cores do design system). */
export default function NaoEncontrada() {
  return (
    <>
      <Header />
      <main id="main-content" className="pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="a-container">
          <p className="s-ref-rotulo">Erro 404</p>
          <h1 className="s-pg-frase mt-4 max-w-[20ch]">Esta página não existe.</h1>
          <p className="s-pg-texto mt-6 max-w-[48ch] text-[17px]">O endereço pode ter mudado ou sido digitado errado. Siga por um destes caminhos.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteLink to={home} className="s-botao-escuro">Início</SiteLink>
            <SiteLink to={linkServicos} className={secundario}>Serviços</SiteLink>
            <SiteLink to={linkContato} className={secundario}>Contato</SiteLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
