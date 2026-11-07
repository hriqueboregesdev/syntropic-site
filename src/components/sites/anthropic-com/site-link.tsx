import Link from "next/link";
import type { ComponentProps } from "react";
import { resolveHref, type SiteLinkDef } from "@/config/links";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { to: SiteLinkDef };

/** Todo link da réplica passa por aqui: nunca navega para o site original. */
export function SiteLink({ to, ...props }: Props) {
  return <Link {...props} href={resolveHref(to)} />;
}
