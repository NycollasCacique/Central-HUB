// Valida os 16 componentes modulares no navegador (teclado, estados e ausência de erros).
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
    console.log("✓", id);
  }
  assert.deepEqual(errors, [], "sem erros de JavaScript");
  console.log(`\n${ids.length} componentes validados.`);
} finally {
  await browser.close();
}
