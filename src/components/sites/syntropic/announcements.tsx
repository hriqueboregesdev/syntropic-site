import Image from "next/image";
import { SiteLink } from "./site-link";
import { ArrowRight } from "./icons";
import { destaques, destaquesFrase } from "@/config/links";

/** As três frentes do estúdio, apresentadas pela pergunta que respondem no negócio. */
export function Announcements() {
  return (
    <section data-acento="#788C5D" className="pb-8 pt-12 lg:pb-12 lg:pt-20" aria-labelledby="frentes-titulo">
      <div className="a-container">
        <div className="grid gap-6 border-t border-[var(--color-gray-250)] pt-6 md:grid-cols-12 md:gap-4">
          <p className="s-pg-rotulo md:col-span-3">Onde atuamos</p>
          <h2 id="frentes-titulo" className="s-pergunta md:col-span-9 max-w-[20em]">{destaquesFrase}</h2>
        </div>
        <div className="mt-10 grid gap-4 lg:mt-16 xl:grid-cols-3">
          {destaques.map((d) => (
            <article key={d.eyebrow} className="a-card flex flex-col overflow-hidden rounded-2xl bg-[var(--color-gray-100)]">
              <div className="s-img-zoom relative aspect-[16/10] overflow-hidden bg-[var(--s-soft-gray)]">
                <Image src={d.imagem} alt="" fill sizes="(min-width: 1280px) 30vw, 92vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <span className="s-etiqueta-card">{d.eyebrow}</span>
                <h3 className="a-h3 a-card-title mt-3 text-pretty !text-[26px] !leading-[1.15]"><SiteLink to={d.link} className="a-card-link">{d.titulo}</SiteLink></h3>
                <p className="a-card-desc s-pg-texto mt-3">{d.texto}</p>
                <ul className="mt-auto pt-8">
                  {d.entregas.map((e) => (<li key={e} className="border-t border-[var(--color-gray-250)] py-3 text-[15px] font-medium text-[var(--s-dark)]">{e}</li>))}
                </ul>
                <span className="mt-1 flex items-center justify-between border-t border-[var(--color-gray-250)] pt-4 text-[15px] font-semibold text-[var(--s-clay-700)]">{d.cta}<ArrowRight className="size-4" /></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
