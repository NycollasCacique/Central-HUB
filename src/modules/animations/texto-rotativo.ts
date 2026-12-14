import type { AnimationModule } from "./types";
export default {
  id: "texto-rotativo",
  name: "Texto rotativo",
  category: "textos-animados",
  description: "A última palavra da frase troca sozinha: a antiga sobe e some, a nova chega por baixo e o espaço se ajusta ao tamanho dela.",
  tags: ["palavras", "trocar", "título", "hero", "rotação"],
  added: "2026-12-14",
  html: `<p class="rot"><span class="lead">{{text}}</span><span class="slot" data-words="{{tabLabels}}" aria-live="polite"></span></p>`,
  css: `.rot{margin:0;max-width:min(620px,100%);display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 .28em;font-size:var(--fontSize);font-weight:800;line-height:1.2;letter-spacing:-.025em;color:#fff;text-align:center}
.slot{position:relative;display:inline-block;height:1.25em;overflow:hidden;color:var(--primary);transition:width var(--speed) var(--ease);vertical-align:bottom}
.w{position:absolute;left:0;top:0;white-space:nowrap;line-height:1.25}
.w.enter{animation:hub-entra var(--speed) var(--ease) both}
.w.leave{animation:hub-sai var(--speed) var(--ease) both}
@keyframes hub-entra{from{transform:translateY(105%);opacity:0;filter:blur(6px)}}
@keyframes hub-sai{to{transform:translateY(-105%);opacity:0;filter:blur(6px)}}`,
  js: `const slot=root.querySelector('.slot'),words=slot.dataset.words.split('|').map(w=>w.trim()).filter(Boolean),ms={{speed}};let i=0,cur,timer;const measure=t=>{const m=document.createElement('span');m.className='w';m.style.visibility='hidden';m.textContent=t;slot.append(m);const w=m.offsetWidth;m.remove();return w;};function show(text,first){const el=document.createElement('span');el.className='w'+(first?'':' enter');el.textContent=text;slot.append(el);slot.style.width=measure(text)+'px';if(cur){const old=cur;old.classList.remove('enter');old.classList.add('leave');setTimeout(()=>old.remove(),ms);}cur=el;}if(words.length){show(words[0],true);if(words.length>1)timer=setInterval(()=>{i=(i+1)%words.length;show(words[i]);},Math.max(1800,ms*3.4));}if(document.fonts)document.fonts.ready.then(()=>{if(cur)slot.style.width=measure(cur.textContent)+'px';});window.addEventListener('pagehide',()=>clearInterval(timer));`,
  controls: ["speed", "easing", "fontSize", "text", "tabLabels"],
  labels: { text: "Começo da frase", tabLabels: "Palavras que trocam (separe com |)" },
  defaults: { speed: 720, easing: "suave", fontSize: 38, text: "Feito para", tabLabels: "designers|desenvolvedores|equipes pequenas|quem tem pressa" },
} satisfies AnimationModule;
