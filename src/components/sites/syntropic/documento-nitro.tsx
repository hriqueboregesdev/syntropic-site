import { SiteLink } from "./site-link";
import { IconeV6 } from "./icones-v6";
import { waComTexto, linkEmail, type SiteLinkDef } from "@/config/links";
import type { DocumentoLegal } from "@/config/legal";

/**
 * Páginas de documento (Privacidade, Termos, Acessibilidade, Segurança), refeitas no visual novo em 19/11/2026.
 * Abertura com o mesmo céu escuro das abas; o texto numa folha branca, para leitura confortável, com o índice ao lado
 * (no celular, o índice vem antes da folha). No fim, o caminho direto para tirar dúvidas: WhatsApp e e-mail.
 * Componente de servidor e sem animação de entrada: a página é leve e o texto aparece de imediato.
 * Só cores da especificação v6; ícones brancos ou azuis.
 */
const duvida = (titulo: string): SiteLinkDef => {
  const u = waComTexto(`Olá! Tenho uma dúvida sobre a página "${titulo}" do site da Syntropic Studio.`);
  return { id: "dc-whatsapp", label: "WhatsApp", original: u, local: u, kind: "externo", status: "implementada" };
};

export function DocumentoNitro({ doc, rotulo }: { doc: DocumentoLegal; rotulo: string }) {
  const id = (i: number) => `secao-${i + 1}`;
  return (
    <div className="sn-pagina dc-pagina">
      <section className="sn-topo dc-topo" aria-labelledby="dc-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo">{rotulo}</p>
          <h1 id="dc-titulo" className="sn-h1 dc-h1">{doc.titulo}</h1>
          <p className="sn-apoio">{doc.apoio}</p>
          <p className="dc-data">Atualizado em {doc.atualizado}</p>
        </div>
      </section>

      <section className="dc-corpo" aria-label="Conteúdo">
        <div className="a-container dc-grade">
          <nav className="dc-indice" aria-label="Nesta página">
            <p className="dc-indice-rotulo">Nesta página</p>
            <ol>
              {doc.secoes.map((s, i) => (<li key={s.titulo}><a href={`#${id(i)}`}><span>{String(i + 1).padStart(2, "0")}</span>{s.titulo}</a></li>))}
            </ol>
          </nav>
          <article className="dc-folha">
            {doc.secoes.map((s, i) => (
              <section key={s.titulo} id={id(i)} className="dc-secao" aria-labelledby={`${id(i)}-t`}>
                <h2 id={`${id(i)}-t`}><span>{String(i + 1).padStart(2, "0")}</span>{s.titulo}</h2>
                {s.paragrafos.map((p) => (<p key={p}>{p}</p>))}
              </section>
            ))}
          </article>
        </div>
      </section>

      <section className="dc-duvida-secao" aria-labelledby="dc-duvida">
        <div className="a-container">
          <div className="dc-duvida">
            <div>
              <h2 id="dc-duvida" className="dc-duvida-titulo">Ficou alguma dúvida?</h2>
              <p>Fale com a gente. Respondemos com clareza, em linguagem simples.</p>
            </div>
            <div className="dc-duvida-acoes">
              <SiteLink to={duvida(doc.titulo)} className="sn-botao sn-botao-branco"><IconeV6 nome="whatsapp" className="sn-botao-ic" />WhatsApp</SiteLink>
              <SiteLink to={linkEmail} className="sn-botao sn-botao-branco"><IconeV6 nome="envelope" className="sn-botao-ic" />E-mail</SiteLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
