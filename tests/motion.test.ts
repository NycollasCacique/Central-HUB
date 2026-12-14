import { describe, it, expect } from "vitest";
import { animations } from "../src/modules/animations";
import { readableOn } from "../src/modules/animations/generate";
import { catalog, easingCss, easings, settingsFor, activeCategories, categoryCount, upcomingCategories } from "../src/registry/catalog";
import { generate } from "../src/utils/generate";
import { bezierEasing } from "../src/utils/bezier";

const loops = ["pontos-saltitantes", "barra-deslizante", "carregamento-giratorio", "carregamento-conico"];

describe("Movimento", () => {
  it("animações em loop têm ritmo calmo (pelo menos 1 segundo por ciclo)", () => {
    for (const id of loops) {
      const entry = catalog.find((e) => e.id === id)!;
      expect(settingsFor(entry).speed, id).toBeGreaterThanOrEqual(1000);
    }
  });
  it("nenhuma transição padrão fica abaixo de 500 ms", () => {
    for (const entry of catalog) expect(settingsFor(entry).speed, entry.id).toBeGreaterThanOrEqual(500);
  });
  it("leva a curva escolhida para o código exportado", () => {
    const entry = catalog.find((e) => e.id === "abas-deslizantes")!;
    const css = generate(entry.variant, { ...settingsFor(entry), easing: "elastica" }).CSS;
    expect(css).toContain(`--ease:${easingCss("elastica")}`);
    const menu = catalog.find((e) => e.id === "bolha-flutuante")!;
    expect(generate(menu.variant, { ...settingsFor(menu), easing: "expressiva" }).CSS).toContain(easingCss("expressiva"));
  });
  it("resolve curvas como o navegador", () => {
    const linear = bezierEasing(easings.linear.bezier);
    expect(linear(0.3)).toBeCloseTo(0.3, 3);
    const elastic = bezierEasing(easings.elastica.bezier);
    const peak = Math.max(...Array.from({ length: 101 }, (_, i) => elastic(i / 100)));
    expect(peak).toBeGreaterThan(1);
    expect(elastic(1)).toBe(1);
  });
});

describe("Catálogo", () => {
  it("acordeão e expansão vertical são componentes diferentes", () => {
    const a = animations.find((m) => m.id === "acordeao-expansivel")!;
    const b = animations.find((m) => m.id === "expansao-vertical")!;
    expect(a.html).not.toBe(b.html);
    expect(a.css).not.toBe(b.css);
  });
  it("tags são palavras úteis, não sobras de frase", () => {
    const junk = ["com", "que", "e", "de", "um", "por", "todo", "normal,"];
    for (const e of catalog) for (const t of e.tags) expect(junk, `${e.id}: ${t}`).not.toContain(t.toLowerCase());
  });
  it("nenhuma categoria fica vazia", () => {
    expect(upcomingCategories).toHaveLength(0);
  });
  it("só mostra categorias com componentes na navegação", () => {
    expect(activeCategories.length).toBeGreaterThan(0);
    activeCategories.forEach(([id]) => expect(categoryCount(id)).toBeGreaterThan(0));
  });
  it("texto sobre a cor principal mantém contraste", () => {
    expect(readableOn("#ffc94d")).toBe("#16142a");
    expect(readableOn("#3b1f8f")).toBe("#ffffff");
  });
  it("todos os componentes geram documento autônomo com os próprios padrões", () => {
    for (const entry of catalog) {
      const doc = generate(entry.variant, settingsFor(entry))["Código completo"];
      expect(doc.startsWith("<!doctype html>"), entry.id).toBe(true);
      // Valores faltando em CSS ou HTML (o JS pode comparar com undefined legitimamente).
      expect(doc, entry.id).not.toMatch(/[:(]\s?undefined|undefined(px|ms|%|s\b)|>undefined<|="undefined"/);
      expect(doc, entry.id).not.toMatch(/NaN/);
    }
  });
});
