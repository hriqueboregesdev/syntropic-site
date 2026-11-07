/**
 * Seção de demonstração "Diagnóstico" (Claude 02, passagem da issue #59 do repositório syntropic-studio).
 * Arte: "Clareza para decidir", estudo em revisão artística, copiado sem alteração de
 * codex/consolidar-arte-original @ 2da9e00 · estudos-editoriais/02_clareza_para_decidir.png
 * SHA-256 317ccde9c406eaca303e17fd622c8950b184d8521f15809ffd45bbde37f8c061 · 1254×1254 PNG RGB opaco, fundo Ivory.
 * Regras: PNG inteiro 1:1, object-fit contain, largura fluida, altura automática, superfície Ivory,
 * sem crop/filtro/blend/espelhamento. Título, texto e CTA no HTML. Texto de demonstração, não é copy aprovada.
 */
const passos = [
  { n: "01", titulo: "Você conta como o negócio funciona hoje", texto: "Uma conversa curta pelo WhatsApp: como os clientes chegam, como você responde e onde perde tempo." },
  { n: "02", titulo: "A gente olha com calma", texto: "Site, Google Perfil da Empresa, atendimento e agenda. Um ponto de cada vez, sem jargão." },
  { n: "03", titulo: "Você recebe o que dá para melhorar", texto: "Uma lista clara do que vale fazer primeiro. Você decide se quer seguir, sem compromisso." },
];

export function DiagnosticoDemo() {
  return (
    <section id="diagnostico" aria-labelledby="diagnostico-titulo" className="s-demo">
      <div className="s-demo-grid a-container">
        <div className="s-demo-texto">
          <p className="s-etiqueta">Diagnóstico grátis</p>
          <h2 id="diagnostico-titulo" className="s-titulo-2">Clareza para decidir o próximo passo.</h2>
          <p className="s-texto">
            Antes de propor qualquer coisa, a gente entende o seu negócio. O diagnóstico mostra o que já funciona e o que dá para melhorar.
          </p>
          <ol className="s-passos">
            {passos.map((p) => (
              <li key={p.n}>
                <span className="s-dado" aria-hidden>{p.n}</span>
                <div>
                  <h3 className="s-titulo-4">{p.titulo}</h3>
                  <p className="s-texto-p">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href="#diagnostico" className="s-botao">Fazer o diagnóstico grátis</a>
          <p className="s-nota">Demonstração de integração. Ilustração em estudo, em revisão artística; texto ainda não aprovado.</p>
        </div>
        <figure className="s-arte">
          {/* <img> direto: entrega a matriz original sem reencode do otimizador (derivados WebP/AVIF ficam para depois, com comparação) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/syntropic/ilustracao/02_clareza_para_decidir.png"
            width={1254} height={1254}
            alt="Pessoa examina um documento com uma lupa."
            loading="lazy" decoding="async"
          />
          <figcaption className="s-legenda">Clareza para decidir · estudo em revisão</figcaption>
        </figure>
      </div>
    </section>
  );
}
