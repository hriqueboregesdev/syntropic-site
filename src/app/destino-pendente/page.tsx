import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { SiteLink } from "@/components/sites/anthropic-com/site-link";
import { home, linkContato } from "@/config/links";

export const metadata: Metadata = { title: "Em breve · Syntropic Studio", robots: { index: false, follow: false } };

/** Páginas previstas e ainda não publicadas caem aqui (o ?ref= fica só no endereço). Estática: funciona no site exportado. */
export default function DestinoPendente() {
  return (
    <>
      <Header />
      <main id="main-content" className="pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="a-container">
          <p className="s-pg-rotulo">Em breve</p>
          <h1 className="s-pg-frase mt-4 max-w-[20ch]">Esta página está sendo preparada.</h1>
          <p className="s-pg-texto mt-6 max-w-[48ch] text-[17px]">Enquanto isso, conheça o estúdio pela página inicial ou fale com a gente.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteLink to={home} className="s-botao-escuro">Voltar ao início</SiteLink>
            <SiteLink to={linkContato} className="inline-flex h-10 items-center rounded-full border border-[var(--color-gray-250)] px-5 text-[15px] font-medium text-[var(--s-dark)] transition-colors hover:bg-[var(--color-gray-100)]">Contato</SiteLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
