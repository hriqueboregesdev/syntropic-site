"use client";

import { useState } from "react";
import { SiteLink } from "./site-link";
import { ChevronDown, External, LinkedIn, MarkA, XIcon, Youtube } from "./icons";
import { footerGroups, footerLogin, footerMission, home, socials } from "@/config/links";

const socialIcon = { YouTube: Youtube, X: XIcon, LinkedIn } as const;

export function Footer() {
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <footer className="bg-[var(--color-gray-950)] pb-[81px] pt-12 text-[var(--color-gray-400)] md:pt-20">
      <div className="a-container grid gap-y-10 md:grid-cols-12 md:gap-x-4 md:gap-y-0">
        <div className="max-md:mb-[69px] md:col-span-4 md:row-start-1">
          <SiteLink to={home} aria-label="Anthropic" className="inline-block text-white md:hidden"><MarkA /></SiteLink>
        </div>
        <ul className="border-b border-[var(--color-gray-700)] md:col-span-8 md:col-start-5">
          {footerGroups.map((g) => {
            const open = openId === g.id;
            return (
              <li key={g.id} className="border-t border-[var(--color-gray-700)]">
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`footer-${g.id}`} onClick={() => setOpenId(open ? null : g.id)} className="flex h-[51px] w-full items-center justify-between text-left text-[var(--color-gray-500)] transition-colors hover:text-white">
                    {g.label}
                    <ChevronDown className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`footer-${g.id}`} className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden" {...(open ? {} : { inert: true })}>
                    {g.items.map((l) => (
                      <li key={l.id}>
                        <SiteLink to={l} className="inline-flex items-center gap-1.5 py-1.5 text-[var(--color-gray-300)] hover:text-white">
                          {l.label}{l.kind === "externo" && <External />}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="grid gap-7 max-md:mt-10 md:col-span-8 md:col-start-5 md:row-start-2 md:mt-[78px] md:grid-cols-2 md:gap-x-8 md:gap-y-0">
          <div>
            <h3 className="a-meta text-[var(--color-gray-050)]">Our mission</h3>
            <p className="a-meta max-w-[360px] text-[var(--color-gray-500)]">{footerMission}</p>
          </div>
          <div>
            <h3 className="a-meta text-[var(--color-gray-050)]">Log in</h3>
            <ul className="mt-1">
              {footerLogin.map((l) => (
                <li key={l.id}><SiteLink to={l} className="inline-flex items-center gap-1.5 a-meta text-[var(--color-gray-500)] hover:text-white">{l.label}<External /></SiteLink></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="order-last max-md:mt-[41px] md:order-none md:mb-[6px] md:col-span-4 md:col-start-1 md:row-start-2 md:self-end">
          <p className="text-[11px] leading-4 tracking-[0.01em] text-[var(--color-gray-500)]">© 2026 Anthropic PBC</p>
          <ul className="mt-[21px] flex gap-3 text-[var(--color-gray-400)]">
            {socials.map((s) => { const Icon = socialIcon[s.label as keyof typeof socialIcon]; return (<li key={s.id}><SiteLink to={s} aria-label={s.label} className="flex h-[14px] w-6 items-center justify-center transition-colors duration-150 hover:text-[var(--color-gray-050)]"><Icon className="h-[14px] w-6" /></SiteLink></li>); })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
