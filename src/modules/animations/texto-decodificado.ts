import type { AnimationModule } from "./types";
export default {
  id: "texto-decodificado",
  name: "Texto decodificado",
  category: "textos-animados",
  description: "As letras embaralham com símbolos aleatórios e vão travando no lugar certo, da esquerda para a direita.",
  tags: ["embaralhar", "decodificar", "hacker", "letras", "scramble"],
  added: "2026-12-14",
  html: `<p class="dec" aria-label="{{text}}" data-text="{{text}}"></p><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.dec{margin:0;min-height:1.2em;max-width:min(600px,100%);text-align:center;font:700 var(--fontSize)/1.2 ui-monospace,"SFMono-Regular",Consolas,"Liberation Mono",monospace;letter-spacing:.02em;color:#fff}
.dec .s{color:var(--primary);opacity:.75}`,
  js: `const el=root.querySelector('.dec'),text=el.dataset.text,glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?<>',d={{speed}},reduce=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;function play(){cancelAnimationFrame(frame);if(reduce.matches){el.textContent=text;return;}const n=text.length,stops=[...text].map((c,i)=>d*(.25+.7*i/Math.max(1,n-1))+Math.random()*d*.08);const start=performance.now();let last=0;function tick(now){const t=now-start;if(now-last>45||t>=d*1.1){last=now;let html='';let done=true;for(let i=0;i<n;i++){const c=text[i];if(c===' '||t>=stops[i]){html+=c.replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[m]);}else{done=false;html+='<span class="s">'+glyphs[Math.floor(Math.random()*glyphs.length)]+'</span>';}}el.innerHTML=html;if(done)return;}frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);}root.querySelector('[data-replay]').onclick=play;play();`,
  controls: ["speed", "fontSize", "text"],
  defaults: { speed: 1700, fontSize: 32, text: "Acesso liberado" },
} satisfies AnimationModule;
