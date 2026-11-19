import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { defineConfig, devices } from "@playwright/test";

/** Reaproveita o Chromium já baixado pelo Playwright (evita novo download). PW_CHROMIUM sobrescreve. */
function cachedChromium(): string | undefined {
  if (process.env.PW_CHROMIUM) return process.env.PW_CHROMIUM;
  const root = join(homedir(), ".cache", "ms-playwright");
  if (!existsSync(root)) return undefined;
  const dir = readdirSync(root).filter((d) => d.startsWith("chromium-")).sort().pop();
  const exe = dir && join(root, dir, "chrome-linux64", "chrome");
  return exe && existsSync(exe) ? exe : undefined;
}

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3101",
    launchOptions: { executablePath: cachedChromium() },
    viewport: { width: 1440, height: 900 },
  },
  // Os testes rodam no site exportado, servido pelo Worker como em produção (os demos em /modelos-demo/x/ e a página 404 só existem assim).
  webServer: {
    command: "npm run build && node --import ./scripts/stub-cloudflare.mjs scripts/servir-out.mjs 3101",
    url: "http://localhost:3101",
    reuseExistingServer: true,
    timeout: 240_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, grepInvert: /@mobile/ },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } }, grep: /@mobile/ },
  ],
});
