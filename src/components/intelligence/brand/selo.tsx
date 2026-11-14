import type { CSSProperties } from "react";
import { palette } from "../themes/tokens";
import { SELO_PATH, SELO_TRANSFORM, SELO_VIEWBOX } from "./selo-path";

/** Só as três variantes oficiais do pacote Selo. */
export type SeloColor = "clay" | "ivory" | "dark";

const FILL: Record<SeloColor, string> = {
  clay: palette.clay,
  ivory: palette.ivory,
  dark: palette.dark,
};

type SeloProps = {
  color?: SeloColor;
  /** altura em px ou em qualquer unidade CSS (ex.: "1.5em") */
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  title?: string;
};

/** Símbolo oficial Selo v4.1 (vetor original, sem redesenho). */
export function Selo({ color = "clay", size = 32, className, style, title }: SeloProps) {
  return (
    <svg
      viewBox={SELO_VIEWBOX}
      height={size}
      width={typeof size === "number" ? (size * 161.17) / 160.42 : undefined}
      className={className}
      style={{ display: "block", flex: "none", ...style, ...(typeof size === "string" ? { width: "auto", height: size, aspectRatio: "161.17 / 160.42" } : null) }}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g transform={SELO_TRANSFORM}>
        <path fillRule="evenodd" d={SELO_PATH} fill={FILL[color]} />
      </g>
    </svg>
  );
}
