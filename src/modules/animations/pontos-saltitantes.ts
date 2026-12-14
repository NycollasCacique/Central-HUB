import type { AnimationModule } from "./types";
export default {
  id: "pontos-saltitantes",
  name: "Pontos saltitantes",
  category: "carregamentos",
  description: "Três pontos que se agacham antes de pular e amassam ao cair, em sequência.",
  tags: ["pontos", "salto", "espera", "squash"],
  html: `<div class="dots" role="status" aria-label="Carregando"><span></span><span></span><span></span></div>`,
  css: `.dots{display:flex;align-items:flex-end;gap:var(--gap);height:calc(var(--size) + var(--intensity) + 8px)}
.dots span{width:var(--size);height:var(--size);border-radius:50%;background:var(--primary);transform-origin:50% 100%;animation:hub-pontos var(--speed) cubic-bezier(.45,0,.55,1) infinite}
.dots span:nth-child(2){animation-delay:calc(var(--speed) * .14);opacity:.85}
.dots span:nth-child(3){animation-delay:calc(var(--speed) * .28);opacity:.7}
@keyframes hub-pontos{
0%,62%,100%{transform:translateY(0) scale(1,1)}
8%{transform:translateY(0) scale(1.18,.78)}
26%{transform:translateY(calc(var(--intensity) * -1)) scale(.9,1.1)}
36%{transform:translateY(calc(var(--intensity) * -1.04)) scale(1,1)}
50%{transform:translateY(0) scale(1.14,.84)}
56%{transform:translateY(0) scale(.96,1.04)}}`,
  js: "",
  controls: ["size", "gap", "intensity", "speed"],
  defaults: { size: 14, gap: 10, intensity: 18, speed: 1500 },
} satisfies AnimationModule;
