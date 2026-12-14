import type { AnimationModule } from "./types";
export default {
  id: "menu-hamburguer",
  name: "Menu hambúrguer animado",
  category: "menus-e-navegacao",
  description: "As linhas se juntam no centro e só depois giram para formar o X. Ao fechar, o caminho volta ao contrário.",
  tags: ["hambúrguer", "x", "menu", "morph"],
  html: `<button class="burger" type="button" aria-label="Abrir menu" aria-expanded="false"><span class="halo" aria-hidden="true"></span><span class="l"></span><span class="l"></span><span class="l"></span></button>`,
  css: `.burger{position:relative;width:var(--size);height:var(--size);padding:0;border-radius:50%;background:transparent;color:var(--primary);display:grid;place-items:center}
.burger:active{transform:scale(.94)}
.halo{position:absolute;inset:0;border-radius:50%;background:var(--secondary);transform:scale(.6);opacity:0;transition:transform var(--speed) var(--ease),opacity var(--speed) var(--ease)}
.burger[aria-expanded=true] .halo{transform:scale(1);opacity:1}
.l{position:absolute;left:28%;right:28%;top:50%;height:2.5px;margin-top:-1.25px;border-radius:2px;background:currentColor;
transition:translate calc(var(--speed) * .5) var(--ease) calc(var(--speed) * .5),rotate calc(var(--speed) * .5) var(--ease) 0s,scale calc(var(--speed) * .4) var(--ease) calc(var(--speed) * .4),opacity calc(var(--speed) * .3) linear calc(var(--speed) * .45)}
.l:nth-of-type(2){translate:0 -7px}
.l:nth-of-type(4){translate:0 7px}
.burger[aria-expanded=true] .l{translate:0 0;transition:translate calc(var(--speed) * .5) var(--ease) 0s,rotate calc(var(--speed) * .5) var(--ease) calc(var(--speed) * .5),scale calc(var(--speed) * .4) var(--ease) 0s,opacity calc(var(--speed) * .2) linear 0s}
.burger[aria-expanded=true] .l:nth-of-type(2){rotate:45deg}
.burger[aria-expanded=true] .l:nth-of-type(3){scale:0 1;opacity:0}
.burger[aria-expanded=true] .l:nth-of-type(4){rotate:-45deg}`,
  js: `const button=root.querySelector('.burger');button.onclick=()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',open);button.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');};`,
  controls: ["size", "speed", "easing"],
  defaults: { size: 60, speed: 640, easing: "expressiva" },
} satisfies AnimationModule;
