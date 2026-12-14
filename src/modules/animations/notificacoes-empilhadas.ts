import type { AnimationModule } from "./types";
export default {
  id: "notificacoes-empilhadas",
  name: "Notificações empilhadas",
  category: "alertas-e-notificacoes",
  description: "Avisos sobem de baixo e empilham com profundidade. Cada um some sozinho depois de alguns segundos, e a pilha se reorganiza.",
  tags: ["toast", "aviso", "pilha", "snackbar", "notificação"],
  added: "2026-12-14",
  html: `<div class="stack" role="region" aria-label="Avisos" aria-live="polite"></div><button type="button" data-add>{{text}}</button>`,
  css: `.stack{position:relative;width:300px;max-width:100%;height:170px}
.toast{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:12px 10px 12px 14px;border-radius:var(--radius);background:var(--background);box-shadow:0 14px 30px -14px #000,inset 0 0 0 1px #ffffff14;color:#fff;transform-origin:50% 100%;transition:transform var(--speed) var(--ease),opacity calc(var(--speed) * .7) ease;overflow:hidden}
.toast .ic{width:30px;height:30px;flex:none;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--primary) 18%,transparent)}
.toast .ic::before{content:"";width:8px;height:8px;border-radius:2px;background:var(--primary);transform:rotate(45deg)}
.toast p{margin:0;flex:1;font-size:14px;line-height:1.3}
.toast small{display:block;color:var(--muted);font-size:12px}
.toast .x{flex:none;width:28px;height:28px;padding:0;border-radius:8px;background:transparent;color:var(--muted);font-size:18px;line-height:1}
.toast .x:hover{color:#fff;filter:none}
.toast .bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--primary);transform-origin:left;animation:hub-tempo 4.5s linear forwards}
.toast:hover .bar{animation-play-state:paused}
@keyframes hub-tempo{to{transform:scaleX(0)}}`,
  js: `const stack=root.querySelector('.stack'),msgs=[['Pedido #4821 enviado','Chega na quinta-feira'],['Ana comentou no projeto','“Ficou excelente!”'],['Backup concluído','12 GB salvos agora'],['Pagamento aprovado','R$ 349,90 no cartão']];let n=0;const list=[];function layout(){list.forEach((t,i)=>{t.style.zIndex=String(10-i);t.style.opacity=i>2?'0':String(1-i*.18);t.style.transform='translateY('+(-i*14)+'px) scale('+(1-i*.06)+')';t.inert=i>0;});}function remove(t){const i=list.indexOf(t);if(i<0)return;list.splice(i,1);clearTimeout(t._timer);t.style.transform='translateX(115%)';t.style.opacity='0';setTimeout(()=>t.remove(),parseFloat(getComputedStyle(root).getPropertyValue('--speed'))||500);layout();}function add(){const [title,sub]=msgs[n++%msgs.length];const t=document.createElement('div');t.className='toast';t.innerHTML='<span class="ic" aria-hidden="true"></span><p></p><button type="button" class="x" aria-label="Fechar aviso">×</button><span class="bar" aria-hidden="true"></span>';t.querySelector('p').append(title);const s=document.createElement('small');s.textContent=sub;t.querySelector('p').append(s);t.style.transform='translateY(130%)';t.style.opacity='0';stack.append(t);void t.offsetWidth;list.unshift(t);layout();t.querySelector('.x').onclick=()=>remove(t);t.querySelector('.bar').addEventListener('animationend',()=>remove(t));while(list.length>4)remove(list[list.length-1]);}root.querySelector('[data-add]').onclick=add;setTimeout(add,350);`,
  controls: ["speed", "easing", "radius", "text"],
  labels: { text: "Texto do botão" },
  defaults: { speed: 560, easing: "suave", radius: 14, text: "Mostrar aviso" },
} satisfies AnimationModule;
