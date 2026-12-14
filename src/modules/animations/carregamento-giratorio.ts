import type { AnimationModule } from "./types";
export default {
  id: "carregamento-giratorio",
  name: "Carregamento giratório",
  category: "carregamentos",
  description: "Um arco que cresce e encolhe enquanto gira. Parece respirar.",
  tags: ["spinner", "arco", "giro", "espera"],
  html: `<svg class="spinner" viewBox="0 0 50 50" role="status" aria-label="Carregando"><circle class="track" cx="25" cy="25" r="20"/><circle class="arc" cx="25" cy="25" r="20"/></svg>`,
  css: `.spinner{width:var(--size);height:var(--size);animation:hub-giro calc(var(--speed) * 1.35) linear infinite}
.spinner circle{fill:none;stroke-width:var(--thickness);stroke-linecap:round}
.track{stroke:var(--secondary)}
.arc{stroke:var(--primary);stroke-dasharray:90 150;stroke-dashoffset:-35;animation:hub-arco var(--speed) cubic-bezier(.45,0,.55,1) infinite}
@keyframes hub-giro{to{transform:rotate(360deg)}}
@keyframes hub-arco{0%{stroke-dasharray:1 150;stroke-dashoffset:0}50%{stroke-dasharray:90 150;stroke-dashoffset:-35}100%{stroke-dasharray:90 150;stroke-dashoffset:-124}}`,
  js: "",
  controls: ["size", "thickness", "speed"],
  defaults: { size: 52, thickness: 4, speed: 1500 },
} satisfies AnimationModule;
