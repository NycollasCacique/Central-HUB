import type { AnimationModule } from "./types";
export default {
  id: "expansao-vertical",
  name: "Expansão vertical",
  category: "paineis-e-acordeoes",
  description: "Um cartão que cresce para baixo e revela os detalhes linha por linha.",
  tags: ["cartão", "detalhes", "revelar", "sequência", "stagger"],
  html: `<article class="card"><header><span class="dot" aria-hidden="true"></span><div><strong>{{text}}</strong><small>Plano anual</small></div><b>R$ 49</b></header><div class="more" id="{{id}}-more" inert><ul><li><span>Usuários</span><span>Até 10</span></li><li><span>Armazenamento</span><span>200 GB</span></li><li><span>Suporte</span><span>Prioritário</span></li><li><span>Relatórios</span><span>Ilimitados</span></li></ul></div><button type="button" class="toggle" aria-expanded="false" aria-controls="{{id}}-more">Ver detalhes</button></article>`,
  css: `.card{width:var(--width);max-width:100%;border-radius:var(--radius);background:var(--background);padding:18px;display:flex;flex-direction:column;gap:4px}
header{display:flex;align-items:center;gap:12px}
header div{flex:1;display:flex;flex-direction:column}
header strong{color:#fff}
header small{font-size:12px}
header b{color:var(--primary);font-size:18px}
.dot{width:36px;height:36px;border-radius:10px;background:var(--secondary);box-shadow:inset 0 0 0 2px var(--primary)}
.more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--speed) var(--ease)}
.more[data-open=true]{grid-template-rows:1fr}
.more ul{min-height:0;overflow:hidden;list-style:none;margin:0;padding:0}
.more li{display:flex;justify-content:space-between;padding:11px 2px;border-bottom:1px solid color-mix(in srgb,var(--muted) 16%,transparent);opacity:0;transform:translateY(-8px);transition:opacity calc(var(--speed) * .4) ease,transform calc(var(--speed) * .6) var(--ease)}
.more li:first-child{margin-top:12px}
.more li span:last-child{color:#fff}
.more[data-open=true] li{opacity:1;transform:none}
.more[data-open=true] li:nth-child(1){transition-delay:calc(var(--speed) * .18)}
.more[data-open=true] li:nth-child(2){transition-delay:calc(var(--speed) * .28)}
.more[data-open=true] li:nth-child(3){transition-delay:calc(var(--speed) * .38)}
.more[data-open=true] li:nth-child(4){transition-delay:calc(var(--speed) * .48)}
.toggle{margin-top:12px;background:var(--secondary);color:#fff;font-weight:500}`,
  js: `const btn=root.querySelector('.toggle'),more=root.querySelector('.more');btn.onclick=()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',open);more.dataset.open=open;more.inert=!open;btn.textContent=open?'Ocultar detalhes':'Ver detalhes';};`,
  controls: ["width", "radius", "speed", "easing", "text"],
  defaults: { width: 330, radius: 18, speed: 680, easing: "suave", text: "Plano Profissional" },
} satisfies AnimationModule;
