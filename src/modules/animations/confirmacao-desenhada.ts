import type { AnimationModule } from "./types";
export default {
  id: "confirmacao-desenhada",
  name: "Confirmação desenhada",
  category: "alertas-e-notificacoes",
  description: "O círculo se desenha, o check aparece em seguida e um anel se expande para fechar o gesto.",
  tags: ["check", "sucesso", "desenho", "traço", "confirmado"],
  html: `<div class="mark" data-effect><svg viewBox="0 0 64 64" role="img" aria-label="Confirmado"><circle class="ring" cx="32" cy="32" r="26" pathLength="100"/><path class="tick" d="M20 33l8 8 16-18" pathLength="100"/></svg><span class="burst" aria-hidden="true"></span></div><button type="button" class="hub-ghost" data-replay>Repetir</button>`,
  css: `.mark{position:relative;width:var(--size);height:var(--size);display:grid;place-items:center}
.mark svg{width:100%;height:100%;fill:none;stroke:var(--primary);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;animation:hub-pop calc(var(--speed) * .6) cubic-bezier(.34,1.56,.64,1) calc(var(--speed) * 1.45) both}
.ring{transform-origin:center;transform:rotate(-90deg);animation:hub-draw var(--speed) cubic-bezier(.65,0,.35,1) both}
.tick{animation:hub-draw calc(var(--speed) * .6) cubic-bezier(.22,1,.36,1) calc(var(--speed) * .85) both;stroke-width:3.6}
.burst{position:absolute;inset:0;border-radius:50%;border:2px solid var(--primary);opacity:0;animation:hub-burst calc(var(--speed) * 1.1) cubic-bezier(.22,1,.36,1) calc(var(--speed) * 1.4) both}
@keyframes hub-draw{from{stroke-dasharray:100;stroke-dashoffset:100}to{stroke-dasharray:100;stroke-dashoffset:0}}
@keyframes hub-pop{0%{transform:scale(1)}40%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes hub-burst{0%{transform:scale(.9);opacity:.6}100%{transform:scale(1.55);opacity:0}}`,
  js: `root.querySelector('[data-replay]').onclick=()=>{root.querySelector('[data-effect]').getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play();});};`,
  controls: ["size", "speed"],
  defaults: { size: 96, speed: 760 },
} satisfies AnimationModule;
