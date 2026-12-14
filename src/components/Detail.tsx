import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, RotateCcw, Turtle } from "lucide-react";
import { catalog, categories, settingsFor, type Settings } from "../registry/catalog";
import { animations } from "../modules/animations";
import { Preview } from "./Preview";
import { CodePanel } from "./CodePanel";
import { EasingPicker } from "./CurveLab";
import { CategoryIcon } from "./Brand";

type Range = [keyof Settings, string, number, number, number, string];

const MENU_CONTROLS: (keyof Settings)[] = ["speed", "easing", "intensity", "radius", "iconSize", "width", "count"];
const ranges: Range[] = [
  ["speed", "Duração", 150, 3000, 10, "ms"],
  ["intensity", "Intensidade", 0, 30, 1, "px"],
  ["radius", "Arredondamento", 0, 36, 1, "px"],
  ["iconSize", "Tamanho dos ícones", 16, 30, 1, "px"],
  ["width", "Largura", 240, 600, 10, "px"],
  ["count", "Quantidade de itens", 3, 5, 1, ""],
  ["size", "Tamanho", 8, 180, 1, "px"],
  ["height", "Altura", 2, 30, 1, "px"],
  ["thickness", "Espessura", 1, 14, 1, "px"],
  ["gap", "Espaço entre pontos", 2, 30, 1, "px"],
  ["value", "Percentual", 0, 100, 1, "%"],
  ["scale", "Escala inicial", 1, 1.25, 0.01, "×"],
  ["fontSize", "Tamanho do texto", 16, 72, 1, "px"],
  ["start", "Valor inicial", -1000, 5000, 10, ""],
  ["end", "Valor final", -1000, 50000, 10, ""],
];
const textLabels: Partial<Record<keyof Settings, string>> = {
  text: "Texto",
  successText: "Texto de sucesso",
  tabLabels: "Abas (separe com |)",
};
const colors = [
  ["primary", "Principal"],
  ["secondary", "Secundária"],
  ["background", "Superfície"],
  ["icons", "Texto e ícones"],
] as const;

