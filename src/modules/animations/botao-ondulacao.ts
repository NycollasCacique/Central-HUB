import type { AnimationModule } from "./types";
export default {
  id: "botao-ondulacao",
  name: "Ondulação no clique",
  category: "botoes-animados",
  description: "Uma onda nasce exatamente onde o dedo tocou e se espalha pelo botão. Vários toques seguidos criam várias ondas.",
  tags: ["ripple", "onda", "toque", "material", "clique"],
  added: "2026-12-14",
  html: `<div class="row"><button type="button" class="rip">{{text}}</button><button type="button" class="rip alt">Cancelar</button></div><p class="hint">Clique em pontos diferentes dos botões</p>`,
  css: `.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.rip{position:relative;overflow:hidden;isolation:isolate;padding:16px 26px;border-radius:var(--radius);font-size:15px}
.rip.alt{background:var(--secondary);color:#fff}
.wave{position:absolute;border-radius:50%;pointer-events:none;background:currentColor;opacity:.3;transform:scale(0);animation:hub-onda var(--speed) cubic-bezier(.22,1,.36,1) forwards;z-index:-1}
@keyframes hub-onda{60%{opacity:.22}to{transform:scale(1);opacity:0}}
.hint{margin:0;font-size:12px}`,
  js: `const reduce=matchMedia('(prefers-reduced-motion: reduce)');root.querySelectorAll('.rip').forEach(b=>{function wave(x,y){if(reduce.matches)return;const r=b.getBoundingClientRect(),size=2*Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y)),w=document.createElement('span');w.className='wave';w.style.width=w.style.height=size+'px';w.style.left=(x-size/2)+'px';w.style.top=(y-size/2)+'px';w.addEventListener('animationend',()=>w.remove());b.append(w);}b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect();wave(e.clientX-r.left,e.clientY-r.top);});b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){const r=b.getBoundingClientRect();wave(r.width/2,r.height/2);}});});`,
  controls: ["speed", "radius", "text"],
  labels: { text: "Texto do botão principal" },
  defaults: { speed: 800, radius: 14, text: "Salvar alterações" },
} satisfies AnimationModule;
