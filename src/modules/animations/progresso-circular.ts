import type { AnimationModule } from "./types";
export default {
  id: "progresso-circular",
  name: "Progresso circular",
  category: "indicadores-e-numeros",
  description: "Anel de progresso em degradê com o número acompanhando o traço.",
  tags: ["progresso", "anel", "percentual", "porcentagem"],
  html: `<div class="progress" role="progressbar" aria-label="Progresso" aria-valuenow="{{value}}" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="{{id}}-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--primary)"/><stop offset="1" style="stop-color:var(--primary);stop-opacity:.5"/></linearGradient></defs><circle class="back" cx="50" cy="50" r="42"/><circle class="front" cx="50" cy="50" r="42" pathLength="100" stroke="url(#{{id}}-grad)"/></svg><output>0%</output></div><label class="slider">Valor <input data-value type="range" min="0" max="100" value="{{value}}"></label>`,
  css: `.progress{position:relative;width:var(--size);height:var(--size);display:grid;place-items:center}
.progress svg{width:100%;height:100%;transform:rotate(-90deg)}
.progress circle{fill:none;stroke-width:var(--thickness);stroke-linecap:round}
.back{stroke:var(--secondary)}
.front{stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset var(--speed) var(--ease)}
.progress output{position:absolute;font-size:calc(var(--size) * .22);font-weight:700;color:#fff;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.slider{display:flex;align-items:center;gap:10px;font-size:13px}
.slider input{accent-color:var(--primary)}`,
  js: `const ring=root.querySelector('.front'),bar=root.querySelector('[role=progressbar]'),out=root.querySelector('output');let shown=0,frame=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;function count(to){cancelAnimationFrame(frame);const from=shown,start=performance.now(),d=reduce?0:{{speed}};function tick(now){const t=d?Math.min(1,(now-start)/d):1,e=1-Math.pow(1-t,3);shown=Math.round(from+(to-from)*e);out.textContent=shown+'%';if(t<1)frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);}const update=v=>{v=Math.max(0,Math.min(100,Math.round(Number(v))));bar.setAttribute('aria-valuenow',v);ring.style.strokeDashoffset=100-v;count(v);};root.querySelector('[data-value]').oninput=e=>update(e.target.value);requestAnimationFrame(()=>requestAnimationFrame(()=>update({{value}})));root.updateValue=update;`,
  controls: ["size", "thickness", "value", "speed", "easing"],
  defaults: { size: 132, thickness: 7, value: 72, speed: 1100, easing: "suave" },
} satisfies AnimationModule;
