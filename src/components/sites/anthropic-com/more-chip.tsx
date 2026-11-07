"use client";

import { useState } from "react";

/** Chip "···" ao lado da categoria. Comportamento do clique ainda não verificado no original (ver docs/04). */
export function MoreChip({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" aria-label={`Related to ${label}`} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="group/chip -my-2 -ml-2 grid h-9 w-[52px] shrink-0 place-items-center">
      <span className="grid h-[18px] w-9 place-items-center rounded-full bg-[var(--color-gray-200)] text-[var(--color-gray-750)] transition-colors duration-200 group-hover/chip:bg-[var(--color-gray-250)]">
        {open ? (
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>
        ) : (
          <svg width="12" height="2" viewBox="0 0 12 2" aria-hidden><circle cx="1" cy="1" r="1" fill="currentColor" /><circle cx="6" cy="1" r="1" fill="currentColor" /><circle cx="11" cy="1" r="1" fill="currentColor" /></svg>
        )}
      </span>
    </button>
  );
}
