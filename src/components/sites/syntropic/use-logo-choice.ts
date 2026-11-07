"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
const read = () => new URLSearchParams(window.location.search).get("logo") === "anthropic";

/** true quando a URL tem ?logo=anthropic: header, menu e footer voltam ao logo original (comparação lado a lado). */
export function useAnthropicLogo() {
  return useSyncExternalStore(noop, read, () => false);
}
