import type { AnimationModule } from "./types";
export default {
  id: "cartao-inclinacao",
  name: "Cartão com inclinação 3D",
  category: "cartoes-interativos",
  description: "O cartão se inclina na direção do cursor, as camadas internas se deslocam em profundidade e um reflexo acompanha a luz.",
  tags: ["3d", "tilt", "parallax", "reflexo", "ingresso"],
  added: "2026-12-14",
  html: `<div class="scene"><article class="tilt" tabindex="0" aria-label="Ingresso: {{text}}"><div class="art" aria-hidden="true"><span class="orb a"></span><span class="orb b"></span><span class="ring"></span></div><div class="info"><small>Sábado, 18 de janeiro, 20h</small><strong>{{text}}</strong><span class="row"><span>Pista, entrada inteira</span><b>R$ 120</b></span></div><span class="glare" aria-hidden="true"></span></article></div><p class="hint">Passe o cursor sobre o cartão</p>`,
  css: `.scene{perspective:900px}
.tilt{position:relative;display:block;width:250px;height:330px;border-radius:var(--radius);background:var(--background);overflow:hidden;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform var(--speed) var(--ease);box-shadow:0 30px 60px -28px #000,inset 0 0 0 1px #ffffff12;will-change:transform;outline:none}
.tilt:focus-visible{box-shadow:0 0 0 2px var(--primary),0 30px 60px -28px #000}
.tilt.live{transition:transform 90ms linear}
.art{position:absolute;inset:0 0 38% 0;overflow:hidden;background:linear-gradient(165deg,var(--secondary),var(--background))}
.orb{position:absolute;border-radius:50%;transition:transform var(--speed) var(--ease)}
.tilt.live .orb,.tilt.live .ring{transition:transform 90ms linear}
.orb.a{width:190px;height:190px;left:-40px;top:-50px;background:radial-gradient(circle at 35% 35%,var(--primary),transparent 68%);transform:translate(calc(var(--px,0) * -20px),calc(var(--py,0) * -20px))}
.orb.b{width:120px;height:120px;right:-24px;top:60px;background:radial-gradient(circle,color-mix(in srgb,var(--primary) 45%,#fff),transparent 68%);opacity:.55;transform:translate(calc(var(--px,0) * 26px),calc(var(--py,0) * 26px))}
.ring{position:absolute;width:86px;height:86px;left:50%;top:42%;margin:-43px 0 0 -43px;border-radius:50%;border:1.5px solid color-mix(in srgb,#fff 50%,transparent);transform:translate(calc(var(--px,0) * 34px),calc(var(--py,0) * 34px))}
.info{position:absolute;left:0;right:0;bottom:0;padding:20px;display:flex;flex-direction:column;gap:6px}
.info small{font-size:12px}
.info strong{color:#fff;font-size:23px;line-height:1.1;letter-spacing:-.01em}
.row{display:flex;justify-content:space-between;gap:8px;margin-top:10px;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--muted) 35%,transparent);font-size:13px}
.row b{color:var(--primary)}
.glare{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,0%),#ffffff33,transparent 55%);opacity:var(--go,0);transition:opacity .5s}
.hint{margin:0;font-size:12px}`,
  js: `const card=root.querySelector('.tilt'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),max={{intensity}};let raf=0;function apply(x,y){const s=card.style;s.setProperty('--ry',(x*max).toFixed(2)+'deg');s.setProperty('--rx',(-y*max).toFixed(2)+'deg');s.setProperty('--px',x.toFixed(3));s.setProperty('--py',y.toFixed(3));s.setProperty('--gx',(x*50+50).toFixed(1)+'%');s.setProperty('--gy',(y*50+50).toFixed(1)+'%');}card.addEventListener('pointermove',e=>{if(reduce.matches)return;const r=card.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));card.classList.add('live');card.style.setProperty('--go',1);cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>apply(x,y));});card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);card.classList.remove('live');card.style.setProperty('--go',0);apply(0,0);});`,
  controls: ["intensity", "speed", "easing", "radius", "text"],
  labels: { intensity: "Inclinação máxima", text: "Nome do evento", speed: "Retorno ao centro" },
  units: { intensity: "°" },
  defaults: { intensity: 14, speed: 760, easing: "elastica", radius: 22, text: "Festival Noturno" },
} satisfies AnimationModule;
