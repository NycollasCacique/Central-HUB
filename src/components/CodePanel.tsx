import { useEffect, useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import { Check, Copy, Download } from "lucide-react";
import { generate } from "../utils/generate";
import type { Settings, Variant } from "../registry/catalog";

const fileName = (id: string, tab: string) =>
  tab === "React + TypeScript" ? "Menu.tsx" : tab === "CSS" ? `${id}.css` : tab === "JavaScript" ? `${id}.js` : `${id}.html`;

export function CodePanel({ id, variant, settings }: { id: string; variant: Variant; settings: Settings }) {
  const files = generate(variant, settings);
  const [tab, setTab] = useState<string>("Código completo");
  const [status, setStatus] = useState<"" | "copied" | "failed">("");
  const code = files[tab] ?? files["Código completo"];
  const language = tab === "CSS" ? "css" : tab === "JavaScript" ? "javascript" : tab === "React + TypeScript" ? "tsx" : "markup";

  useEffect(() => {
    if (status !== "copied") return;
    const t = setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(t);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([code], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName(id, tab);
    a.click();
    URL.revokeObjectURL(url);
  }
  const note =
    status === "copied"
      ? "Código copiado."
      : status === "failed"
        ? "O navegador bloqueou a cópia. Selecione o código ou baixe o arquivo."
        : tab === "React + TypeScript"
          ? "Componente React com o documento isolado num iframe. Só precisa de React."
          : tab === "Código completo"
            ? "Um arquivo HTML que funciona sozinho, com estilos e script juntos."
            : "Use junto com as outras abas, ou pegue o código completo.";

  return (
    <section className="code" aria-labelledby="code-title">
      <div className="code-head">
        <div>
          <h2 id="code-title">Código</h2>
          <p className="code-note" role="status">{note}</p>
        </div>
        <div className="code-actions">
          <button type="button" className="icon-btn" onClick={download} aria-label={`Baixar ${fileName(id, tab)}`} title={`Baixar ${fileName(id, tab)}`}>
            <Download size={16} />
          </button>
          <button type="button" className="btn primary" onClick={copy}>
            {status === "copied" ? <Check size={15} /> : <Copy size={15} />} {status === "copied" ? "Copiado" : "Copiar código"}
          </button>
        </div>
      </div>
      <div className="code-tabs" role="tablist" aria-label="Formato do código">
        {Object.keys(files).map((t) => (
          <button
            role="tab"
            type="button"
            aria-selected={tab === t}
            key={t}
            onClick={() => {
              setTab(t);
              setStatus("");
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <pre tabIndex={0} aria-label={`Código ${tab}`}>
        <code dangerouslySetInnerHTML={{ __html: Prism.highlight(code, Prism.languages[language], language) }} />
      </pre>
    </section>
  );
}
