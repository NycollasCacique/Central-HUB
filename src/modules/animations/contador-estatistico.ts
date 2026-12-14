import type { AnimationModule } from "./types";
export default {
  id: "contador-estatistico",
  name: "Contador estatístico",
  category: "indicadores-e-numeros",
  description: "O número corre rápido no começo e desacelera até parar no valor final.",
  tags: ["contador", "número", "estatística", "kpi", "métrica"],
  html: `<div class="counter"><output aria-label="{{end}}">{{start}}</output><span class="label">{{text}}</span><span class="line" aria-hidden="true"><i></i></span></div><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.counter{display:flex;flex-direction:column;align-items:center;gap:6px}
.counter output{font-size:var(--fontSize);font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#fff;line-height:1}
.label{font-size:14px}
.line{width:160px;height:3px;margin-top:10px;border-radius:3px;background:var(--secondary);overflow:hidden}
.line i{display:block;height:100%;background:var(--primary);transform-origin:left;transform:scaleX(var(--p,1))}`,
  js: `let frame=0,last='';const output=root.querySelector('output'),line=root.querySelector('.line'),motion=matchMedia('(prefers-reduced-motion: reduce)'),format=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:0});const a={{start}},b={{end}},d={{speed}};function render(v,p){const t=format.format(v);if(last!==t){output.textContent=t;last=t;}line.style.setProperty('--p',p);}function play(){cancelAnimationFrame(frame);if(motion.matches){render(b,1);return;}const began=performance.now();function tick(now){const t=Math.min(1,(now-began)/d),e=t===1?1:1-Math.pow(2,-10*t);render(a+(b-a)*e,e);if(t<1)frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);}root.querySelector('[data-replay]').onclick=play;window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));play();`,
  controls: ["start", "end", "speed", "fontSize", "text"],
  defaults: { start: 0, end: 12480, speed: 2200, fontSize: 52, text: "pedidos entregues este mês" },
} satisfies AnimationModule;
