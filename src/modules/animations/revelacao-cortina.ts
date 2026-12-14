import type { AnimationModule } from "./types";
export default {
  id: "revelacao-cortina",
  name: "Revelação cortina",
  category: "entradas-e-revelacoes",
  description: "Um bloco de cor atravessa o espaço e, ao sair, deixa o texto no lugar.",
  tags: ["cortina", "revelar", "bloco", "editorial", "wipe"],
  html: `<div class="curtain" data-effect><span class="txt">{{text}}</span><span class="block" aria-hidden="true"></span></div><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.curtain{position:relative;display:inline-block;padding:4px 10px;overflow:hidden}
.txt{display:block;font-size:var(--fontSize);font-weight:800;line-height:1.1;letter-spacing:-.02em;color:#fff;animation:hub-txt var(--speed) steps(1,end) both}
.block{position:absolute;inset:0;background:var(--primary);border-radius:4px;transform:{{curtainScale}}(0);animation:hub-cortina var(--speed) cubic-bezier(.77,0,.18,1) both}
@keyframes hub-cortina{0%{transform:{{curtainScale}}(0);transform-origin:{{curtainFrom}}}48%{transform:{{curtainScale}}(1);transform-origin:{{curtainFrom}}}52%{transform:{{curtainScale}}(1);transform-origin:{{curtainTo}}}100%{transform:{{curtainScale}}(0);transform-origin:{{curtainTo}}}}
@keyframes hub-txt{0%{opacity:0}50%{opacity:1}}`,
  js: `root.querySelector('[data-replay]').onclick=()=>{root.querySelector('[data-effect]').getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play();});};`,
  controls: ["speed", "direction", "fontSize", "text"],
  defaults: { speed: 1300, fontSize: 34, direction: "left", text: "Revelado com calma." },
} satisfies AnimationModule;
