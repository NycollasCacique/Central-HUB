import type { AnimationModule } from "./types";
export default {
  id: "barra-deslizante",
  name: "Barra deslizante",
  category: "carregamentos",
  description: "Dois segmentos atravessam o trilho em ritmos diferentes, com um brilho correndo por dentro.",
  tags: ["barra", "progresso indeterminado", "trilho", "brilho"],
  html: `<div class="track" role="status" aria-label="Carregando"><span class="a"></span><span class="b"></span></div>`,
  css: `.track{position:relative;width:var(--width);max-width:100%;height:var(--height);border-radius:999px;overflow:hidden;background:var(--secondary)}
.track span{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:linear-gradient(90deg,var(--primary),color-mix(in srgb,var(--primary) 55%,#fff) 60%,var(--primary));will-change:transform}
.a{width:42%;animation:hub-barra-a var(--speed) cubic-bezier(.65,.05,.36,1) infinite}
.b{width:18%;animation:hub-barra-b var(--speed) cubic-bezier(.16,.84,.44,1) infinite;animation-delay:calc(var(--speed) * .52);opacity:.75}
@keyframes hub-barra-a{from{transform:translateX(-105%)}to{transform:translateX(245%)}}
@keyframes hub-barra-b{from{transform:translateX(-110%)}to{transform:translateX(560%)}}`,
  js: "",
  controls: ["width", "height", "speed"],
  defaults: { width: 300, height: 6, speed: 2000 },
} satisfies AnimationModule;
