import { expect, test, type Page } from "@playwright/test";

/**
 * Testes do site novo (19/11/2026). Substituem os do site antigo (home institucional, palco Sintropia, diagnóstico,
 * templates antigos), que testavam páginas e peças que não existem mais. Rodam no site exportado, servido pelo Worker.
 */
const PAGINAS = ["/", "/servicos", "/servicos/site", "/servicos/perfil-no-google", "/servicos/whatsapp-business", "/quanto-custa-um-site", "/criacao-de-sites-em-passos-mg", "/modelos", "/como-trabalhamos", "/sobre", "/contato", "/briefing", "/privacidade", "/termos", "/acessibilidade", "/seguranca"];

async function semRolagemLateral(page: Page) {
  const r = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
  expect(r.w).toBeLessThanOrEqual(r.c + 1);
}

test.describe("todas as páginas", () => {
  for (const rota of PAGINAS) {
    for (const largura of [390, 1280]) {
      test(`${rota} em ${largura}px: um título, sem erros e sem rolagem lateral`, async ({ page }) => {
        const erros: string[] = [];
        page.on("pageerror", (e) => erros.push(e.message));
        page.on("console", (m) => { if (m.type() === "error" && !/api\/briefing/.test(m.text())) erros.push(m.text()); });
        await page.setViewportSize({ width: largura, height: 900 });
        await page.goto(rota, { waitUntil: "networkidle" });
        await expect(page.locator("h1")).toHaveCount(1);
        await semRolagemLateral(page);
        expect(erros).toEqual([]);
      });
    }
  }

  test("textos proibidos não aparecem (prazo em dias, uma pessoa só, diagnóstico)", async ({ page }) => {
    for (const rota of PAGINAS) {
      await page.goto(rota, { waitUntil: "networkidle" });
      const t = await page.locator("main").innerText();
      expect(t, rota).not.toMatch(/\d+\s*dias úteis/i);
      expect(t, rota).not.toMatch(/um responsável pelo projeto|uma pessoa cuida|quem conversa com você é quem faz|sem intermediários/i);
      expect(t, rota).not.toMatch(/diagnóstico/i);
    }
  });

  test("a página antiga de negócios locais leva para Serviço", async ({ request }) => {
    const r = await request.get("/negocios-locais", { maxRedirects: 0 });
    expect(r.status()).toBe(301);
    expect(r.headers().location).toMatch(/\/servicos$/);
  });
});

test.describe("botões", () => {
  test("nenhum botão fica preto ao passar o mouse", async ({ page }) => {
    for (const rota of ["/servicos", "/privacidade", "/contato"]) {
      await page.goto(rota, { waitUntil: "networkidle" });
      const botoes = page.locator("a.sn-botao:visible, .ct-canal:visible");
      const n = await botoes.count();
      for (let i = 0; i < n; i++) {
        const b = botoes.nth(i);
        await b.scrollIntoViewIfNeeded();
        await b.hover();
        await page.waitForTimeout(260);
        const fundo = await b.evaluate((el) => getComputedStyle(el).backgroundColor);
        const [r, g, bl] = (fundo.match(/\d+/g) ?? ["255", "255", "255"]).map(Number);
        expect(r + g + bl, `${rota} botão ${i}: ${fundo}`).toBeGreaterThan(90);
      }
    }
  });
});

test.describe("cores e cabeçalho", () => {
  test("nenhum verde no site (regra do Henrique)", async ({ page }) => {
    for (const rota of PAGINAS) {
      await page.goto(rota, { waitUntil: "networkidle" });
      const verdes = await page.evaluate(() => [...document.querySelectorAll("body *")].flatMap((el) => {
        const s = getComputedStyle(el);
        return [s.color, s.backgroundColor].filter((c) => { const [r, g, b, a = 1] = (c.match(/[\d.]+/g) ?? []).map(Number); return a > 0.3 && g > r + 40 && g > b + 25; }).map((c) => `${el.tagName}.${el.className} ${c}`);
      }));
      expect(verdes, rota).toEqual([]);
    }
  });

  test("abrir um menu do cabeçalho desfoca a página e clicar fora fecha", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("button.a-pill", { hasText: "Serviço" }).click();
    const veu = page.locator("body > .v6-veu");
    await expect(veu).toHaveCount(1);
    expect(await veu.evaluate((el) => getComputedStyle(el).backdropFilter)).toContain("blur");
    await page.mouse.click(640, 700);
    await expect(veu).toHaveCount(0);
  });

  test("título da aba: nome da página e da empresa, todos diferentes", async ({ page }) => {
    const vistos = new Set<string>();
    for (const rota of PAGINAS) {
      await page.goto(rota, { waitUntil: "domcontentloaded" });
      const titulo = await page.title();
      expect(titulo, rota).toMatch(/Syntropic Studio/);
      if (!rota.startsWith("/briefing")) { expect(vistos.has(titulo), `${rota}: ${titulo}`).toBe(false); vistos.add(titulo); }
    }
  });
});

