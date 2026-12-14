import type { AnimationModule } from "./types";
export default {
  id: "gaveta-em-camadas",
  name: "Gaveta em camadas",
  category: "menus-laterais",
  description: "A tela recua e encolhe para o lado, revelando o menu por baixo, e os itens chegam um de cada vez.",
  tags: ["drawer", "gaveta", "profundidade", "mobile", "menu lateral"],
  added: "2026-12-14",
  html: `<div class="phone" data-open="false"><nav class="drawer" aria-label="Menu" inert><strong class="who">Olá, Marina</strong><button type="button" class="d-it">Início</button><button type="button" class="d-it">Pedidos</button><button type="button" class="d-it">Favoritos</button><button type="button" class="d-it">Ajuda</button></nav><section class="screen"><header><button type="button" class="burger" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button><strong>{{text}}</strong></header><div class="sk"><i></i><i></i><i class="s"></i><i></i><i class="s"></i></div><button type="button" class="shade" aria-label="Fechar menu" tabindex="-1"></button></section></div>`,
  css: `.phone{position:relative;width:290px;height:420px;border-radius:30px;overflow:hidden;background:var(--secondary);box-shadow:inset 0 0 0 1px #ffffff14}
.drawer{position:absolute;inset:0;padding:64px 24px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.who{color:#fff;font-size:20px;margin-bottom:18px;opacity:0;transform:translateX(-14px);transition:opacity .3s,transform var(--speed) var(--ease)}
.d-it{background:transparent;color:#fff;font-weight:500;padding:10px 0;border-radius:0;opacity:0;transform:translateX(-14px);transition:opacity .3s,transform var(--speed) var(--ease)}
.d-it:hover{filter:none;color:var(--primary)}
.phone[data-open=true] .who,.phone[data-open=true] .d-it{opacity:1;transform:none}
.phone[data-open=true] .who{transition-delay:calc(var(--speed) * .2)}
.phone[data-open=true] .d-it:nth-of-type(1){transition-delay:calc(var(--speed) * .28)}
.phone[data-open=true] .d-it:nth-of-type(2){transition-delay:calc(var(--speed) * .34)}
.phone[data-open=true] .d-it:nth-of-type(3){transition-delay:calc(var(--speed) * .40)}
.phone[data-open=true] .d-it:nth-of-type(4){transition-delay:calc(var(--speed) * .46)}
.screen{position:absolute;inset:0;background:var(--background);border-radius:30px;transform-origin:0 50%;transition:transform var(--speed) var(--ease),border-radius var(--speed) var(--ease),box-shadow var(--speed);box-shadow:0 0 0 #0000}
.phone[data-open=true] .screen{transform:translateX(64%) scale(.84);box-shadow:-24px 0 50px -20px #000c}
.screen header{display:flex;align-items:center;gap:12px;height:64px;padding:0 16px;color:#fff;font-size:17px}
.burger{width:40px;height:40px;padding:0;border-radius:12px;background:var(--secondary);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:5px}
.burger span{display:block;width:16px;height:2px;border-radius:2px;background:#fff}
.burger span:last-child{width:10px;margin-left:-6px}
.sk{display:grid;gap:12px;padding:8px 16px}
.sk i{display:block;height:70px;border-radius:14px;background:var(--secondary)}
.sk i.s{height:14px;width:60%;border-radius:7px}
.shade{position:absolute;inset:0;width:100%;height:100%;padding:0;border-radius:0;background:transparent;opacity:0;pointer-events:none}
.phone[data-open=true] .shade{pointer-events:auto}
.shade:active{transform:none}`,
  js: `const phone=root.querySelector('.phone'),drawer=root.querySelector('.drawer'),burger=root.querySelector('.burger'),shade=root.querySelector('.shade');function set(open){phone.dataset.open=open;drawer.inert=!open;burger.setAttribute('aria-expanded',open);if(open)setTimeout(()=>drawer.querySelector('.d-it').focus({preventScroll:true}),parseFloat(getComputedStyle(root).getPropertyValue('--speed'))*.5||0);else burger.focus({preventScroll:true});}burger.onclick=()=>set(true);shade.onclick=()=>set(false);drawer.querySelectorAll('.d-it').forEach(b=>b.onclick=()=>set(false));root.addEventListener('keydown',e=>{if(e.key==='Escape'&&phone.dataset.open==='true')set(false);});`,
  controls: ["speed", "easing", "text"],
  labels: { text: "Título da tela" },
  defaults: { speed: 680, easing: "suave", text: "Início" },
} satisfies AnimationModule;
