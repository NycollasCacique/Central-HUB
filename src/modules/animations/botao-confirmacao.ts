import type { AnimationModule } from "./types";
export default {
  id: "botao-confirmacao",
  name: "Botão de confirmação",
  category: "botoes-animados",
  description: "O botão vira um círculo enquanto processa e se abre de novo com o check desenhado.",
  tags: ["botão", "enviar", "processando", "sucesso", "estados"],
  html: `<button class="confirm" type="button" data-state="idle"><span class="label">{{text}}</span><svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg><span class="done"><span class="done-in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg>{{successText}}</span></span></button><p class="status" role="status"></p><button type="button" class="hub-ghost" data-reset>Reiniciar</button>`,
  css: `.confirm{position:relative;height:52px;padding:0;border-radius:999px;overflow:hidden;white-space:nowrap;display:flex;align-items:center;justify-content:center;transition:width var(--speed) var(--ease),background calc(var(--speed) * .6) ease,transform .2s}
.label{display:inline-flex;align-items:center;transition:opacity calc(var(--speed) * .35) ease,transform calc(var(--speed) * .5) var(--ease)}
.done{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transform:translateY(8px);transition:opacity calc(var(--speed) * .35) ease,transform calc(var(--speed) * .5) var(--ease)}
.done-in{display:inline-flex;align-items:center;gap:8px}
.done svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.done path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset calc(var(--speed) * .7) ease calc(var(--speed) * .35)}
.spin{position:absolute;top:14px;left:50%;margin-left:-12px;width:24px;height:24px;opacity:0;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:40 60;transition:opacity .2s}
.confirm[data-state=loading] .label{opacity:0;transform:scale(.8)}
.confirm[data-state=loading] .spin{opacity:1;animation:hub-spin 900ms linear infinite}
.confirm[data-state=done] .label{opacity:0}
.confirm[data-state=done] .done{opacity:1;transform:none}
.confirm[data-state=done] .done path{stroke-dashoffset:0}
.status{margin:0;min-height:1.4em;font-size:13px}
@keyframes hub-spin{to{transform:rotate(360deg)}}`,
  js: `const button=root.querySelector('.confirm'),label=root.querySelector('.label'),done=root.querySelector('.done'),status=root.querySelector('.status'),reset=root.querySelector('[data-reset]');let generation=0;const pad=56;const doneIn=root.querySelector('.done-in');const widthOf=el=>el.offsetWidth+pad;button.style.width=widthOf(label)+'px';/* Troque esta espera pela Promise da sua ação real. */async function action(){await new Promise(r=>setTimeout(r,1400));}button.onclick=async()=>{if(button.dataset.state!=='idle')return;const token=++generation;button.disabled=true;button.dataset.state='loading';button.style.width='52px';status.textContent='Processando…';try{await action();if(token!==generation)return;button.dataset.state='done';button.style.width=widthOf(doneIn)+'px';status.textContent='Concluído.';}catch{button.dataset.state='idle';button.style.width=widthOf(label)+'px';status.textContent='Não deu certo. Tente de novo.';button.disabled=false;}};reset.onclick=()=>{generation++;button.disabled=false;button.dataset.state='idle';button.style.width=widthOf(label)+'px';status.textContent='';};if(document.fonts)document.fonts.ready.then(()=>{if(button.dataset.state==='idle')button.style.width=widthOf(label)+'px';});`,
  controls: ["speed", "easing", "text", "successText"],
  defaults: { speed: 620, easing: "suave", text: "Enviar pedido", successText: "Pedido enviado" },
} satisfies AnimationModule;