test.describe("preços e plano", () => {
  test("monte o seu plano: pacotes, avulsos, assistência só com site e links prontos", async ({ page }) => {
    await page.goto("/servicos#precos", { waitUntil: "networkidle" });
    const total = page.locator("[data-plano-total]");
    await expect(total).toHaveText("R$ 1.490");
    await page.locator(".sn-preco-pacote", { hasText: "Completo" }).click();
    await expect(total).toHaveText("R$ 2.690");
    await page.locator("label.sn-preco-servico", { hasText: "Site" }).first().click();
    await expect(total).toHaveText("R$ 1.880");
    await expect(page.locator('input[name="mensal"]')).toBeDisabled();
    await expect(page.locator("[data-plano-briefing]")).toHaveAttribute("href", /servicos=google%2Cwhatsapp/);
    await expect(page.locator("[data-plano-whats]")).toHaveAttribute("href", /wa\.me\/5535984038390\?text=/);
  });

  test("briefing: o plano chega pelo endereço, mostra só os passos escolhidos e gera o contrato certo", async ({ page }) => {
    await page.goto("/briefing/preencher?servicos=google,whatsapp&pagamento=entrada", { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("#p-tot")).toHaveText("8");
    const preencher = async () => {
      for (const [sel, v] of [["#empresa", "Clínica Sorriso"], ["#oquee", "Odontologia"], ["#whats", "35999990000"], ["#resp_nome", "Maria da Silva"], ["#c_doc", "52998224725"], ["#c_end", "Rua A, 100, Centro"], ["#c_cidade", "Passos/MG"]]) {
        const el = page.locator(sel);
        if (await el.isVisible()) await el.fill(v);
      }
    };
    const nomes: string[] = [];
    for (let i = 0; i < 10; i++) {
      nomes.push(await page.locator("#p-nome").innerText());
      await preencher();
      if (await page.locator("#avancar").isHidden()) break;
      await page.locator("#avancar").click();
    }
    expect(nomes).toEqual(["Seu plano", "Sobre a empresa", "Contato", "Perfil no Google", "WhatsApp Business", "O que não fazer", "Seus dados", "Contrato"]);
    const contrato = page.locator("#contrato");
    await expect(contrato).toContainText("Perfil no Google");
    await expect(contrato).toContainText("WhatsApp Business");
    await expect(contrato).toContainText("R$ 1.880,00");
    await expect(contrato).toContainText("duas parcelas");
  });
});

test.describe("contato", () => {
  test("monte a sua mensagem: o balão e o link do WhatsApp mudam juntos", async ({ page }) => {
    await page.goto("/contato", { waitUntil: "networkidle" });
    await page.locator("label.ct-chip", { hasText: "Aparecer no Google" }).click();
    await page.locator("label.ct-chip", { hasText: "Saúde" }).click();
    await page.waitForTimeout(700);
    const texto = "Olá! Tenho uma empresa da área da saúde e quero aparecer melhor no Google.";
    await expect(page.locator("[data-mensagem-texto]")).toHaveText(texto);
    const href = await page.locator("[data-mensagem-link]").getAttribute("href");
    expect(decodeURIComponent(href?.split("text=")[1] ?? "")).toBe(texto);
  });
});

test.describe("rodapé", () => {
  test("cada link do rodapé abre a página e a seção certas", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const links = await page.locator("footer a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const href of links) {
      await page.goto("about:blank"); // sem isso, um link com # na mesma página não recarrega e não devolve resposta
      const r = await page.goto(href, { waitUntil: "domcontentloaded" });
      expect(r?.status(), href).toBe(200);
      const ancora = href.split("#")[1];
      if (ancora) await expect(page.locator(`[id="${ancora}"]`), href).toHaveCount(1);
    }
  });
});

test.describe("briefing no celular", () => {
  test("o voltar do celular volta um passo, sem sair do formulário", async ({ page }) => {
    await page.goto("/briefing/preencher?servicos=site", { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await page.click("#avancar");
    await page.fill("#empresa", "Empresa Teste");
    await page.fill("#oquee", "Teste");
    await page.click("#avancar");
    await expect(page.locator("#p-num")).toHaveText("3");
    await page.goBack();
    await expect(page.locator("#p-num")).toHaveText("2");
    await expect(page).toHaveURL(/\/briefing\/preencher/);
    await page.click("#voltar");
    await expect(page.locator("#p-num")).toHaveText("1");
  });

  test("em 360px os preços do plano cabem nos cartões", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/briefing/preencher?servicos=site", { waitUntil: "networkidle" });
    const fora = await page.evaluate(() => [...document.querySelectorAll(".opcao .op-topo b")].filter((b) => {
      const c = b.closest(".opcao")!.getBoundingClientRect(); const r = b.getBoundingClientRect();
      return r.right > c.right + 0.5;
    }).length);
    expect(fora).toBe(0);
  });
});
