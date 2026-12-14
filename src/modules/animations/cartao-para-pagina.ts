import type { AnimationModule } from "./types";

const places = [
  ["Lisboa", "Portugal", "#ff9f6b", "Ladeiras, bondes amarelos e o pôr do sol no miradouro."],
  ["Kyoto", "Japão", "#7cc4ff", "Templos de madeira, jardins de pedra e chá verde."],
  ["Patagônia", "Argentina", "#63e6be", "Geleiras, lagos turquesa e trilhas sem fim."],
  ["Marrakech", "Marrocos", "#ff7ab6", "Mercados cheios de cor, especiarias e pátios internos."],
];

export default {
  id: "cartao-para-pagina",
  name: "Cartão que vira página",
  category: "transicoes-de-paginas",
  description: "O cartão tocado se expande até ocupar a tela inteira e vira a página de detalhes. Ao voltar, encolhe para o mesmo lugar.",
  tags: ["expandir", "elemento compartilhado", "flip", "detalhes", "galeria"],
  added: "2026-12-14",
  html: `<div class="phone"><section class="home" aria-label="{{text}}"><header>{{text}}</header><div class="tiles">${places
    .map(([n, c, col, d]) => `<button type="button" class="tile" style="--c:${col}" data-name="${n}" data-country="${c}" data-desc="${d}"><span>${n}</span></button>`)
    .join("")}</div></section><section class="detail" aria-label="Detalhes" hidden><div class="hero"><button type="button" class="back" aria-label="Voltar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button></div><div class="dc"><small class="country"></small><h3 class="name"></h3><p class="desc"></p><button type="button" class="cta">Ver roteiros</button></div></section></div>`,
  css: `.phone{position:relative;width:290px;height:420px;border-radius:30px;overflow:hidden;background:var(--background);box-shadow:inset 0 0 0 1px #ffffff14}
header{height:60px;display:flex;align-items:center;padding:0 18px;color:#fff;font-weight:700;font-size:18px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 14px}
.tile{height:160px;display:flex;align-items:flex-end;padding:12px;border-radius:18px;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c) 25%,var(--background)));color:#fff;font-weight:700;text-align:left;text-shadow:0 1px 8px #0006}
.tile:active{transform:scale(.97)}
.detail{position:absolute;inset:0;z-index:2;background:var(--background);display:flex;flex-direction:column;will-change:clip-path}
.hero{position:relative;height:46%;flex:none;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c) 25%,var(--background)))}
.back{position:absolute;top:14px;left:14px;display:grid;place-items:center;width:38px;height:38px;padding:0;border-radius:50%;background:#0006;color:#fff;backdrop-filter:blur(6px)}
.back svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.dc{padding:20px;display:flex;flex-direction:column;gap:6px;flex:1}
.dc>*{opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform calc(var(--speed) * .7) var(--ease)}
.detail.shown .dc>*{opacity:1;transform:none}
.detail.shown .dc>:nth-child(2){transition-delay:.06s}
.detail.shown .dc>:nth-child(3){transition-delay:.12s}
.detail.shown .dc>:nth-child(4){transition-delay:.18s}
.country{font-size:12px}
.name{margin:0;color:#fff;font-size:28px;letter-spacing:-.02em}
.desc{margin:0;font-size:14px}
.cta{margin-top:auto}`,
  js: `const phone=root.querySelector('.phone'),detail=root.querySelector('.detail'),home=root.querySelector('.home'),reduce=matchMedia('(prefers-reduced-motion: reduce)');let from=null,anim;const ms=()=>reduce.matches?0:parseFloat(getComputedStyle(root).getPropertyValue('--speed'))||650;const ease=()=>getComputedStyle(root).getPropertyValue('--ease').trim()||'ease';function clipOf(el){const p=phone.getBoundingClientRect(),r=el.getBoundingClientRect();return 'inset('+(r.top-p.top)+'px '+(p.right-r.right)+'px '+(p.bottom-r.bottom)+'px '+(r.left-p.left)+'px round 18px)';}root.querySelectorAll('.tile').forEach(t=>t.onclick=()=>{from=t;detail.style.setProperty('--c',t.style.getPropertyValue('--c'));detail.querySelector('.name').textContent=t.dataset.name;detail.querySelector('.country').textContent=t.dataset.country;detail.querySelector('.desc').textContent=t.dataset.desc;detail.hidden=false;home.inert=true;if(anim)anim.cancel();anim=detail.animate([{clipPath:clipOf(t)},{clipPath:'inset(0px 0px 0px 0px round 30px)'}],{duration:ms(),easing:ease(),fill:'both'});setTimeout(()=>detail.classList.add('shown'),ms()*.55);detail.querySelector('.back').focus({preventScroll:true});});detail.querySelector('.back').onclick=()=>{detail.classList.remove('shown');if(anim)anim.cancel();anim=detail.animate([{clipPath:'inset(0px 0px 0px 0px round 30px)'},{clipPath:clipOf(from)}],{duration:ms()*.85,easing:ease(),fill:'both'});anim.onfinish=()=>{detail.hidden=true;home.inert=false;from.focus({preventScroll:true});};};root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!detail.hidden)detail.querySelector('.back').click();});`,
  controls: ["speed", "easing", "text"],
  labels: { text: "Título da tela" },
  defaults: { speed: 700, easing: "expressiva", text: "Destinos" },
} satisfies AnimationModule;