const seconds = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} s` : `${ms} ms`);

export function Detail({ favorites, toggle }: { favorites: string[]; toggle: (id: string) => void }) {
  const { id } = useParams();
  const entry = catalog.find((e) => e.id === id);
  const [settings, setSettings] = useState<Settings>(() => settingsFor(entry));
  const [slow, setSlow] = useState(false);
  const [replay, setReplay] = useState(0);

  if (!entry)
    return (
      <div className="empty">
        <h1>Componente não encontrado</h1>
        <p>Ele pode ter mudado de nome. Procure na biblioteca.</p>
        <Link className="btn primary" to="/">Voltar à biblioteca</Link>
      </div>
    );

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings((s) => ({ ...s, [key]: value }));
  const mod = animations.find((m) => m.id === entry.variant);
  const controls = mod ? mod.controls : MENU_CONTROLS.filter((k) => k !== "intensity" || ["slide", "liquid", "float", "bubble"].includes(entry.variant));
  const cat = categories.find((c) => c[0] === entry.category);
  const saved = favorites.includes(entry.id);
  const motionRanges = ranges.filter(([k]) => k === "speed" && controls.includes(k));
  const shapeRanges = ranges.filter(([k]) => k !== "speed" && controls.includes(k));
  const texts = controls.filter((k) => k in textLabels);
  const isMenu = !mod;

  const renderRange = ([key, baseLabel, min, max, step, baseUnit]: Range) => {
    const label = entry.labels?.[key] ?? baseLabel;
    const unit = entry.units?.[key] ?? baseUnit;
    return (
    <label className="range" key={key}>
      <span className="range-top">
        {label}
        <output>{key === "speed" ? seconds(settings.speed) : `${settings[key]}${unit}`}</output>
      </span>
      <input type="range" aria-label={label} min={min} max={max} step={step} value={settings[key] as number} onChange={(e) => set(key, Number(e.target.value) as never)} />
    </label>
    );
  };

  return (
    <div className="detail">
      <Link className="back" to={`/categoria/${entry.category}`}>
        <ArrowLeft size={16} /> {cat?.[1]}
      </Link>
      <header className="detail-head">
        <div>
          <h1>{entry.name}</h1>
          <p className="lede">{entry.description}</p>
          <ul className="tags" aria-label="Tags">
            {cat && (
              <li className="tag-cat">
                <CategoryIcon name={cat[2]} size={14} /> {cat[1]}
              </li>
            )}
            {entry.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <button className={`btn ${saved ? "saved" : ""}`} aria-pressed={saved} onClick={() => toggle(entry.id)}>
          <Heart size={16} fill={saved ? "currentColor" : "none"} /> {saved ? "Nos favoritos" : "Favoritar"}
        </button>
      </header>

      <div className="playground">
        <section className="stage" aria-label="Prévia ao vivo">
          <div className="stage-bar">
            <span className="stage-title">
              <span className="live" aria-hidden="true" /> Prévia ao vivo
              {slow && <span className="slow-badge">4× mais lento</span>}
            </span>
            <div className="stage-tools">
              <button type="button" className={`tool ${slow ? "on" : ""}`} aria-pressed={slow} onClick={() => setSlow(!slow)} title="Assistir em câmera lenta">
                <Turtle size={16} /> Câmera lenta
              </button>
              <button type="button" className="tool" onClick={() => setReplay((r) => r + 1)} title="Recomeçar a prévia">
                <RotateCcw size={15} /> Repetir
              </button>
            </div>
          </div>
          <Preview variant={entry.variant} settings={settings} slow={slow ? 4 : 1} replay={replay} title={`Prévia de ${entry.name}`} />
          <p className="stage-foot">{isMenu ? "Clique nos ícones ou use Tab e as setas do teclado." : "Interaja com o componente. A câmera lenta muda só a prévia, o código mantém a duração real."}</p>
        </section>

        <section className="panel" aria-label="Personalizar">
          <div className="panel-group">
            <h2>Movimento</h2>
            {motionRanges.map(renderRange)}
            {controls.includes("easing") && (
              <div className="field">
                <span className="field-label">Curva</span>
                <EasingPicker value={settings.easing} onChange={(e) => set("easing", e)} />
              </div>
            )}
            {controls.includes("direction") && (
              <label className="field">
                <span className="field-label">Direção</span>
                <select value={settings.direction} onChange={(e) => set("direction", e.target.value as Settings["direction"])}>
                  <option value="left">Da esquerda</option>
                  <option value="right">Da direita</option>
                  <option value="top">De cima</option>
                  <option value="bottom">De baixo</option>
                </select>
              </label>
            )}
          </div>

          <div className="panel-group">
            <h2>Cores</h2>
            <div className="swatches">
              {colors.map(([key, label]) => (
                <label key={key} className="swatch">
                  <input type="color" value={settings[key]} onChange={(e) => set(key, e.target.value)} aria-label={`Cor ${label.toLowerCase()}`} />
                  <span>
                    {label}
                    <small>{settings[key]}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {(shapeRanges.length > 0 || texts.length > 0) && (
            <div className="panel-group">
              <h2>{texts.length ? "Forma e conteúdo" : "Forma"}</h2>
              {texts.map((k) => (
                <label className="field" key={k}>
                  <span className="field-label">{entry.labels?.[k] ?? textLabels[k]}</span>
                  <input type="text" aria-label={entry.labels?.[k] ?? textLabels[k]} value={String(settings[k])} onChange={(e) => set(k, e.target.value as never)} />
                </label>
              ))}
              {shapeRanges.map(renderRange)}
            </div>
          )}

          <button type="button" className="btn ghost reset" onClick={() => setSettings(settingsFor(entry))}>
            <RotateCcw size={14} /> Restaurar padrão
          </button>
        </section>
      </div>

      <CodePanel id={entry.id} variant={entry.variant} settings={settings} />
    </div>
  );
}
