import type { AnimationModule } from "./types";
export default {
  id: "botao-magnetico",
  name: "Botão magnético",
  category: "botoes-animados",
  description: "O botão é atraído pelo cursor quando ele chega perto e volta com uma mola quando ele se afasta. O texto anda um pouco mais que o fundo.",
  tags: ["magnético", "cursor", "mola", "atração", "cta"],
  added: "2026-12-14",
  html: `<div class="zone"><button type="button" class="mag"><span class="mag-t">{{text}}</span></button></div><p class="hint">Aproxime o cursor do botão</p>`,
  css: `.zone{display:grid;place-items:center;width:300px;max-width:100%;height:190px;border-radius:24px;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--primary) 7%,transparent),transparent 65%)}
.mag{padding:18px 32px;border-radius:999px;font-size:16px;will-change:transform;box-shadow:0 14px 30px -14px color-mix(in srgb,var(--primary) 70%,transparent)}
.mag:active{filter:brightness(.95)}
.mag-t{display:inline-block;will-change:transform}
.hint{margin:0;font-size:12px}`,
  js: `const zone=root.querySelector('.zone'),btn=root.querySelector('.mag'),txt=root.querySelector('.mag-t'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),pull={{intensity}};let tx=0,ty=0,x=0,y=0,vx=0,vy=0,raf=0;function step(){vx=(vx+(tx-x)*.14)*.76;vy=(vy+(ty-y)*.14)*.76;x+=vx;y+=vy;btn.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)';txt.style.transform='translate('+(x*.45).toFixed(2)+'px,'+(y*.45).toFixed(2)+'px)';if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.05)raf=requestAnimationFrame(step);else raf=0;}function kick(){if(!raf)raf=requestAnimationFrame(step);}zone.addEventListener('pointermove',e=>{if(reduce.matches)return;const r=btn.getBoundingClientRect(),cx=r.left+r.width/2-x,cy=r.top+r.height/2-y,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/140);tx=dx/d*pull*k;ty=dy/d*pull*k*.8;kick();});zone.addEventListener('pointerleave',()=>{tx=0;ty=0;kick();});`,
  controls: ["intensity", "text"],
  labels: { intensity: "Força da atração", text: "Texto do botão" },
  defaults: { intensity: 22, text: "Fale com a gente" },
} satisfies AnimationModule;
