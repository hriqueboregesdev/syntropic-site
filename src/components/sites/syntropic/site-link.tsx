import Link from "next/link";
import type { ComponentProps } from "react";
import { resolveHref, type SiteLinkDef } from "@/config/links";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { to: SiteLinkDef };

/** Todo link da réplica passa por aqui: nunca navega para o site original. */
export function SiteLink({ to, ...props }: Props) {
  const href = resolveHref(to);
  if (/^https?:/.test(href)) return <a {...(props as ComponentProps<"a">)} href={href} target="_blank" rel="noopener noreferrer" />;
  // templates são HTML estático fora do Next: link comum, sem pré-carregamento de rota, em nova aba (o demo não tem volta para o site)
  if (href.startsWith("/modelos-demo/")) return <a {...(props as ComponentProps<"a">)} href={href} target="_blank" rel="noopener noreferrer" />;
  return <Link {...props} href={href} />;
}
