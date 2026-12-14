import { animations } from "./index";
import { STAGE, easingCss, type Settings } from "../../registry/catalog";

export const escapeHTML = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Cor de texto legível sobre a cor principal. */
export function readableOn(hex: string) {
  const m = /^#?([\da-f]{6})$/i.exec(hex.trim());
  if (!m) return "#16142a";
  const n = parseInt(m[1], 16);
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.36 ? "#16142a" : "#ffffff";
}

const curtain = {
  left: { scale: "scaleX", from: "left", to: "right" },
  right: { scale: "scaleX", from: "right", to: "left" },
  top: { scale: "scaleY", from: "top", to: "bottom" },
  bottom: { scale: "scaleY", from: "bottom", to: "top" },
} as const;

/** Prefixa todos os seletores com o escopo do componente, inclusive dentro de @media e @supports. */
function scope(source: string, selector: string): string {
  let result = "";
  let position = 0;
  while (position < source.length) {
    const opening = source.indexOf("{", position);
    if (opening < 0) break;
    let closing = opening + 1;
    let depth = 1;
    while (depth && closing < source.length) {
      if (source[closing] === "{") depth++;
      if (source[closing] === "}") depth--;
      closing++;
    }
    const head = source.slice(position, opening).trim();
    const body = source.slice(opening + 1, closing - 1);
    const nested = head.startsWith("@media") || head.startsWith("@supports");
    const prefixed = head.startsWith("@")
      ? head
      : head
          .split(",")
          .map((sel) => {
            const t = sel.trim();
            return t === ":root" ? selector : `${selector} ${t}`;
          })
          .join(",");
    result += `${prefixed}{${nested ? scope(body, selector) : body}}`;
    position = closing;
  }
  return result;
}

export function generateAnimation(id: string, s: Settings) {
  const mod = animations.find((m) => m.id === id)!;
  const labels = s.tabLabels
    .split("|")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 6);
  if (!labels.length) labels.push("Início");
  const dir = curtain[s.direction] ?? curtain.left;
  const values: Record<string, string | number> = {
    ...s,
    id,
    curtainScale: dir.scale,
    curtainFrom: dir.from,
    curtainTo: dir.to,
    tabs: labels
      .map(
        (l, i) =>
          `<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${escapeHTML(l)}</button>`,
      )
      .join(""),
    panels: labels
      .map(
        (l, i) =>
          `<div role="tabpanel" tabindex="0" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"${i ? " hidden" : ""}>Conteúdo de ${escapeHTML(l)}.</div>`,
      )
      .join(""),
  };
  const replace = (str: string, html = false) =>
    str.replace(/\{\{(\w+)\}\}/g, (_, key) =>
      html && !["tabs", "panels"].includes(key) ? escapeHTML(String(values[key])) : String(values[key]),
    );
  const selector = `.hub-${id}`;
  const html = `<div class="hub-demo hub-${id}">${replace(mod.html, true)}</div>`;
  const variables =
    `--primary:${s.primary};--secondary:${s.secondary};--background:${s.background};--on-primary:${readableOn(s.primary)};` +
    `--muted:${s.icons};--speed:${s.speed}ms;--ease:${easingCss(s.easing)};--width:${s.width}px;--size:${s.size}px;` +
    `--height:${s.height}px;--thickness:${s.thickness}px;--intensity:${s.intensity}px;--radius:${s.radius}px;` +
    `--gap:${s.gap}px;--scale:${s.scale};--fontSize:${s.fontSize}px;`;
  const base =
    `${selector}{${variables}display:flex;flex-direction:column;align-items:center;gap:18px;max-width:100%;color:var(--muted);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}` +
    ` ${selector},${selector} *,${selector} *::before,${selector} *::after{box-sizing:border-box}` +
    ` ${selector} button{font:inherit;cursor:pointer;border:0;border-radius:var(--radius);padding:12px 18px;background:var(--primary);color:var(--on-primary);font-weight:600;transition:transform .2s var(--ease),filter .2s}` +
    ` ${selector} button:hover{filter:brightness(1.06)}` +
    ` ${selector} button:active{transform:scale(.97)}` +
    ` ${selector} button:disabled{cursor:progress}` +
    ` ${selector} .hub-ghost{background:transparent;color:var(--muted);border:1px solid color-mix(in srgb,var(--muted) 35%,transparent);font-weight:500;font-size:13px;padding:8px 14px;border-radius:999px}` +
    ` ${selector} .hub-ghost:hover{color:var(--primary);border-color:var(--primary);filter:none}` +
    ` ${selector} :focus-visible{outline:2px solid var(--primary);outline-offset:3px}` +
    ` ${selector} [hidden]{display:none!important}`;
  const css =
    `${base} ${scope(replace(mod.css), selector)}\n` +
    `@media(prefers-reduced-motion:reduce){${selector} *,${selector} *::before,${selector} *::after{animation:none!important;transition:none!important}}`;
  const js =
    `document.querySelectorAll('${selector}').forEach(root=>{\n${replace(mod.js)}\n` +
    (id === "progresso-circular"
      ? "window.addEventListener('message',event=>{if(event.source===parent&&event.data&&event.data.type==='hub-progress'){const value=Number(event.data.value);if(Number.isFinite(value)){root.updateValue(value);root.querySelector('[data-value]').value=Math.max(0,Math.min(100,value));}}});\n"
      : "") +
    "});";
  const full = `<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${mod.name}</title><style>html{color-scheme:dark;scrollbar-width:thin;scrollbar-color:#ffffff26 transparent}body{box-sizing:border-box;margin:0;min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:24px;background:${STAGE}}${css}</style></head><body>${html}<script>${js}</script></body></html>`;
  return { HTML: html, CSS: css, JavaScript: js, "Código completo": full };
}
