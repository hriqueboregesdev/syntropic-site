import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";

export const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

/** Navegador: REMOTION_BROWSER, o Chrome headless do Playwright (se existir) ou o que o Remotion baixar. */
export function browserExecutable() {
  if (process.env.REMOTION_BROWSER) return process.env.REMOTION_BROWSER;
  const pw = "/opt/pw-browsers";
  if (fs.existsSync(pw)) {
    for (const d of fs.readdirSync(pw).filter((d) => d.startsWith("chromium_headless_shell"))) {
      const p = path.join(pw, d, "chrome-headless-shell-linux64", "chrome-headless-shell");
      if (fs.existsSync(p)) return p;
    }
  }
  return null;
}

export async function makeBundle() {
  return bundle({
    entryPoint: path.join(root, "src/index.ts"),
    publicDir: path.join(root, "public"),
    webpackOverride: (config) => ({
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...(config.resolve?.alias ?? {}),
          react: path.join(root, "node_modules/react"),
          "react-dom": path.join(root, "node_modules/react-dom"),
          "lucide-react": path.join(root, "node_modules/lucide-react"),
        },
      },
    }),
  });
}
