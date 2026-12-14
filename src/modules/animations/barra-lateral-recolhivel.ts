import type { AnimationModule } from "./types";

const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const items = [
  ["Painel", "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"],
  ["Projetos", "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"],
  ["Equipe", "M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M2 21v-2a4 4 0 0 1 3-3.9"],
  ["Relatórios", "M4 20V10M10 20V4M16 20v-7M22 20H2"],
];

export default {
  id: "barra-lateral-recolhivel",
  name: "Barra lateral recolhível",
  category: "menus-laterais",
  description: "A barra encolhe até virar uma faixa de ícones. Os nomes saem antes e voltam depois da largura.",
  tags: ["sidebar", "recolher", "ícones", "navegação lateral"],
  added: "2026-12-14",
  html: `<aside class="side" data-open="true"><div class="brand"><span class="logo" aria-hidden="true"></span><strong class="label">{{text}}</strong></div><nav class="items" aria-label="Seções"><span class="mark" aria-hidden="true"></span>${items
    .map(([n, d], i) => `<button type="button" class="it" title="${n}"${i === 0 ? ' aria-current="page"' : ""}>${icon(d)}<span class="label">${n}</span></button>`)
    .join("")}</nav><button type="button" class="it collapse" aria-expanded="true">${icon("M15 6l-6 6 6 6")}<span class="label">Recolher</span></button></aside>`,
  css: `.side{width:var(--width);max-width:100%;padding:12px;border-radius:var(--radius);background:var(--background);display:flex;flex-direction:column;gap:6px;overflow:hidden;transition:width var(--speed) var(--ease);box-shadow:inset 0 0 0 1px #ffffff0d}
.side[data-open=false]{width:68px}
.brand{display:flex;align-items:center;gap:12px;height:44px;padding:0 4px;margin-bottom:8px}
.logo{width:36px;height:36px;flex:none;border-radius:11px;background:linear-gradient(135deg,var(--primary),color-mix(in srgb,var(--primary) 30%,var(--secondary)))}
.brand strong{color:#fff;font-size:16px;white-space:nowrap}
.items{position:relative;display:flex;flex-direction:column;gap:4px}
.it{position:relative;z-index:1;display:flex;align-items:center;gap:14px;width:100%;height:44px;padding:0 12px;border-radius:calc(var(--radius) - 4px);background:transparent;color:var(--muted);font-weight:500;white-space:nowrap;text-align:left;transition:color calc(var(--speed) * .6) ease}
.it:hover{filter:none;color:#fff}
.it[aria-current=page],.it[aria-current=page]:hover{color:var(--on-primary)}
.it svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform var(--speed) var(--ease)}
.mark{position:absolute;left:0;right:0;top:0;height:44px;border-radius:calc(var(--radius) - 4px);background:var(--primary);transform:translateY(calc(var(--i,0) * 48px));transition:transform var(--speed) var(--ease)}
.collapse{margin-top:14px;box-shadow:0 -1px 0 color-mix(in srgb,var(--muted) 16%,transparent);border-radius:0;padding-top:4px}
.side[data-open=false] .collapse svg{transform:rotate(180deg)}
.label{transition:opacity calc(var(--speed) * .45) ease calc(var(--speed) * .4),transform calc(var(--speed) * .6) var(--ease) calc(var(--speed) * .3)}
.side[data-open=false] .label{opacity:0;transform:translateX(-10px);transition-delay:0s}`,
  js: `const side=root.querySelector('.side'),nav=root.querySelector('.items'),its=[...nav.querySelectorAll('.it')],toggle=root.querySelector('.collapse'),toggleLabel=toggle.querySelector('.label');function select(i){its.forEach((b,n)=>{if(n===i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});nav.style.setProperty('--i',i);}its.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{let n;if(e.key==='ArrowDown')n=(i+1)%its.length;if(e.key==='ArrowUp')n=(i+its.length-1)%its.length;if(n!==undefined){e.preventDefault();its[n].focus();select(n);}};});toggle.onclick=()=>{const open=side.dataset.open!=='true';side.dataset.open=open;toggle.setAttribute('aria-expanded',open);toggleLabel.textContent=open?'Recolher':'Expandir';};`,
  controls: ["width", "speed", "easing", "radius", "text"],
  labels: { text: "Nome do produto" },
  defaults: { width: 230, speed: 580, easing: "suave", radius: 16, text: "Studio" },
} satisfies AnimationModule;
