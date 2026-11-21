/** Perguntas frequentes como dados estruturados (schema.org FAQPage), com o mesmo texto que aparece na página. */
export function FaqLd({ perguntas }: { perguntas: { p: string; r: string }[] }) {
  const dados = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: perguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />;
}
