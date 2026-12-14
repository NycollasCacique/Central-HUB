import type { AnimationModule } from "./types";
export default {
  id: "acordeao-expansivel",
  name: "Acordeão expansível",
  category: "paineis-e-acordeoes",
  description: "Perguntas que abrem uma de cada vez. A altura cresce de verdade e o texto entra logo atrás.",
  tags: ["acordeão", "faq", "perguntas", "painel", "abrir"],
  html: `<div class="acc">
<section class="item"><h3><button type="button" id="{{id}}-h0" aria-expanded="true" aria-controls="{{id}}-b0">{{text}}<span class="chev" aria-hidden="true"></span></button></h3><div class="body" id="{{id}}-b0" role="region" aria-labelledby="{{id}}-h0" data-open="true"><div class="inner"><p>Em até três dias úteis para capitais e cinco para o interior. O código de rastreio chega por e-mail.</p></div></div></section>
<section class="item"><h3><button type="button" id="{{id}}-h1" aria-expanded="false" aria-controls="{{id}}-b1">Posso trocar o tamanho?<span class="chev" aria-hidden="true"></span></button></h3><div class="body" id="{{id}}-b1" role="region" aria-labelledby="{{id}}-h1" inert><div class="inner"><p>Pode, em até 30 dias. A primeira troca é por nossa conta.</p></div></div></section>
<section class="item"><h3><button type="button" id="{{id}}-h2" aria-expanded="false" aria-controls="{{id}}-b2">Quais formas de pagamento?<span class="chev" aria-hidden="true"></span></button></h3><div class="body" id="{{id}}-b2" role="region" aria-labelledby="{{id}}-h2" inert><div class="inner"><p>Pix, cartão em até 6 vezes sem juros e boleto.</p></div></div></section>
</div>`,
  css: `.acc{width:var(--width);max-width:100%;border-radius:var(--radius);background:var(--background);padding:6px}
.item+.item{border-top:1px solid color-mix(in srgb,var(--muted) 18%,transparent)}
.item h3{margin:0;font:inherit}
.item button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;background:transparent;color:#fff;font-weight:600;padding:16px 14px;border-radius:calc(var(--radius) - 4px)}
.item button:hover{filter:none;background:color-mix(in srgb,var(--secondary) 60%,transparent)}
.chev{width:9px;height:9px;flex:none;border-right:2px solid var(--primary);border-bottom:2px solid var(--primary);transform:translateY(-2px) rotate(45deg);transition:transform var(--speed) var(--ease)}
[aria-expanded=true] .chev{transform:translateY(2px) rotate(-135deg)}
.body{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--speed) var(--ease)}
.body[data-open=true]{grid-template-rows:1fr}
.inner{min-height:0;overflow:hidden}
.inner p{margin:0;padding:0 14px 16px;opacity:0;transform:translateY(-6px);transition:opacity calc(var(--speed) * .5) ease,transform calc(var(--speed) * .7) var(--ease)}
.body[data-open=true] .inner p{opacity:1;transform:none;transition-delay:calc(var(--speed) * .25)}`,
  js: `const buttons=[...root.querySelectorAll('[aria-expanded]')];function set(btn,open){const body=root.querySelector('#'+btn.getAttribute('aria-controls'));btn.setAttribute('aria-expanded',open);body.dataset.open=open;body.inert=!open;}buttons.forEach(btn=>{btn.onclick=()=>{const open=btn.getAttribute('aria-expanded')!=='true';buttons.forEach(b=>{if(b!==btn)set(b,false);});set(btn,open);};});`,
  controls: ["width", "radius", "speed", "easing", "text"],
  defaults: { width: 380, radius: 16, speed: 560, easing: "suave", text: "Qual o prazo de entrega?" },
} satisfies AnimationModule;
