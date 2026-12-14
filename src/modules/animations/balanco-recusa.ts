import type { AnimationModule } from "./types";
export default {
  id: "balanco-recusa",
  name: "Balanço de recusa",
  category: "alertas-e-notificacoes",
  description: "O campo balança como quem diz não, perdendo força a cada ida e volta.",
  tags: ["erro", "senha", "shake", "balanço", "validação"],
  html: `<div class="login" data-effect role="group" aria-label="Entrar"><label for="{{id}}-pin">Senha</label><div class="row"><input id="{{id}}-pin" type="password" value="1234" autocomplete="off" aria-describedby="{{id}}-msg"><button type="button" data-submit>Entrar</button></div><p class="msg" id="{{id}}-msg" role="alert" data-msg="{{text}}"></p></div>`,
  css: `.login{width:300px;max-width:100%;display:flex;flex-direction:column;gap:8px}
.login label{font-size:13px}
.row{display:flex;gap:8px;padding:6px;border-radius:calc(var(--radius) + 4px);background:var(--background);border:1.5px solid transparent;transition:border-color .3s}
.row input{flex:1;min-width:0;border:0;background:transparent;color:#fff;font:inherit;font-size:18px;letter-spacing:.2em;padding:0 10px;outline:none}
.row button{padding:10px 16px}
.msg{margin:0;min-height:1.4em;font-size:13px;color:#ff8a8a;opacity:0;transform:translateY(-4px);transition:opacity .3s,transform .3s}
.login[data-error=true] .row{border-color:#ff6b6b;animation:hub-nao var(--speed) cubic-bezier(.36,.07,.19,.97) both}
.login[data-error=true] .msg{opacity:1;transform:none}
@keyframes hub-nao{0%,100%{transform:translateX(0)}12%{transform:translateX(calc(var(--intensity) * -1))}26%{transform:translateX(calc(var(--intensity) * .8))}40%{transform:translateX(calc(var(--intensity) * -.55))}54%{transform:translateX(calc(var(--intensity) * .32))}68%{transform:translateX(calc(var(--intensity) * -.14))}82%{transform:translateX(calc(var(--intensity) * .05))}}`,
  js: `const box=root.querySelector('.login'),msg=root.querySelector('.msg'),row=root.querySelector('.row'),input=box.querySelector('input');/* Troque pela validação real. Aqui toda tentativa é recusada para demonstrar o movimento. */function refuse(){box.dataset.error='false';void row.offsetWidth;box.dataset.error='true';msg.textContent=msg.dataset.msg;input.focus();}root.querySelector('[data-submit]').onclick=refuse;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();refuse();}};input.oninput=()=>{box.dataset.error='false';};`,
  controls: ["speed", "intensity", "radius", "text"],
  defaults: { speed: 620, intensity: 10, radius: 12, text: "Senha incorreta. Tente de novo." },
} satisfies AnimationModule;
