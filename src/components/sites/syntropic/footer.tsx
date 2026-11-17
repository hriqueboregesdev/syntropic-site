import { SiteLink } from "./site-link";
import { External, Instagram, TikTok, WhatsApp } from "./icons";
import { SyntropicName } from "./syntropic-name";
import { NOME_D, NOME_VIEWBOX } from "./nome-gigante";
import { footerGroups, footerMission, home, linkInstagram, linkTiktok, linkWhatsApp } from "@/config/links";

const redes = [
  { link: linkInstagram, nome: "Instagram", Icone: Instagram },
  { link: linkTiktok, nome: "TikTok", Icone: TikTok },
  { link: linkWhatsApp, nome: "Conversar com a Syntropic", Icone: WhatsApp },
];

export function Footer() {
  return (
    <footer data-escuro className="theme-slate relative -mt-px bg-[var(--color-gray-950)] pb-8 pt-16 text-[var(--color-gray-400)] md:pt-20">
      <div className="a-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SiteLink to={home} aria-label="Syntropic Studio, início" data-logo="syntropic" className="inline-block"><SyntropicName mode="full" dark /></SiteLink>
            <p className="mt-5 max-w-[36ch] text-pretty text-[14px] leading-[1.55]">{footerMission}</p>
          </div>
          <nav aria-label="Mapa do site" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8">
            {footerGroups.map((g) => (
              <div key={g.id}>
                <h3 className="text-[14px] font-medium text-[var(--color-gray-050)]">{g.label}</h3>
                <ul className="mt-3">
                  {g.items.map((l) => (
                    <li key={l.id}><SiteLink to={l} className="s-rod-link">{l.label}{l.kind === "externo" && <External className="shrink-0" />}</SiteLink></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--color-gray-700)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px]">© 2026 Syntropic Studio</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href="mailto:contato@syntropicstudio.com.br" className="s-rod-link !text-[13px]">contato@syntropicstudio.com.br</a>
            <ul className="flex items-center gap-1">
              {redes.map(({ link, nome, Icone }) => (
                <li key={nome}><SiteLink to={link} aria-label={nome} className="grid size-10 place-items-center text-[var(--color-gray-400)] transition-colors duration-150 hover:text-white"><Icone className="size-[18px]" /></SiteLink></li>
              ))}
            </ul>
          </div>
        </div>
        <svg viewBox={NOME_VIEWBOX} className="v6-nome-gigante" aria-hidden="true" focusable="false"><path fill="currentColor" d={NOME_D} /></svg>
      </div>
    </footer>
  );
}
