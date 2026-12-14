import { STAGE, easingCss, type Settings, type Variant } from "../registry/catalog";
import { animations } from "../modules/animations";
import { generateAnimation, readableOn } from "../modules/animations/generate";

const paths = [
  "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z",
  "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  "M12 21S2 15 2 8a5 5 0 0 1 10-2A5 5 0 0 1 22 8c0 7-10 13-10 13",
  "M4 4h16v13H8l-4 4ZM8 8h8M8 12h5",
  "M20 21v-2a7 7 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
];
const labels = ["Início", "Explorar", "Favoritos", "Mensagens", "Perfil"];

/** Quanto cada variante estica o indicador no meio do caminho. */
const stretch: Record<string, [number, number]> = {
  slide: [1.14, 0.94],
  bubble: [1.4, 0.78],
  liquid: [1.22, 0.9],
};

export function generate(variant: Variant, s: Settings): Record<string, string> {
  if (animations.some((m) => m.id === variant)) return generateAnimation(variant, s);
  const r = Math.max(0, s.radius - 8);
  const html = `<nav class="menu ${variant}" aria-label="Navegação principal"><span class="indicator" aria-hidden="true"></span>${labels
    .slice(0, s.count)
    .map(
      (label, i) =>
        `<button type="button" class="item${i === 0 ? " active" : ""}" aria-label="${label}" aria-current="${i === 0 ? "page" : "false"}"><span class="icon"><svg width="${s.iconSize}" height="${s.iconSize}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg></span><span class="label">${label}</span></button>`,
    )
    .join("")}</nav>`;
  const css = `* { box-sizing: border-box; }
