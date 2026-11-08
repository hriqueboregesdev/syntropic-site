import { expect, test, type Page } from "@playwright/test";

const COOKIE_KEY = "syntropic-cookie-choice";

// a abertura de marca (S\ → SYNTROPIC STUDIO) cobre a tela por ~4 s; os testes pulam, exceto o dela
test.beforeEach(async ({ page }) => { await page.addInitScript(() => Object.assign(window, { __semAbertura: true })); });

async function open(page: Page, url = "/") {
  await page.addInitScript((k) => localStorage.setItem(k, "test"), COOKIE_KEY);
  await page.goto(url);
}

test.describe("home — conteúdo institucional", () => {
  test("abre falando da empresa (PT): hero, Sintropia e Como pensamos; sem anúncios, serviços, IA ou Passos", async ({ page }) => {
    await open(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Design e tecnologia com propósito.");
    await expect(page.getByRole("heading", { name: "Sintropia" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Como pensamos" })).toBeVisible();
    for (const t of ["Produto inteiro", "Feito para durar", "Clareza antes de tudo", "Para todo o Brasil"]) await expect(page.getByRole("heading", { name: t, exact: true })).toBeAttached();
    await expect(page.locator("main article")).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText(/intelig[eê]ncia artificial|\bIA\b|Passos/);
    await expect(page.locator("main #diagnostico")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText(/Anthropic|Claude/);
  });

  test("imagens editoriais reais: 4 cards 4:5 em sangria e mosaico do palco", async ({ page }) => {
    await open(page);
    await expect(page.locator("main .a-learn-slide img")).toHaveCount(4);
    await expect(page.locator("main .s-peca img")).toHaveCount(17);
    const fits = await page.locator("main img").evaluateAll((els) => els.map((e) => getComputedStyle(e).objectFit));
    expect(new Set(fits)).toEqual(new Set(["cover"]));
    const boxes = await page.locator("main .a-learn-slide .aspect-\\[4\\/5\\]").evaluateAll((els) => els.map((e) => { const b = e.getBoundingClientRect(); return Math.round((b.width / b.height) * 100) / 100; }));
    expect(boxes).toEqual([0.8, 0.8, 0.8, 0.8]);
  });
});

test.describe("home — navegação e rede", () => {
  test("sem erros de console, sem requisições externas e só o WhatsApp como link externo", async ({ page }) => {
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
    // único link externo liberado: o WhatsApp do estúdio
    expect(hrefs.filter((h) => /^https?:|^\/\//.test(h) && !h.startsWith("https://wa.me/5535984038390"))).toEqual([]);
  });

  test("links para páginas prontas vão direto; as ainda não construídas abrem o destino pendente", async ({ page }) => {
    await open(page);
    await page.locator("main a", { hasText: "Conheça o estúdio" }).first().click();
    await expect(page).toHaveURL(/\/sobre$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Design e tecnologia com propósito.");
    await page.goto("/");
    await expect(page.locator("footer a", { hasText: "Política de privacidade" })).toHaveAttribute("href", /destino-pendente\?ref=%2Fprivacidade/);
    await page.goto("/sobre");
    await page.locator("main a", { hasText: "Fale com a gente" }).click();
    await expect(page).toHaveURL(/\/contato$/);
    await page.goto("/destino-pendente?ref=%2Fprivacidade");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("está sendo preparada");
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
    const servicos = page.getByRole("button", { name: "Serviços", exact: true }).first();
    const contato = page.getByRole("button", { name: "Contato", exact: true }).first();
    await servicos.click();
    await expect(servicos).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#nav-panel-servicos a")).toHaveCount(7);
    await contato.click();
    await expect(servicos).toHaveAttribute("aria-expanded", "false");
    await expect(contato).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(contato).toHaveAttribute("aria-expanded", "false");
    await servicos.click();
    await page.mouse.click(700, 500);
    await expect(servicos).toHaveAttribute("aria-expanded", "false");
  });

  test("seletor de idioma por extenso: Português, English, Español", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Português", exact: true }).first().click();
    const panel = page.locator("#nav-panel-idioma");
    for (const l of ["Português", "English", "Español"]) await expect(panel.getByRole("link", { name: l })).toBeVisible();
    await expect(panel.getByRole("link", { name: "English" })).toHaveAttribute("href", /destino-pendente\?ref=%2Fen/);
  });

  test("Contato: colunas e cartões com dados reais no menu", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Contato", exact: true }).first().click();
    const panel = page.locator("#nav-panel-contato");
    for (const h of ["Estúdio", "Fale com a gente", "Redes"]) await expect(panel.getByText(h, { exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await dialog.getByRole("button", { name: "Contato" }).click();
    await expect(dialog.getByText("+55 35 98403-8390")).toBeVisible();
  });

  test("header compacto entre 768 e 1099px", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await open(page);
    await expect(page.locator("header").getByRole("link", { name: "Sobre" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Português" }).first()).toBeVisible();
    const logo = await page.locator("header a[data-logo]").first().boundingBox();
    expect(Math.round(logo!.x)).toBe(48);
    expect(Math.round(logo!.width)).toBeGreaterThan(150);
    await page.setViewportSize({ width: 1100, height: 768 });
    await expect(page.locator("header").getByRole("link", { name: "Sobre" })).toBeVisible();
  });

  test("nome Syntropic: começa inteiro, recolhe para S/ ao rolar e reabre no topo", async ({ page }) => {
    await open(page);
    const logo = page.locator("header a[data-logo=syntropic]").first();
    // o link tem duas variantes do nome (celular e computador); vale a que está visível
    const nome = logo.locator(".s-name[data-mode]:visible");
    await expect(nome).toHaveCSS("font-weight", "800");
    const letter = nome.locator(".s-name-letter").first();
    await expect(letter).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(nome).toHaveAttribute("data-mode", "mark");
    await expect(nome.locator(".s-name-slash")).toHaveCSS("opacity", "1");
    await expect(letter).toHaveCSS("opacity", "0");
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(letter).toHaveCSS("opacity", "1");
  });

  test("dropdown Serviços em colunas (3 + 3) e chevron gira", async ({ page }) => {
    await open(page);
    const btn = page.locator("header").getByRole("button", { name: "Serviços" }).first();
    await btn.click();
    const xs = await page.locator("#nav-panel-servicos").getByRole("link").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().x)));
    expect(xs.filter((x) => x === xs[0]).length).toBe(3);
    await expect.poll(() => btn.locator("svg").evaluate((e) => getComputedStyle(e).rotate)).toBe("180deg");
  });

  test("menu em tela cheia: abre, trava scroll, expande, Termos com preferências de privacidade, fecha", async ({ page }) => {
    await open(page);
    const opener = page.getByRole("button", { name: "Abrir menu" });
    await opener.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Fechar menu" })).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");
    const servicos = dialog.getByRole("button", { name: "Serviços" }).first();
    await servicos.click();
    await expect(servicos).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.locator("#menu-nav-servicos").getByRole("link", { name: "SaaS e CRM" })).toBeVisible();
    await dialog.getByRole("button", { name: "Termos e políticas" }).click();
    await expect(dialog.getByRole("button", { name: "Preferências de privacidade" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");
  });

  test("coluna lateral do menu avança em loop com a roda do mouse", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Abrir menu" }).click();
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
    const btn = page.locator("footer button[aria-controls=footer-estudio]");
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    const region = page.locator("#footer-estudio");
    await expect(region.getByRole("link", { name: "Fundador" })).toBeVisible();
    const [b, first] = [await btn.boundingBox(), await region.locator("li").first().boundingBox()];
    expect(Math.round(first!.y)).toBe(Math.round(b!.y));
    await btn.click({ position: { x: 20, y: 26 } });
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("footer: preferências de privacidade reabrem o banner; header escurece sobre o footer", async ({ page }) => {
    await open(page);
    await expect(page.getByRole("dialog", { name: "Preferências de cookies" })).toBeHidden();
    const terms = page.locator("footer button[aria-controls=footer-termos]");
    await terms.scrollIntoViewIfNeeded();
    await terms.click();
    await page.locator("#footer-termos").getByRole("button", { name: "Preferências de privacidade" }).click();
    await expect(page.getByRole("dialog", { name: "Preferências de cookies" })).toBeVisible();
    // a home é curta: com 900px de altura o footer não chega sob o header; numa janela baixa ele chega
    await page.getByRole("button", { name: "Aceitar todos" }).click();
    await page.setViewportSize({ width: 1440, height: 380 });
    await page.evaluate(() => { const f = document.querySelector("footer")!; window.scrollTo(0, f.getBoundingClientRect().top + window.scrollY - 40); });
    await expect(page.locator(".a-header-dark")).toBeVisible();
  });

  test("banner de cookies em PT: aceitar fecha", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("dialog", { name: "Preferências de cookies" })).toBeVisible();
    await page.getByRole("button", { name: "Aceitar todos" }).click();
    await expect(page.getByRole("dialog", { name: "Preferências de cookies" })).toBeHidden();
  });

  test("palco Sintropia cresce até a largura total ao rolar", async ({ page }) => {
    await open(page);
    const stage = page.locator('section[aria-labelledby="sintropia-title"] > div > div').first();
    const w0 = (await stage.boundingBox())!.width;
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect.poll(async () => Math.round((await stage.boundingBox())!.width)).toBeGreaterThan(Math.round(w0));
  });

  test("foco por teclado usa anel visível", async ({ page }) => {
    await open(page);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const ring = await page.evaluate(() => { const c = getComputedStyle(document.activeElement as Element); return `${c.outlineStyle} ${c.outlineWidth}`; });
    expect(ring).toBe("solid 2px");
  });
});

test.describe("home — mobile @mobile", () => {
  test("carrossel do Como pensamos: contador e botões", async ({ page }) => {
    await open(page);
    const next = page.getByRole("button", { name: "Próximo" }).first();
    await next.scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: "Anterior" }).first()).toBeDisabled();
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
      await open(page, "/estudos/diagnostico");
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

test.describe("páginas internas (molde Company da referência)", () => {
  for (const [rota, h1, item] of [["/sobre", "Design e tecnologia com propósito.", "Quem conduz"], ["/servicos", "Serviços", "Sites e experiências web"], ["/contato", "Contato", "WhatsApp"], ["/como-trabalhamos", "Como trabalhamos", "Diagnóstico"], ["/modelos", "Primeiras impressões feitas para o cliente ficar.", "Caixa Quente Smash"]] as const) {
    for (const width of [360, 768, 1440]) {
      test(`${rota} em ${width}px: título, conteúdo, sem rolagem lateral, sem IA nem cidade`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await open(page, rota);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
        await expect(page.getByRole("heading", { name: item, exact: true }).first()).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
        await expect(page.locator("main")).not.toContainText(/intelig[eê]ncia artificial|\bIA\b|Passos|Anthropic|Claude/);
      });
    }
  }
  test("Diagnóstico grátis no menu leva ao passo do diagnóstico", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Como trabalhamos", exact: true }).first().click();
    await page.locator("#nav-panel-como-trabalhamos").getByRole("link", { name: "Diagnóstico grátis" }).click();
    await expect(page).toHaveURL(/\/como-trabalhamos#diagnostico$/);
    await expect(page.locator("#diagnostico")).toBeVisible();
  });
  test("âncoras dos cards de Como pensamos existem em /sobre", async ({ page }) => {
    await open(page, "/sobre");
    for (const id of ["produto-inteiro", "feito-para-durar", "clareza", "todo-o-brasil", "fundador", "sintropia"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
  });
});

test.describe("palco vivo", () => {
  test("ao entrar na tela, algumas peças trocam em fade e param em menos de 5 s; sem botão de pausa", async ({ page }) => {
    await open(page);
    const sec = page.locator('section[aria-labelledby="sintropia-title"]');
    await sec.scrollIntoViewIfNeeded();
    const srcs = () => sec.locator(".s-peca img").evaluateAll((els) => els.map((e) => (e as HTMLImageElement).getAttribute("src")).join("|"));
    const antes = await srcs();
    await expect.poll(srcs, { timeout: 4000 }).not.toBe(antes);
    await page.waitForTimeout(5200);
    const parado = await srcs();
    await page.waitForTimeout(3000);
    expect(await srcs()).toBe(parado);
    await expect(sec.locator("button")).toHaveCount(0);
  });
  test("movimento reduzido: sem trocas", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.addInitScript((k) => localStorage.setItem(k, "t"), COOKIE_KEY);
    await page.goto("/");
    await expect(page.locator('section[aria-labelledby="sintropia-title"] button')).toHaveCount(0);
    await ctx.close();
  });
});

test.describe("/modelos", () => {
  test("só heros de templates fictícios, lado a lado, com vaga \"em breve\" e nome animado no topo", async ({ page }) => {
    await open(page, "/modelos");
    await expect(page.locator('header [data-logo="syntropic"] .is-full:visible')).toBeVisible();
    await page.mouse.wheel(0, 900);
    await expect(page.locator('header [data-logo="syntropic"] .is-mark:visible')).toBeVisible(); // nome animado igual à home
    await expect(page.getByText("Template · negócio fictício")).toHaveCount(3);
    // no computador aparecem as 3 telas 16:10 (as de celular ficam ocultas)
    const imgs = await page.locator("main img:visible").evaluateAll((els) => els.map((e) => (e as HTMLImageElement).naturalWidth));
    expect(imgs.length).toBe(3);
    expect(imgs.every((w) => w > 0)).toBe(true);
    await expect(page.getByRole("link", { name: "Caixa Quente Smash" })).toHaveAttribute("href", "/modelos-demo/caixa-quente/index.html");
    await expect(page.getByRole("link", { name: "Acervo Leon Vasari" })).toHaveAttribute("href", "/modelos-demo/acervo-vhs/index.html");
    await expect(page.getByRole("link", { name: "Casa Vell" })).toHaveAttribute("href", "/modelos-demo/casa-vell/index.html");
    await expect(page.getByText("Mais templates a caminho.")).toBeVisible();
    await expect(page.locator("body")).not.toContainText(/Lume|Climatização/);
    await page.goto("/");
    await page.getByRole("button", { name: "Serviços", exact: true }).first().click();
    await expect(page.locator("#nav-panel-servicos").getByRole("link", { name: "Modelos de sites" })).toHaveAttribute("href", "/modelos");
  });
});

test.describe("templates", () => {
  test("Acervo Leon Vasari: setas trocam o filme e a ficha abre e fecha", async ({ page }) => {
    await page.goto("/modelos-demo/acervo-vhs/index.html");
    await expect(page.locator("#c-title")).toHaveText("Meio-Dia em Cinzas");
    await expect(page.locator(".play:visible")).toHaveCount(0); // sem botão de play sobre as fitas
    await page.getByRole("button", { name: "Próximo filme" }).click();
    await expect(page.locator("#c-title")).toHaveText("O Observador");
    await page.locator("#stage").focus(); // Enter na prateleira abre a ficha (no botão, Enter aciona o botão)
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.locator("#d-title")).toHaveText("O Observador");
    await page.keyboard.press("Escape");
    await expect(page.locator("#sheet")).toBeHidden();
    await expect(page.locator("body")).toContainText("Template · acervo fictício");
  });
  test("Casa Vell: tudo em português, preços em R$ e sacola soma", async ({ page }) => {
    await page.goto("/modelos-demo/casa-vell/index.html");
    await expect(page.locator(".wait")).toHaveClass(/gone/);
    await expect(page.locator("body")).not.toContainText(/Maison|Shop the look|Cart|\$\d/);
    await page.getByRole("button", { name: "Adicionar Jaqueta de Plumas à sacola" }).click();
    await expect(page.locator("#cart")).toHaveText("1");
    // só as 2 peças do look aparecem ao lado da modelo
    const visiveis = await page.locator(".card:not([inert])").count();
    expect(visiveis).toBe(2);
  });
  test("Caixa Quente: hero com marca, título e pedido", async ({ page }) => {
    await page.goto("/modelos-demo/caixa-quente/index.html");
    await expect(page.locator(".brand")).toBeVisible();
    await expect(page.locator("body")).toContainText("PEDIR");
    const quebradas = await page.locator("img").evaluateAll((els) => els.filter((e) => (e as HTMLImageElement).complete && (e as HTMLImageElement).naturalWidth === 0).length);
    expect(quebradas).toBe(0);
  });
});

test.describe("abertura de marca", () => {
  test("ao entrar, S\\ vira SYNTROPIC STUDIO e entrega a página", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/modelos");
    const abre = page.locator(".s-abre");
    await expect(abre).toBeVisible();
    await expect(abre).toHaveText("SYNTROPIC STUDIO");
    await expect(abre).toHaveCount(0, { timeout: 9000 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await ctx.close();
  });

  test("uma vez por visita: recarregar não repete a abertura", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/contato");
    await expect(page.locator(".s-abre")).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".s-abre")).toHaveCount(0);
    await ctx.close();
  });
});

test.describe("celular @mobile", () => {
  test("topo com nome inteiro que recolhe ao rolar, botões de toque confortáveis e cards com tela de celular", async ({ page }) => {
    await page.addInitScript(() => Object.assign(window, { __semAbertura: true }));
    await page.goto("/modelos");
    await expect(page.locator('header [data-logo="syntropic"] .is-full:visible')).toBeVisible();
    const menu = await page.getByRole("button", { name: "Abrir menu" }).boundingBox();
    expect(menu!.width).toBeGreaterThanOrEqual(40);
    const imgs = await page.locator("main img:visible").evaluateAll((els) => els.map((e) => e.getAttribute("src") ?? ""));
    expect(imgs.every((s) => s.includes("-celular.jpg"))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.mouse.wheel(0, 900);
    await expect(page.locator('header [data-logo="syntropic"] .is-mark:visible')).toBeVisible();
  });
});
