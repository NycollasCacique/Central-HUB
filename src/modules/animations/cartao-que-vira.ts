import type { AnimationModule } from "./types";
export default {
  id: "cartao-que-vira",
  name: "Cartão que vira",
  category: "cartoes-interativos",
  description: "O cartão gira no próprio eixo e mostra o verso. Ele recua um pouco no meio do giro, como um objeto de verdade.",
  tags: ["flip", "girar", "verso", "plano", "preço"],
  added: "2026-12-14",
  html: `<div class="flip" data-flipped="false"><div class="inner"><section class="face front" aria-label="Plano {{text}}"><small>Plano</small><strong>{{text}}</strong><span class="price"><b>R$ 89</b> por mês</span><button type="button" class="turn">Ver o que inclui</button></section><section class="face back" aria-label="O que está incluído" inert><strong>Está incluído</strong><ul><li>Projetos ilimitados</li><li>Até 5 pessoas na equipe</li><li>Relatórios semanais</li><li>Suporte em até 24 horas</li></ul><button type="button" class="turn">Voltar</button></section></div></div>`,
  css: `.flip{perspective:1100px;width:260px;height:310px}
.inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform var(--speed) var(--ease)}
.flip[data-flipped=true] .inner{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;gap:6px;background:var(--background);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--primary) 22%,transparent),0 24px 50px -26px #000}
.front{background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--primary) 32%,transparent),transparent 60%),var(--background)}
.back{transform:rotateY(180deg)}
.face small{font-size:12px}
.face strong{color:#fff;font-size:24px;letter-spacing:-.01em}
.price{margin-top:auto;color:var(--muted);font-size:14px}
.price b{font-size:36px;color:#fff;letter-spacing:-.03em;margin-right:4px}
.turn{margin-top:16px;width:100%}
.back ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:12px}
.back li{display:flex;gap:12px;align-items:center;font-size:14px;color:#fff}
.back li::before{content:"";width:7px;height:7px;flex:none;border-radius:1.5px;background:var(--primary);transform:rotate(45deg)}
.back .turn{margin-top:auto;background:var(--secondary);color:#fff}`,
  js: `const flip=root.querySelector('.flip'),front=root.querySelector('.front'),back=root.querySelector('.back'),reduce=matchMedia('(prefers-reduced-motion: reduce)');root.querySelectorAll('.turn').forEach(b=>b.onclick=()=>{const on=flip.dataset.flipped!=='true';flip.dataset.flipped=on;front.inert=on;back.inert=!on;const ms=parseFloat(getComputedStyle(root).getPropertyValue('--speed'))||800;if(!reduce.matches&&flip.animate)flip.animate([{transform:'scale(1)'},{transform:'scale(.9)',offset:.45},{transform:'scale(1)'}],{duration:ms,easing:'ease-in-out'});setTimeout(()=>(on?back:front).querySelector('.turn').focus({preventScroll:true}),reduce.matches?0:ms*.5);});`,
  controls: ["speed", "easing", "radius", "text"],
  labels: { text: "Nome do plano" },
  defaults: { speed: 900, easing: "expressiva", radius: 20, text: "Profissional" },
} satisfies AnimationModule;
