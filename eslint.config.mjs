import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Modelos gerados em outros repositórios (código já compilado e minificado).
    "public/modelos-demo/**/_astro/**",
    "public/modelos-demo/fruvi/assets/**",
    // Ferramentas das prévias para o Henrique: trechos de HTML com <script>, não módulos JS do site.
    "scripts/previa-artefato/**",
  ]),
]);

export default eslintConfig;
