import { expect, test, type Page } from "@playwright/test";

const COOKIE_KEY = "anthropic-replica-cookie-choice";
const freeze = "/?collage=final";

async function open(page: Page, url = freeze) {
  await page.addInitScript((k) => localStorage.setItem(k, "test"), COOKIE_KEY);
  await page.goto(url);
}

test.describe("home — navegação e rede", () => {
  test("sem erros de console, sem requisições externas e sem links externos", async ({ page }) => {
    const errors: string[] = [];
    const external: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("request", (r) => { if (!r.url().startsWith("http://localhost:3101") && !r.url().startsWith("data:")) external.push(r.url()); });
    await open(page);
    await page.waitForTimeout(1200);
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    expect(hrefs.filter((h) => /^https?:|^\/\//.test(h))).toEqual([]);
  });

  test("links pendentes abrem a rota local de destino pendente", async ({ page }) => {
    await open(page);
    await page.locator("main article a", { hasText: "Read announcement" }).first().click();
    await expect(page).toHaveURL(/\/destino-pendente\?ref=%2Fclaude-haiku-5-5/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("ainda não foi reconstruída");
  });

  test("todos os recursos visuais carregam", async ({ page }) => {
    const failed: string[] = [];
    page.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
    await open(page);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
    await page.waitForTimeout(800);
    expect(failed).toEqual([]);
    const broken = await page.locator("img").evaluateAll((imgs) => (imgs as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    expect(broken).toEqual([]);
  });
});

test.describe("home — header e menu", () => {
  test("dropdowns abrem, trocam, fecham com Esc e clique fora", async ({ page }) => {
    await open(page);
    const research = page.getByRole("button", { name: "Research", exact: true }).first();
    const company = page.getByRole("button", { name: "Company", exact: true }).first();
    await research.click();
    await expect(research).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#nav-panel-research a")).toHaveCount(9);
    await company.click();
    await expect(research).toHaveAttribute("aria-expanded", "false");
    await expect(company).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(company).toHaveAttribute("aria-expanded", "false");
    await research.click();
    await page.mouse.click(700, 500);
    await expect(research).toHaveAttribute("aria-expanded", "false");
  });

  test("Company: colunas tituladas e cartões de contato no menu", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Company", exact: true }).first().click();
    const panel = page.locator("#nav-panel-company");
    for (const h of ["Who we are", "Join us", "Programs"]) await expect(panel.getByText(h, { exact: true })).toBeVisible();
    await expect(panel.getByRole("link", { name: "Customers" })).toHaveAttribute("href", /destino-pendente\?ref=https%3A%2F%2Fclaude\.com%2Fcustomers/);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await dialog.getByRole("button", { name: "Company" }).click();
    await expect(dialog.getByRole("link", { name: /Press/ })).toBeVisible();
    await expect(dialog.getByRole("link", { name: /Media assets/ })).toHaveAttribute("href", /press-kit/);
  });

  test("header compacto entre 768 e 1099px", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await open(page);
    await expect(page.locator("header").getByRole("link", { name: "News" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Try Claude" }).first()).toBeVisible();
    const logo = await page.locator("header a[data-logo]").first().boundingBox();
    expect(Math.round(logo!.x)).toBe(48);
    expect(Math.round(logo!.width)).toBeGreaterThan(150); // nome Syntropic (Sora 800 20px); o wordmark original tem 170
    await page.setViewportSize({ width: 1100, height: 768 });
    await expect(page.locator("header").getByRole("link", { name: "News" })).toBeVisible();
  });

  test("nome Syntropic: começa inteiro, recolhe para S/ ao rolar e reabre no topo", async ({ page }) => {
    await open(page);
    const logo = page.locator("header a[data-logo=syntropic]").first();
    await expect(logo.locator(".s-name[data-mode]")).toHaveCSS("font-weight", "800");
    const letter = logo.locator(".s-name-letter").first();
    await expect(letter).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(logo.locator("[data-mode]")).toHaveAttribute("data-mode", "mark");
    await expect(logo.locator(".s-name-slash")).toHaveCSS("opacity", "1");
    await expect(letter).toHaveCSS("opacity", "0");
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(letter).toHaveCSS("opacity", "1");
  });

  test("?logo=anthropic mantém o logo original para comparação", async ({ page }) => {
    await page.goto("/?collage=final&logo=anthropic");
    const word = page.locator("header a[data-logo=anthropic] svg").first();
    await expect(word).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(word).toHaveCSS("opacity", "0");
  });

  test("dropdowns: colunas medidas (Research 5+4, Commitments 4+2) e chevron gira", async ({ page }) => {
    await open(page);
    const btn = page.locator("header").getByRole("button", { name: "Commitments" }).first();
    await btn.click();
    const panel = page.locator("#nav-panel-commitments");
    const xs = await panel.getByRole("link").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().x)));
    expect(xs.filter((x) => x === xs[0]).length).toBe(4);
    expect(await btn.locator("svg").evaluate((e) => getComputedStyle(e).rotate)).toBe("180deg");
  });

  test("menu em tela cheia: Solutions inclui Sales; Terms abre com Privacy choices", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await dialog.getByRole("button", { name: "Solutions" }).click();
    await expect(dialog.getByRole("link", { name: "Sales", exact: true })).toBeVisible();
    await dialog.getByRole("button", { name: "Terms and policies" }).click();
    await expect(dialog.getByRole("button", { name: "Privacy choices" })).toBeVisible();
  });

  test("menu em tela cheia: abre, trava scroll, expande, navega por teclado e fecha", async ({ page }) => {
    await open(page);
    const opener = page.getByRole("button", { name: "Open menu" });
    await opener.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");
    const research = dialog.getByRole("button", { name: "Research" });
    await research.click();
    await expect(research).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.locator("#menu-nav-research").getByRole("link", { name: "Alignment" })).toBeVisible();
    await dialog.getByRole("button", { name: "Products" }).click();
    await expect(dialog.getByRole("button", { name: "Products" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");
  });

  test("coluna de notícias do menu avança em loop com a roda do mouse", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Open menu" }).click();
    const first = page.locator('[role=dialog] section a').nth(5);
    const y0 = (await first.boundingBox())!.y;
    await page.mouse.move(300, 400);
    await page.mouse.wheel(0, 300);
    await expect.poll(async () => Math.round(y0 - (await first.boundingBox())!.y)).toBe(300);
  });
});

test.describe("home — seções", () => {
  test("acordeões do footer abrem e fecham; subitens na linha do gatilho (≥768)", async ({ page }) => {
    await open(page);
    const btn = page.locator("footer button[aria-controls^=footer-]").nth(3);
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    const region = page.locator("#footer-company");
    await expect(region.getByRole("link", { name: "Customers" })).toBeVisible();
    const [b, first] = [await btn.boundingBox(), await region.locator("li").first().boundingBox()];
    expect(Math.round(first!.y)).toBe(Math.round(b!.y));
    // como no original, o 1º subitem cobre a metade direita do gatilho: fecha-se clicando no rótulo
    await btn.click({ position: { x: 20, y: 26 } });
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("footer: Privacy choices reabre as preferências de cookies; header escurece sobre o footer", async ({ page }) => {
    await open(page);
    await expect(page.getByRole("dialog", { name: "Cookie Settings" })).toBeHidden();
    const terms = page.locator("footer button[aria-controls=footer-terms]");
    await terms.scrollIntoViewIfNeeded();
    await terms.click();
    await page.locator("#footer-terms").getByRole("button", { name: "Privacy choices" }).click();
    await expect(page.getByRole("dialog", { name: "Cookie Settings" })).toBeVisible();
    await page.evaluate(() => { const f = document.querySelector("footer")!; window.scrollTo(0, f.getBoundingClientRect().top + window.scrollY - 40); });
    await expect(page.locator(".a-header-dark")).toBeVisible();
  });

  test("chip ··· abre Related articles com conteúdo do original; Esc fecha e devolve o foco", async ({ page }) => {
    await open(page);
    const chip = page.getByRole("button", { name: "Related to Introducing Claude Sonnet 5.5" });
    await chip.scrollIntoViewIfNeeded();
    await chip.click();
    const pop = page.getByRole("dialog", { name: "Related articles" });
    await expect(pop).toBeVisible();
    await expect(pop.getByRole("link", { name: "Introducing Claude Mythos and Fable 5.1" }).first()).toBeVisible();
    await expect(pop.locator("svg a")).toHaveCount(5);
    await expect(pop.getByRole("link", { name: /View more/ })).toHaveAttribute("href", /destino-pendente/);
    await expect(chip).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(pop).toBeHidden();
    await expect(chip).toBeFocused();
    const box = await pop.count();
    expect(box).toBe(0);
  });

  test("pause/play do collage e cookie banner", async ({ page }) => {
    await page.goto(freeze);
    await expect(page.getByRole("dialog", { name: "Cookie Settings" })).toBeVisible();
    await page.getByRole("button", { name: "Accept all cookies" }).click();
    await expect(page.getByRole("dialog", { name: "Cookie Settings" })).toBeHidden();
    const toggle = page.getByRole("button", { name: /animation$/ });
    await toggle.click();
    await expect(toggle).toHaveAccessibleName(/Pause animation|Play animation/);
  });

  test("movimento reduzido: collage em estado final e copy visível", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.addInitScript((k) => localStorage.setItem(k, "t"), COOKIE_KEY);
    await page.goto("/");
    await expect(page.locator("#pbr-title")).toBeVisible();
    await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
    await ctx.close();
  });

  test("foco por teclado usa o anel azul medido no original", async ({ page }) => {
    await open(page);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const ring = await page.evaluate(() => { const c = getComputedStyle(document.activeElement as Element); return `${c.outlineStyle} ${c.outlineWidth} ${c.outlineColor}`; });
    expect(ring).toBe("solid 2px rgb(21, 76, 146)");
  });
});

test.describe("home — mobile @mobile", () => {
  test("carrossel do Learn more: contador e botões", async ({ page }) => {
    await open(page);
    const next = page.getByRole("button", { name: "Next slide" }).first();
    await next.scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: "Previous slide" }).first()).toBeDisabled();
    await expect(page.getByText("01 / 04")).toBeVisible();
    await next.click();
    await expect(page.getByText("02 / 04")).toBeVisible({ timeout: 4000 });
  });

  test("sem overflow horizontal", async ({ page }) => {
    await open(page);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });
});

test.describe("Syntropic — demonstração de diagnóstico (estudo)", () => {
  for (const width of [360, 768, 1440]) {
    test(`arte inteira 1:1, sem filtro e sem rolagem horizontal em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, "/");
      const sec = page.locator("#diagnostico");
      await sec.scrollIntoViewIfNeeded();
      await expect(sec.getByRole("heading", { level: 2 })).toHaveText("Clareza para decidir o próximo passo.");
      await expect(sec.getByText(/estudo em revisão/)).toBeVisible();
      const img = sec.locator("img");
      await expect(img).toHaveAttribute("width", "1254");
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1254);
      const r = await img.evaluate((el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el); return { w: b.width, h: b.height, l: b.left, rt: b.right, fit: cs.objectFit, filter: cs.filter, blend: cs.mixBlendMode, transform: cs.transform }; });
      expect(Math.abs(r.w - r.h)).toBeLessThan(1);
      expect(r.l).toBeGreaterThanOrEqual(0);
      expect(r.rt).toBeLessThanOrEqual(width);
      expect([r.fit, r.filter, r.blend, r.transform]).toEqual(["contain", "none", "normal", "none"]);
      const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth, [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5).slice(0, 4).map((e) => e.tagName + "." + String(e.className).slice(0, 50))]);
      expect(sw[0], JSON.stringify(sw)).toBeLessThanOrEqual(sw[1] as number);
      const h2 = await sec.locator("h2").evaluate((el) => { const cs = getComputedStyle(el); return [cs.fontFamily.split(",")[0], cs.fontWeight, cs.fontStyle]; });
      expect(h2).toEqual(["Newsreader", "500", "normal"]);
    });
  }
});
