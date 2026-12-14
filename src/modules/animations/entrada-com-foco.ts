import type { AnimationModule } from "./types";
export default {
  id: "entrada-com-foco",
  name: "Entrada com foco",
  category: "entradas-e-revelacoes",
  description: "O cartão sai do desfoque e o conteúdo entra em camadas, do título ao botão.",
  tags: ["desfoque", "blur", "entrada", "cartão", "camadas"],
  html: `<article class="focus" data-effect><span class="chip">Novo</span><h3>{{text}}</h3><p>Seu relatório mensal ficou pronto. Abra para ver os destaques do período.</p><span class="cta">Abrir relatório</span></article><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.focus{width:300px;max-width:100%;padding:22px;border-radius:var(--radius);background:linear-gradient(160deg,var(--secondary),var(--background));border:1px solid color-mix(in srgb,var(--primary) 22%,transparent);animation:hub-foco var(--speed) cubic-bezier(.22,1,.36,1) both}
.focus>*{animation:hub-camada calc(var(--speed) * .8) cubic-bezier(.22,1,.36,1) both}
.focus>:nth-child(1){animation-delay:calc(var(--speed) * .25)}
.focus>:nth-child(2){animation-delay:calc(var(--speed) * .35)}
.focus>:nth-child(3){animation-delay:calc(var(--speed) * .45)}
.focus>:nth-child(4){animation-delay:calc(var(--speed) * .55)}
.chip{display:inline-block;font-size:11px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--primary);color:var(--on-primary)}
.focus h3{margin:12px 0 6px;color:#fff;font-size:19px;line-height:1.25}
.focus p{margin:0 0 16px;font-size:14px}
.cta{display:inline-block;color:var(--primary);font-weight:600;font-size:14px}
@keyframes hub-foco{from{opacity:0;filter:blur(var(--intensity));transform:scale(var(--scale))}}
@keyframes hub-camada{from{opacity:0;transform:translateY(10px)}}`,
  js: `root.querySelector('[data-replay]').onclick=()=>{root.querySelector('[data-effect]').getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play();});};`,
  controls: ["speed", "intensity", "scale", "radius", "text"],
  defaults: { speed: 1000, intensity: 14, scale: 1.06, radius: 18, text: "Relatório de novembro" },
} satisfies AnimationModule;
