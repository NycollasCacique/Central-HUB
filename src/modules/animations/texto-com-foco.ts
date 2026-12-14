import type { AnimationModule } from "./types";
export default {
  id: "texto-com-foco",
  name: "Texto com foco",
  category: "textos-animados",
  description: "Cada palavra sai do desfoque um instante depois da anterior.",
  tags: ["texto", "palavras", "desfoque", "blur", "título"],
  html: `<p class="words" data-effect aria-label="{{text}}">{{text}}</p><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.words{margin:0;max-width:min(560px,100%);text-align:center;font:600 var(--fontSize)/1.15 Georgia,"Times New Roman",serif;letter-spacing:-.01em;color:#fff}
.w{display:inline-block;white-space:pre;animation:hub-palavra var(--speed) cubic-bezier(.22,1,.36,1) both}
@keyframes hub-palavra{from{opacity:0;filter:blur(var(--intensity));transform:translateY(.25em) scale(var(--scale))}}`,
  js: `const p=root.querySelector('.words'),text=p.textContent;p.textContent='';const step={{speed}}*.11;text.split(/(\\s+)/).forEach((part,i)=>{if(!part)return;if(/^\\s+$/.test(part)){p.append(part);return;}const s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');s.textContent=part;s.style.animationDelay=(Math.floor(i/2)*step)+'ms';p.append(s);});root.querySelector('[data-replay]').onclick=()=>{p.getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play();});};`,
  controls: ["speed", "intensity", "scale", "fontSize", "text"],
  defaults: { speed: 900, intensity: 10, scale: 1.04, fontSize: 36, text: "Cada detalhe chega no seu tempo." },
} satisfies AnimationModule;
