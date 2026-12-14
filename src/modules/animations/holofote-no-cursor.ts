import type { AnimationModule } from "./types";

const feats = [
  ["Rápido", "Carrega em menos de um segundo.", "M13 2 4 14h7l-1 8 9-12h-7z"],
  ["Seguro", "Dados criptografados de ponta a ponta.", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"],
  ["Simples", "Pronto para usar em cinco minutos.", "M4 12l5 5L20 6"],
];

export default {
  id: "holofote-no-cursor",
  name: "Holofote no cursor",
  category: "cartoes-interativos",
  description: "Uma luz segue o cursor por cima de vários cartões ao mesmo tempo e acende as bordas por onde passa.",
  tags: ["spotlight", "brilho", "borda", "cursor", "recursos"],
  added: "2026-12-14",
  html: `<div class="spot">${feats
    .map(([t, d, p]) => `<article class="sc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg><strong>${t}</strong><p>${d}</p></article>`)
    .join("")}</div><p class="hint">Mova o cursor sobre os cartões</p>`,
  css: `.spot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:min(460px,100%)}
.sc{position:relative;padding:18px 16px;border-radius:var(--radius);background:var(--background);isolation:isolate;min-height:160px;display:flex;flex-direction:column;gap:6px}
.sc::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:radial-gradient(var(--size) circle at var(--x,-999px) var(--y,-999px),var(--primary),transparent 70%),color-mix(in srgb,var(--muted) 14%,transparent);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;pointer-events:none}
.sc::after{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;background:radial-gradient(calc(var(--size) * 1.3) circle at var(--x,-999px) var(--y,-999px),color-mix(in srgb,var(--primary) 13%,transparent),transparent 70%);opacity:var(--o,0);transition:opacity .5s}
.sc svg{width:22px;height:22px;fill:none;stroke:var(--primary);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-bottom:8px}
.sc strong{color:#fff;font-size:15px}
.sc p{margin:0;font-size:12.5px;line-height:1.45}
.hint{margin:0;font-size:12px}`,
  js: `const wrap=root.querySelector('.spot'),cards=[...wrap.querySelectorAll('.sc')];wrap.addEventListener('pointermove',e=>{cards.forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');c.style.setProperty('--o',1);});});wrap.addEventListener('pointerleave',()=>cards.forEach(c=>c.style.setProperty('--o',0)));`,
  controls: ["size", "radius"],
  labels: { size: "Alcance da luz" },
  defaults: { size: 170, radius: 16 },
} satisfies AnimationModule;
