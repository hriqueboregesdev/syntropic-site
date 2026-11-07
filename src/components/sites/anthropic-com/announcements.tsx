import { SiteLink } from "./site-link";
import { ArrowRight } from "./icons";
import { destaques } from "@/config/links";

/** Novidades (função dos "Announcements" da referência). Só aparece quando `destaques` tiver anúncios reais com data. */
export function Announcements() {
  if (destaques.length === 0) return null;
  return (
    <section className="pb-8 lg:pb-12" aria-label="Novidades">
      <div className="a-container grid gap-4 xl:grid-cols-3">
        {destaques.map((d) => (
          <article key={d.titulo} className="a-card flex flex-col rounded-2xl bg-[var(--color-gray-100)] p-8 xl:min-h-[445px]">
            <header className="a-meta flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1 text-[var(--s-texto-2)]">
              <span className="s-etiqueta-card">{d.eyebrow}</span>
            </header>
            <div className="relative mt-4">
              <h3 className="a-h3 a-card-title text-pretty"><SiteLink to={d.link} className="a-card-link">{d.titulo}</SiteLink></h3>
              <p className="a-card-desc mt-3 text-[0.88em] leading-[1.5] text-[var(--color-gray-750)]">{d.texto}</p>
            </div>
            <dl className="mt-auto pt-14 text-[calc(14px+var(--rl))] leading-[calc((16px+var(--rl))*1.53)] xl:pt-8">
              {d.linhas.map((l) => (
                <div key={l.label} className="flex items-center justify-between gap-4 border-t border-[var(--color-gray-250)] py-3">
                  <dt className="pl-0.5 text-[var(--color-gray-950)]">{l.label}</dt>
                  <dd className="s-dado-inline text-right">
                    {l.link ? <SiteLink to={l.link} className="a-row-link"><span>{l.valor}</span><ArrowRight className="size-4" /></SiteLink> : <span className="text-[var(--color-gray-750)]">{l.valor}</span>}
                  </dd>
                </div>
              ))}
              <SiteLink to={d.link} className="flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[var(--color-gray-200)] text-[var(--color-gray-750)] transition-colors duration-200 ease-in-out hover:bg-[var(--color-gray-250)] hover:text-[var(--color-gray-950)]">
                {d.cta}<ArrowRight className="size-4" />
              </SiteLink>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
