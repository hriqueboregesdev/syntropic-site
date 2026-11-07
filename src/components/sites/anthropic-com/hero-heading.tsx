import { hero } from "@/config/links";

/** Abertura institucional, no mesmo lugar e escala da frase de abertura da referência: primeiro a empresa, não os serviços. */
export function HeroHeading() {
  return (
    <section className="pt-6 md:pt-8 xl:pt-12">
      <div className="a-container">
        <h1 className="a-serif a-h1 a-h1-in s-hero">
          <span className="text-[var(--s-dark)]">{hero.titulo}</span>{" "}
          <span className="text-[var(--s-texto-2)]">{hero.apoio}</span>
        </h1>
      </div>
    </section>
  );
}
