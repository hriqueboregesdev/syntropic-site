import { SiteLink } from "./site-link";
import { MoreChip } from "./more-chip";
import { ArrowRight, Download } from "./icons";
import { announcements } from "@/config/links";
import { relatedFor } from "@/config/related";

export function Announcements() {
  return (
    <section className="pb-8 lg:pb-12">
      <div className="a-container grid gap-4 xl:grid-cols-3">
        {announcements.map((a, i) => (
          <article key={a.title} className="a-card flex flex-col rounded-2xl bg-[var(--color-gray-100)] p-8 xl:min-h-[445px]">
            <header className="a-meta flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1 text-[var(--color-gray-600)]">
              <MoreChip data={relatedFor(i)} />
              <SiteLink to={a.category} className="relative z-20 hover:underline">{a.category.label}</SiteLink>
              <time>{a.date}</time>
            </header>
            <div className="relative mt-4">
              <h3 className="a-h3 a-card-title text-pretty"><SiteLink to={a.post} className="a-card-link">{a.title}</SiteLink></h3>
              <p className="a-card-desc mt-3 text-[0.88em] leading-[1.5] text-[var(--color-gray-750)]">{a.body}</p>
            </div>
            <dl className="mt-auto pt-14 text-[calc(14px+var(--rl))] leading-[calc((16px+var(--rl))*1.53)] xl:pt-8">
              <div className="flex items-center justify-between border-t border-[var(--color-gray-250)] py-3">
                <dt className="pl-0.5 text-[var(--color-gray-950)]">Model Details</dt>
                <dd><SiteLink to={a.modelPage} className="a-row-link"><span>{a.model}</span><ArrowRight className="size-4" /></SiteLink></dd>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--color-gray-250)] py-3">
                <dt className="pl-0.5 text-[var(--color-gray-950)]">System Card</dt>
                <dd><SiteLink to={a.systemCard} className="a-row-link"><span>View</span><Download className="size-4" /></SiteLink></dd>
              </div>
              <SiteLink to={a.post} className="flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[var(--color-gray-200)] text-[var(--color-gray-750)] transition-colors duration-200 ease-in-out hover:bg-[var(--color-gray-250)] hover:text-[var(--color-gray-950)]">
                Read announcement<ArrowRight className="size-4" />
              </SiteLink>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