html { background: ${STAGE}; color-scheme: dark; scrollbar-width: thin; scrollbar-color: #ffffff26 transparent; }
body { margin: 0; min-height: 100vh; display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; padding: 40px 12px 28px; background: transparent; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
.menu { --primary: ${s.primary}; --secondary: ${s.secondary}; --on-primary: ${readableOn(s.primary)}; --icons: ${s.icons}; --bar: ${s.background}; --stage: ${STAGE}; --speed: ${s.speed}ms; --ease: ${easingCss(s.easing)}; --lift: ${s.intensity}px; --i: 0; --slot: calc((100% - 16px) / ${s.count}); position: relative; isolation: isolate; display: flex; align-items: center; width: ${s.width}px; max-width: 100%; height: 72px; padding: 8px; border-radius: ${s.radius}px; background: var(--bar); box-shadow: inset 0 1px 0 #ffffff12, 0 18px 40px -12px #00000080; }
.item { position: relative; flex: 1; min-width: 0; height: 56px; padding: 0; border: 0; background: transparent; color: var(--icons); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: ${r}px; font: inherit; transition: flex var(--speed) var(--ease), color calc(var(--speed) * .6) ease, background-color var(--speed) var(--ease); -webkit-tap-highlight-color: transparent; }
.item:hover { color: #fff; }
.item:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.icon { position: relative; display: grid; place-items: center; width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; transition: transform var(--speed) var(--ease), background-color calc(var(--speed) * .7) ease, color calc(var(--speed) * .6) ease, box-shadow var(--speed) var(--ease); }
.active, .active:hover { color: var(--primary); }
.label { display: none; font-size: 13px; font-weight: 600; white-space: nowrap; }
.indicator { position: absolute; z-index: -1; left: 8px; top: 10px; width: var(--slot); height: 52px; border-radius: ${r}px; background: var(--primary); transform: translateX(calc(var(--i) * 100%)); transition: transform var(--speed) var(--ease), left var(--speed) var(--ease); }
.slide .indicator { top: 8px; height: 56px; }
.slide .active, .slide .active:hover { color: var(--on-primary); }
.slide .active .icon { transform: translateY(calc(var(--lift) * -.15)); }
.liquid .indicator { top: -30px; transform: none; left: calc(8px + var(--slot) * (var(--i) + .5) - 35px); width: 70px; height: 70px; border-radius: 50%; background: var(--stage); }
.liquid .active .icon { transform: translateY(calc(var(--lift) * -1.75)); background: var(--primary); color: var(--on-primary); box-shadow: 0 10px 22px -6px color-mix(in srgb, var(--primary) 70%, transparent); }
.fill .indicator, .expand .indicator { display: none; }
.float .indicator { top: auto; bottom: 7px; transform: none; width: 5px; height: 5px; border-radius: 50%; left: calc(8px + var(--slot) * (var(--i) + .5) - 2.5px); }
.float .active .icon { transform: translateY(calc(var(--lift) * -2.1)) scale(1.06); background: var(--primary); color: var(--on-primary); box-shadow: 0 calc(var(--lift) * 1.6) 18px -6px #000000b0; }
.fill .icon { isolation: isolate; }
.fill .icon::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--primary); transform: scale(0); opacity: .4; transition: transform var(--speed) var(--ease), opacity var(--speed) ease; z-index: -1; }
.fill .active .icon::before { transform: scale(1); opacity: 1; }
.fill .active, .fill .active:hover { color: var(--on-primary); }
.expand .active { flex: 2.6; background: var(--primary); }
.expand .active, .expand .active:hover { color: var(--on-primary); }
.expand .label { display: block; max-width: 0; opacity: 0; overflow: hidden; transition: max-width var(--speed) var(--ease), opacity calc(var(--speed) * .5) ease; }
.expand .active .label { max-width: 100px; opacity: 1; transition-delay: 0s, calc(var(--speed) * .3); }
.expand .icon { width: ${s.iconSize + 6}px; }
.bubble .indicator { transform: none; left: calc(8px + var(--slot) * (var(--i) + .5) - 26px); width: 52px; height: 52px; border-radius: 50%; background: var(--secondary); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--primary) 45%, transparent); }
.bubble { overflow: hidden; }
.bubble .active .icon { transform: translateY(calc(var(--lift) * -.25)); }
@media (prefers-reduced-motion: reduce) { *, *::before { transition: none !important; animation: none !important; } }`;
  const [sx, sy] = stretch[variant] ?? [1, 1];
  const js = `const menu = document.querySelector('.menu');
const items = [...menu.querySelectorAll('.item')];
const indicator = menu.querySelector('.indicator');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
function select(index) {
  if (index === current) return;
  items.forEach((item, i) => {
    item.classList.toggle('active', i === index);
    item.setAttribute('aria-current', i === index ? 'page' : 'false');
  });
  menu.style.setProperty('--i', index);
${sx !== 1 ? `  // Estica o indicador no meio do caminho (squash and stretch).
  if (!reduce.matches && indicator.animate) {
    indicator.animate([{ scale: '1 1' }, { scale: '${sx} ${sy}', offset: .4 }, { scale: '1 1' }], { duration: ${s.speed}, easing: 'ease-in-out' });
  }
` : ""}  current = index;
}
items.forEach((item, index) => {
  item.addEventListener('click', () => select(index));
  item.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % items.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = items.length - 1;
    if (next !== undefined) { event.preventDefault(); select(next); items[next].focus(); }
  });
});`;
  const full = `<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Menu interativo</title>\n<style>\n${css}\n</style>\n</head>\n<body>\n${html}\n<script>\n${js}\n</script>\n</body>\n</html>`;
  const tsx = `// Menu.tsx — requer react e @types/react. Sem dependências de ícones.\n// Uso: import Menu from './Menu'; <Menu />\n// O documento isolado inclui todos os estilos e eventos; não requer CSS externo.\nimport type { CSSProperties } from 'react';\nconst document = ${JSON.stringify(full)};\nexport default function Menu({ style }: { style?: CSSProperties }) {\n  return <iframe title="Menu interativo" sandbox="allow-scripts" srcDoc={document}\n    style={{ width: '100%', height: 180, border: 0, ...style }} />;\n}\n`;
  return {
    HTML: html,
    CSS: css,
    JavaScript: js,
    "Código completo": full,
    "React + TypeScript": tsx,
  };
}
