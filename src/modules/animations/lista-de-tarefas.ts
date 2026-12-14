import type { AnimationModule } from "./types";

const tasks = [
  ["Revisar a proposta", true],
  ["Responder o cliente", false],
  ["Publicar a versão nova", false],
] as const;

export default {
  id: "lista-de-tarefas",
  name: "Lista de tarefas",
  category: "formularios-e-campos",
  description: "A caixa afunda e volta, o check se desenha e um traço risca a tarefa da esquerda para a direita.",
  tags: ["checkbox", "tarefas", "to-do", "riscar", "marcar"],
  added: "2026-12-14",
  html: `<div class="todo"><header><strong>{{text}}</strong><span class="count" aria-live="polite"></span></header><ul>${tasks
    .map(([t, on]) => `<li><label><input type="checkbox"${on ? " checked" : ""}><span class="box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></span><span class="t">${t}</span></label></li>`)
    .join("")}</ul><div class="bar" aria-hidden="true"><i></i></div></div>`,
  css: `.todo{width:var(--width);max-width:100%;padding:20px;border-radius:var(--radius);background:var(--background);box-shadow:inset 0 0 0 1px #ffffff0d}
header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
header strong{color:#fff;font-size:18px}
.count{font-size:12px;font-variant-numeric:tabular-nums}
ul{list-style:none;margin:0;padding:0}
label{position:relative;display:flex;align-items:center;gap:12px;padding:11px 4px;cursor:pointer}
input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.box{width:22px;height:22px;flex:none;border-radius:7px;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--muted) 55%,transparent);display:grid;place-items:center;transition:background-color calc(var(--speed) * .4) ease,box-shadow calc(var(--speed) * .4) ease}
.box svg{width:16px;height:16px;fill:none;stroke:var(--on-primary);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.box path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset calc(var(--speed) * .7) var(--ease) calc(var(--speed) * .15)}
input:checked+.box{background:var(--primary);box-shadow:inset 0 0 0 1.5px var(--primary)}
input:checked+.box path{stroke-dashoffset:0}
.box.pop{animation:hub-afunda var(--speed) cubic-bezier(.34,1.56,.64,1)}
input:focus-visible+.box{outline:2px solid var(--primary);outline-offset:3px}
.t{position:relative;color:#fff;transition:color var(--speed) ease}
.t::after{content:"";position:absolute;left:-2px;right:-2px;top:54%;height:1.5px;border-radius:2px;background:var(--muted);transform:scaleX(0);transform-origin:left;transition:transform var(--speed) var(--ease) calc(var(--speed) * .2)}
input:checked~.t{color:var(--muted)}
input:checked~.t::after{transform:scaleX(1)}
.bar{height:4px;margin-top:12px;border-radius:4px;background:var(--secondary);overflow:hidden}
.bar i{display:block;height:100%;background:var(--primary);transform-origin:left;transform:scaleX(var(--p,0));transition:transform var(--speed) var(--ease)}
@keyframes hub-afunda{0%{transform:scale(1)}35%{transform:scale(.8)}100%{transform:scale(1)}}`,
  js: `const boxes=[...root.querySelectorAll('input')],count=root.querySelector('.count'),bar=root.querySelector('.bar');function update(){const done=boxes.filter(b=>b.checked).length;count.textContent=done+' de '+boxes.length;bar.style.setProperty('--p',done/boxes.length);}boxes.forEach(b=>b.addEventListener('change',()=>{const box=b.nextElementSibling;box.classList.remove('pop');void box.offsetWidth;box.classList.add('pop');update();}));update();`,
  controls: ["width", "speed", "easing", "radius", "text"],
  labels: { text: "Título da lista" },
  defaults: { width: 310, speed: 600, easing: "suave", radius: 18, text: "Hoje" },
} satisfies AnimationModule;
