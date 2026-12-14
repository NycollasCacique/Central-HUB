import type { AnimationModule } from "./types";
export default {
  id: "abas-deslizantes",
  name: "Abas deslizantes",
  category: "seletores-e-abas",
  description: "O marcador estica até a nova aba antes de se ajustar, como um elástico.",
  tags: ["abas", "seleção", "marcador", "elástico", "tabs"],
  html: `<div class="tabs" role="tablist" aria-label="Seções"><span class="marker" aria-hidden="true"></span>{{tabs}}</div><div class="panels">{{panels}}</div>`,
  css: `.tabs{position:relative;display:flex;max-width:100%;overflow-x:auto;padding:5px;gap:2px;background:var(--background);border-radius:calc(var(--radius) + 5px);scrollbar-width:none}
.tabs button{position:relative;z-index:1;white-space:nowrap;background:transparent;color:var(--muted);font-weight:500;padding:10px 18px;border-radius:var(--radius);transition:color calc(var(--speed) * .6) var(--ease)}
.tabs button:hover{filter:none;color:#fff}
.tabs button[aria-selected=true]{color:var(--on-primary)}
.marker{position:absolute;left:0;top:5px;bottom:5px;width:0;background:var(--primary);border-radius:var(--radius);will-change:transform,width}
.panels{min-height:24px}
[role=tabpanel]{padding:4px 12px;color:var(--muted);animation:hub-painel calc(var(--speed) * .9) var(--ease) both}
@keyframes hub-painel{from{opacity:0;transform:translateY(6px)}}`,
  js: `const tabs=[...root.querySelectorAll('[role=tab]')],marker=root.querySelector('.marker'),panels=[...root.querySelectorAll('[role=tabpanel]')];let active=0,anim;const reduce=matchMedia('(prefers-reduced-motion: reduce)');const box=el=>({x:el.offsetLeft,w:el.offsetWidth});function place(){const b=box(tabs[active]);marker.style.width=b.w+'px';marker.style.transform='translateX('+b.x+'px)';}function select(i){if(i===active){place();return;}const from=box(tabs[active]),to=box(tabs[i]);active=i;tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;panels[n].hidden=n!==i;});place();if(reduce.matches||!marker.animate)return;const left=Math.min(from.x,to.x),right=Math.max(from.x+from.w,to.x+to.w),cs=getComputedStyle(root);const ms=parseFloat(cs.getPropertyValue('--speed'))||500;if(anim)anim.cancel();anim=marker.animate([{transform:'translateX('+from.x+'px)',width:from.w+'px'},{transform:'translateX('+left+'px)',width:(right-left)+'px',offset:.45},{transform:'translateX('+to.x+'px)',width:to.w+'px'}],{duration:ms,easing:cs.getPropertyValue('--ease').trim()||'ease'});}tabs.forEach((t,i)=>{t.onclick=()=>select(i);t.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();select(n);tabs[n].focus();}};});new ResizeObserver(place).observe(root.querySelector('.tabs'));place();if(document.fonts)document.fonts.ready.then(place);`,
  controls: ["speed", "easing", "radius", "tabLabels"],
  defaults: { speed: 620, easing: "suave", radius: 12 },
} satisfies AnimationModule;
