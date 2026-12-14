import type { AnimationModule } from "./types";

const convs = [
  ["Ana Paula", "Fechado, te mando amanhã cedo.", "Oi! Conseguiu ver o orçamento?", "Vi sim, ficou ótimo."],
  ["Marcos", "Viu o protótipo novo?", "Subi o protótipo novo agora.", "Abrindo aqui, um minuto."],
  ["Time de design", "Reunião às 15h na sala 2.", "Pessoal, reunião às 15h.", "Estarei lá!"],
];

export default {
  id: "troca-de-telas",
  name: "Troca de telas",
  category: "transicoes-de-paginas",
  description: "A nova tela entra pela direita enquanto a anterior recua devagar e escurece, como na navegação de um celular.",
  tags: ["navegação", "push", "parallax", "mobile", "voltar"],
  added: "2026-12-14",
  html: `<div class="phone" data-view="a"><section class="scr a" aria-label="{{text}}"><header>{{text}}</header>${convs
    .map(([n, s, m1, m2]) => `<button type="button" class="conv" data-name="${n}" data-m1="${m1}" data-m2="${m2}"><span class="av" aria-hidden="true">${n[0]}</span><span><b>${n}</b><small>${s}</small></span></button>`)
    .join("")}</section><section class="scr b" aria-label="Conversa" inert><header><button type="button" class="back" aria-label="Voltar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="av sm" aria-hidden="true"></span><span class="who"></span></header><div class="msgs"><p class="bub in m1"></p><p class="bub out m2"></p><p class="bub in m3">Combinado então.</p></div></section></div>`,
  css: `.phone{position:relative;width:290px;height:420px;border-radius:30px;overflow:hidden;background:#000;box-shadow:inset 0 0 0 1px #ffffff14}
.scr{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--background);transition:transform var(--speed) var(--ease),filter var(--speed) var(--ease)}
.b{transform:translateX(100%);box-shadow:-24px 0 40px -24px #000}
.phone[data-view=b] .a{transform:translateX(-30%);filter:brightness(.5)}
.phone[data-view=b] .b{transform:none}
header{display:flex;align-items:center;gap:10px;height:60px;padding:0 18px;color:#fff;font-weight:700;font-size:18px;border-bottom:1px solid color-mix(in srgb,var(--muted) 14%,transparent);flex:none}
.conv{display:flex;align-items:center;gap:12px;width:100%;padding:13px 18px;background:transparent;color:inherit;border-radius:0;text-align:left;font-weight:400}
.conv:hover{filter:none;background:color-mix(in srgb,var(--secondary) 55%,transparent)}
.conv:active{transform:none;background:var(--secondary)}
.conv>span:last-child{display:flex;flex-direction:column;min-width:0}
.conv b{color:#fff}
.conv small{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.av{width:42px;height:42px;border-radius:50%;flex:none;background:var(--secondary);display:grid;place-items:center;color:var(--primary);font-weight:700}
.av.sm{width:32px;height:32px;font-size:13px}
.who{font-size:16px}
.back{display:grid;place-items:center;width:32px;height:32px;margin-left:-8px;padding:0;background:transparent;color:var(--primary);border-radius:10px}
.back svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.msgs{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:16px}
.bub{margin:0;max-width:80%;padding:9px 13px;border-radius:17px;font-size:14px;opacity:0;transform:translateY(10px) scale(.96);transition:opacity .3s ease,transform calc(var(--speed) * .8) var(--ease)}
.bub.in{align-self:flex-start;background:var(--secondary);color:#fff;border-bottom-left-radius:5px;transform-origin:0 100%}
.bub.out{align-self:flex-end;background:var(--primary);color:var(--on-primary);border-bottom-right-radius:5px;transform-origin:100% 100%}
.phone[data-view=b] .bub{opacity:1;transform:none}
.phone[data-view=b] .m1{transition-delay:calc(var(--speed) * .5)}
.phone[data-view=b] .m2{transition-delay:calc(var(--speed) * .7)}
.phone[data-view=b] .m3{transition-delay:calc(var(--speed) * .9)}`,
  js: `const phone=root.querySelector('.phone'),a=root.querySelector('.a'),b=root.querySelector('.b'),back=root.querySelector('.back');let last;root.querySelectorAll('.conv').forEach(c=>c.onclick=()=>{last=c;b.querySelector('.who').textContent=c.dataset.name;b.querySelector('.av').textContent=c.dataset.name[0];b.querySelector('.m1').textContent=c.dataset.m1;b.querySelector('.m2').textContent=c.dataset.m2;phone.dataset.view='b';a.inert=true;b.inert=false;back.focus({preventScroll:true});});back.onclick=()=>{phone.dataset.view='a';b.inert=true;a.inert=false;if(last)last.focus({preventScroll:true});};root.addEventListener('keydown',e=>{if(e.key==='Escape'&&phone.dataset.view==='b')back.click();});`,
  controls: ["speed", "easing", "text"],
  labels: { text: "Título da lista" },
  defaults: { speed: 640, easing: "suave", text: "Mensagens" },
} satisfies AnimationModule;
