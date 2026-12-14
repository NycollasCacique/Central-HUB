import type { AnimationModule } from "./types";
export default {
  id: "rotulo-flutuante",
  name: "Rótulo flutuante",
  category: "formularios-e-campos",
  description: "O rótulo sobe e encolhe quando o campo recebe foco, a linha cresce do centro e um check se desenha quando o e-mail é válido.",
  tags: ["input", "label", "campo", "validação", "formulário"],
  added: "2026-12-14",
  html: `<div class="fields"><div class="f"><input id="{{id}}-n" type="text" placeholder=" " autocomplete="off"><label for="{{id}}-n">Nome completo</label><span class="line" aria-hidden="true"></span></div><div class="f" data-valid="false"><input id="{{id}}-e" type="email" placeholder=" " autocomplete="off" aria-describedby="{{id}}-hint"><label for="{{id}}-e">E-mail</label><span class="line" aria-hidden="true"></span><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></div><p class="hint" id="{{id}}-hint">Digite um e-mail válido para ver o check.</p></div>`,
  css: `.fields{width:var(--width);max-width:100%;display:grid;gap:14px}
.f{position:relative}
.f input{width:100%;height:60px;padding:24px 44px 6px 16px;border:0;border-radius:var(--radius);background:var(--background);color:#fff;font:inherit;font-size:16px;outline:none;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--muted) 20%,transparent);transition:box-shadow calc(var(--speed) * .6) ease}
.f input:focus{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--primary) 55%,transparent)}
.f label{position:absolute;left:16px;top:50%;transform:translateY(-50%);transform-origin:left center;pointer-events:none;color:var(--muted);transition:transform var(--speed) var(--ease),color calc(var(--speed) * .6) ease}
.f input:focus+label,.f input:not(:placeholder-shown)+label{transform:translateY(-122%) scale(.78)}
.f input:focus+label{color:var(--primary)}
.line{position:absolute;left:16px;right:16px;bottom:0;height:2px;border-radius:2px;background:var(--primary);transform:scaleX(0);transition:transform var(--speed) var(--ease)}
.f input:focus~.line{transform:scaleX(1)}
.ok{position:absolute;right:16px;top:50%;width:20px;height:20px;margin-top:-10px;fill:none;stroke:var(--primary);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.ok path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset calc(var(--speed) * 1.1) var(--ease)}
.f[data-valid=true] .ok path{stroke-dashoffset:0}
.hint{margin:0;font-size:12px}`,
  js: `const mail=root.querySelector('input[type=email]');mail.addEventListener('input',()=>{mail.parentElement.dataset.valid=String(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(mail.value));});`,
  controls: ["width", "speed", "easing", "radius"],
  defaults: { width: 320, speed: 520, easing: "suave", radius: 12 },
} satisfies AnimationModule;
