import { SiteLink } from "./site-link";
import { MoreChip } from "./more-chip";
import { ArrowRight, Download } from "./icons";
import { announcements } from "@/config/links";

export function Announcements() {
  return (
    <section className="pb-8 lg:pb-12">
      <div className="a-container grid gap-4 xl:grid-cols-3">
        {announcements.map((a) => (
          <article key={a.title} className="flex flex-col rounded-2xl bg-[var(--color-gray-100)] p-8 xl:min-h-[445px]">
            <header className="a-meta flex min-h-5 flex-wrap items-center gap-x-2 text-[var(--color-gray-600)]">
              <MoreChip label={a.title} />
              <SiteLink to={a.category} className="hover:underline">{a.category.label}</SiteLink>
              <time className="ml-2">{a.date}</time>
            </header>
            <div className="mt-4">
              <h3 className="a-h3"><SiteLink to={a.post} className="transition-colors duration-200 ease-out hover:text-[var(--color-gray-500)]">{a.title}</SiteLink></h3>
              <p className="mt-3 text-[0.88em] leading-[1.5] text-[var(--color-gray-750)]">{a.body}</p>
            </div>
            <dl className="mt-auto pt-14 xl:pt-8">
              <div className="flex items-center justify-between border-t border-[var(--color-gray-250)] py-3">
                <dt className="pl-0.5 text-[var(--color-gray-950)]">Model Details</dt>
                <dd><SiteLink to={a.modelPage} className="inline-flex items-center gap-1.5 text-[var(--color-gray-600)] transition-colors duration-200 hover:text-[var(--color-gray-950)]">{a.model}<ArrowRight className="size-4" /></SiteLink></dd>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--color-gray-250)] py-3">
                <dt className="pl-0.5 text-[var(--color-gray-950)]">System Card</dt>
                <dd><SiteLink to={a.systemCard} className="inline-flex items-center gap-1.5 text-[var(--color-gray-600)] transition-colors duration-200 hover:text-[var(--color-gray-950)]">View<Download className="size-4" /></SiteLink></dd>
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
