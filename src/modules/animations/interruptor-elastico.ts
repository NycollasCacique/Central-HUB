import type { AnimationModule } from "./types";

const rows = [
  ["Notificações", "Avisos de novos pedidos", true],
  ["Modo foco", "Silencia tudo por uma hora", false],
  ["Sincronizar", "Mantém os aparelhos iguais", true],
] as const;

export default {
  id: "interruptor-elastico",
  name: "Interruptor elástico",
  category: "formularios-e-campos",
  description: "A bolinha estica enquanto você segura e atravessa o trilho com um pequeno salto ao soltar.",
  tags: ["switch", "toggle", "liga e desliga", "configurações", "elástico"],
  added: "2026-12-14",
  html: `<ul class="list">${rows
    .map(([t, d, on], i) => `<li><span id="{{id}}-l${i}"><b>${t}</b><small>${d}</small></span><button type="button" role="switch" class="sw" aria-checked="${on}" aria-labelledby="{{id}}-l${i}"><i></i></button></li>`)
    .join("")}</ul>`,
  css: `.list{width:var(--width);max-width:100%;list-style:none;margin:0;padding:4px 18px;border-radius:var(--radius);background:var(--background);box-shadow:inset 0 0 0 1px #ffffff0d}
.list li{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px 0}
.list li+li{border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}
.list b{display:block;color:#fff;font-weight:600}
.list small{font-size:12px}
.sw{--k:24px;position:relative;width:54px;height:30px;padding:0;flex:none;border-radius:999px;background:var(--secondary);transition:background-color calc(var(--speed) * .6) ease}
.sw:active{transform:none}
.sw[aria-checked=true]{background:var(--primary)}
.sw.press{--k:32px}
.sw i{position:absolute;top:3px;left:3px;width:var(--k);height:24px;border-radius:999px;background:#fff;box-shadow:0 2px 6px #0005;transition:transform var(--speed) var(--ease),width calc(var(--speed) * .45) var(--ease)}
.sw[aria-checked=true] i{transform:translateX(calc(48px - var(--k)))}`,
  js: `root.querySelectorAll('.sw').forEach(sw=>{sw.onclick=()=>sw.setAttribute('aria-checked',sw.getAttribute('aria-checked')!=='true');const up=()=>sw.classList.remove('press');sw.addEventListener('pointerdown',()=>sw.classList.add('press'));sw.addEventListener('pointerup',up);sw.addEventListener('pointerleave',up);sw.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')sw.classList.add('press');});sw.addEventListener('keyup',up);});`,
  controls: ["width", "speed", "easing", "radius"],
  defaults: { width: 330, speed: 560, easing: "elastica", radius: 18 },
} satisfies AnimationModule;
