import type { AnimationModule } from "./types";
export default {
  id: "carregamento-conico",
  name: "Carregamento cônico",
  category: "carregamentos",
  description: "Um rastro em degradê que termina numa ponta arredondada, como um cometa em órbita.",
  tags: ["cônico", "degradê", "cometa", "órbita"],
  html: `<div class="cone" role="status" aria-label="Carregando"><span class="head"></span></div>`,
  css: `.cone{position:relative;width:var(--size);height:var(--size);border-radius:50%;animation:hub-conico var(--speed) linear infinite}
.cone::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent 8%,color-mix(in srgb,var(--primary) 40%,transparent) 55%,var(--primary));-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - var(--thickness)),#000 calc(100% - var(--thickness) + .5px));mask:radial-gradient(farthest-side,transparent calc(100% - var(--thickness)),#000 calc(100% - var(--thickness) + .5px))}
.cone::after{content:"";position:absolute;inset:0;border-radius:50%;border:var(--thickness) solid var(--secondary);opacity:.6;z-index:-1}
.head{position:absolute;top:0;left:50%;width:var(--thickness);height:var(--thickness);margin-left:calc(var(--thickness) / -2);border-radius:50%;background:var(--primary);box-shadow:0 0 calc(var(--thickness) * 3) var(--primary)}
@keyframes hub-conico{to{transform:rotate(360deg)}}`,
  js: "",
  controls: ["size", "thickness", "speed"],
  defaults: { size: 60, thickness: 5, speed: 1200 },
} satisfies AnimationModule;
