// Verificação de ponta a ponta no navegador.
// Uso: npm run build && npx vite preview --port 4173  (em outro terminal)
//      npm run test:browser
// Variáveis opcionais: BASE_URL, BROWSER_CHANNEL (ex.: msedge, chrome), BROWSER_PATH.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const root = (process.env.BASE_URL ?? "http://localhost:4173/Central-HUB/").replace(/\/?$/, "/");
const launch = process.env.BROWSER_PATH
  ? { executablePath: process.env.BROWSER_PATH }
  : { channel: process.env.BROWSER_CHANNEL ?? "msedge" };
const browser = await chromium.launch({ headless: true, ...launch });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
const go = (hash = "") => page.goto(root + (hash ? "#" + hash : ""));
const step = (name) => console.log("✓", name);

try {
  await go();
  await page.getByRole("heading", { name: "Interfaces que se movem no tempo certo." }).waitFor();
  assert.equal(await page.locator(".card").count(), 37);
  step("início com 37 componentes");

  // Laboratório de curvas
  await page.getByRole("radio", { name: /Linear/ }).first().click();
  assert.match(await page.locator(".lab-code code").innerText(), /cubic-bezier\(0, 0, 1, 1\)/);
  step("laboratório de curvas troca a curva");

  // Busca sem acento e caixa
  await page.getByRole("textbox", { name: "Pesquisar no catálogo" }).fill("SELECAO DESLIZANTE");
  assert.equal(await page.locator(".card").count(), 1);
  await page.getByRole("button", { name: "Limpar busca" }).click();
  step("busca");

  // Destaques
  await page.getByRole("tab", { name: "Destaques" }).click();
  assert.ok((await page.locator(".card").count()) < 37);
  await page.getByRole("tab", { name: "Todos" }).click();
  step("aba de destaques");

  // Favoritos persistem
  await page.getByRole("button", { name: "Favoritar Seleção deslizante", exact: true }).click();
  await page.reload();
  await go("/favoritos");
  await page.getByRole("heading", { name: "Favoritos", level: 1 }).waitFor();
  assert.equal(await page.locator(".card").count(), 1);
  step("favoritos persistem após recarregar");

  // Tema persiste
  await page.getByRole("button", { name: "Ativar tema claro" }).click();
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.getByRole("button", { name: "Ativar tema escuro" }).click();
  step("tema persiste");

  // Menus: clique, teclado e curva no código
  for (const id of ["selecao-deslizante", "elevacao-liquida", "icone-flutuante", "preenchimento-animado", "rotulo-expansivel", "bolha-flutuante"]) {
    await go("/componente/" + id);
    const frame = page.frameLocator(".stage iframe");
    await frame.locator(".menu").waitFor();
    await page.waitForTimeout(400); // deixa a prévia terminar de carregar e se encaixar
    await frame.getByRole("button", { name: "Perfil", exact: true }).click();
    assert.equal(await frame.getByRole("button", { name: "Perfil", exact: true }).getAttribute("aria-current"), "page");
    await frame.getByRole("button", { name: "Perfil", exact: true }).press("Home");
    assert.equal(await frame.getByRole("button", { name: "Início", exact: true }).getAttribute("aria-current"), "page");
    await page.getByRole("radio", { name: /Expressiva/ }).click();
    assert.match(await page.locator(".code pre").innerText(), /cubic-bezier\(0\.83, 0, 0\.17, 1\)/);
  }
  step("seis menus: clique, teclado e curva exportada");

  // Câmera lenta não altera o código
  await go("/componente/abas-deslizantes");
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: /Câmera lenta/ }).click();
  assert.match(await page.locator(".code pre").innerText(), /--speed:620ms/);
  const tabs = page.frameLocator(".stage iframe");
  await tabs.getByRole("tab", { name: "Equipe" }).click();
  assert.equal(await tabs.getByRole("tab", { name: "Equipe" }).getAttribute("aria-selected"), "true");
  step("câmera lenta e abas");

  // Prévias nunca maiores que o palco (sem barra de rolagem)
  for (const id of ["troca-de-telas", "gaveta-em-camadas", "cartao-para-pagina", "acordeao-expansivel"]) {
    await go("/componente/" + id);
    await page.waitForTimeout(300);
    const fr = await (await page.locator(".stage iframe").elementHandle()).contentFrame();
    assert.ok(await fr.evaluate(() => { const r = document.body.firstElementChild.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1; }), `${id} cabe no palco`);
  }
  step("prévias cabem no palco");

  // Rotas auxiliares
  await go("/configuracoes");
  await page.getByRole("heading", { name: "Configurações" }).waitFor();
  await go("/nao-existe");
  await page.getByRole("heading", { name: "Esta página não existe" }).waitFor();
  step("configurações e página inexistente");

  // Mobile
  await page.setViewportSize({ width: 375, height: 812 });
  await go();
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.locator(".sidebar.open").waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".sidebar.open").count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "sem rolagem horizontal no mobile");
  step("mobile");

  assert.deepEqual(errors, [], "sem erros de JavaScript");
  console.log("\nTudo certo.");
} finally {
  await browser.close();
}
