// Valida os componentes modulares no navegador (teclado, estados e ausência de erros).
// Uso: com `npx vite preview --port 4173` rodando, execute `node scripts/verify-animations.mjs`.
// Variáveis opcionais: BASE_URL, BROWSER_CHANNEL (ex.: msedge, chrome), BROWSER_PATH.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";

const dir = "src/modules/animations";
const ids = fs
  .readdirSync(dir)
  .filter((n) => !["index.ts", "types.ts", "generate.ts"].includes(n))
  .map((n) => /id:\s*"([^"]+)"/.exec(fs.readFileSync(`${dir}/${n}`, "utf8"))[1]);
const root = (process.env.BASE_URL ?? "http://localhost:4173/Central-HUB/").replace(/\/?$/, "/");
const launch = process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : { channel: process.env.BROWSER_CHANNEL ?? "msedge" };
const browser = await chromium.launch({ headless: true, ...launch });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

try {
  for (const id of ids) {
    await page.goto(`${root}#/componente/${id}`);
    const frame = page.frameLocator(".stage iframe");
    await frame.locator(".hub-demo").waitFor();
    await page.waitForTimeout(400); // deixa a prévia terminar de carregar e se encaixar
    if (id === "menu-hamburguer") {
      const b = frame.getByRole("button");
      await b.focus();
      await b.press("Enter");
      assert.equal(await b.getAttribute("aria-expanded"), "true");
      await b.press("Space");
      assert.equal(await b.getAttribute("aria-expanded"), "false");
    }
    if (id === "abas-deslizantes") {
      const tabs = frame.getByRole("tab");
      await tabs.first().focus();
      await tabs.first().press("End");
      assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
      await page.waitForTimeout(900);
      const gap = await frame.locator(".marker").evaluate((el) => Math.abs(el.getBoundingClientRect().width - el.parentElement.querySelector("[aria-selected=true]").getBoundingClientRect().width));
      assert.ok(gap < 1, "marcador acompanha a aba");
    }
    if (id === "acordeao-expansivel") {
      const second = frame.getByRole("button", { name: /trocar o tamanho/ });
      await second.click();
      assert.equal(await second.getAttribute("aria-expanded"), "true");
      assert.equal(await frame.getByRole("button", { name: /prazo de entrega/ }).getAttribute("aria-expanded"), "false", "só um aberto por vez");
    }
    if (id === "expansao-vertical") {
      await frame.getByRole("button", { name: "Ver detalhes" }).click();
      await frame.getByRole("button", { name: "Ocultar detalhes" }).waitFor();
    }
    if (id === "botao-confirmacao") {
      await frame.locator(".confirm").click();
      await frame.locator('.confirm[data-state="done"]').waitFor({ timeout: 4000 });
      await frame.getByRole("button", { name: "Reiniciar" }).click();
      assert.equal(await frame.locator(".confirm").getAttribute("data-state"), "idle");
    }
    if (id === "balanco-recusa") {
      await frame.getByRole("button", { name: "Entrar" }).click();
      assert.equal(await frame.locator(".login").getAttribute("data-error"), "true");
    }
    if (id === "progresso-circular") {
      await page.getByRole("slider", { name: "Percentual" }).fill("30");
      await frame.locator('[aria-valuenow="30"]').waitFor();
    }
    if (id === "barra-lateral-recolhivel") {
      await frame.getByRole("button", { name: "Recolher" }).click();
      await page.waitForTimeout(900);
      assert.ok((await frame.locator(".side").evaluate((el) => el.offsetWidth)) < 90, "barra recolhida");
    }
    if (id === "gaveta-em-camadas") {
      await frame.getByRole("button", { name: "Abrir menu" }).click();
      assert.equal(await frame.locator(".phone").getAttribute("data-open"), "true");
      await frame.locator(".d-it").first().press("Escape");
      assert.equal(await frame.locator(".phone").getAttribute("data-open"), "false");
    }
    if (id === "cartao-que-vira") {
      await frame.getByRole("button", { name: "Ver o que inclui" }).click();
      assert.equal(await frame.locator(".flip").getAttribute("data-flipped"), "true");
    }
    if (id === "rotulo-flutuante") {
      await frame.getByLabel("E-mail").fill("ana@empresa.com.br");
      assert.equal(await frame.locator("[data-valid]").getAttribute("data-valid"), "true");
    }
    if (id === "interruptor-elastico") {
      const sw = frame.getByRole("switch", { name: /Modo foco/ });
      await sw.press("Space");
      assert.equal(await sw.getAttribute("aria-checked"), "true");
    }
    if (id === "lista-de-tarefas") {
      await frame.getByText("Responder o cliente").click();
      assert.equal(await frame.locator(".count").innerText(), "2 de 3");
    }
    if (id === "troca-de-telas") {
      await frame.getByRole("button", { name: /Marcos/ }).click();
      assert.equal(await frame.locator(".who").innerText(), "Marcos");
      await frame.getByRole("button", { name: "Voltar" }).click();
      assert.equal(await frame.locator(".phone").getAttribute("data-view"), "a");
    }
    if (id === "cartao-para-pagina") {
      await frame.getByRole("button", { name: "Lisboa" }).click();
      await frame.locator(".detail.shown").waitFor();
      await frame.getByRole("button", { name: "Voltar" }).click();
      await frame.locator(".detail[hidden]").waitFor({ state: "attached" });
    }
    if (id === "notificacoes-empilhadas") {
      await frame.getByRole("button", { name: "Mostrar aviso" }).click();
      await page.waitForTimeout(200);
      assert.ok((await frame.locator(".toast").count()) >= 2);
    }
    if (id === "texto-rotativo") {
      await page.waitForTimeout(3000);
      assert.ok((await frame.locator(".slot .w").first().innerText()).length > 0);
    }
    console.log("✓", id);
  }
  assert.deepEqual(errors, [], "sem erros de JavaScript");
  console.log(`\n${ids.length} componentes validados.`);
} finally {
  await browser.close();
}
