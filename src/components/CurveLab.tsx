import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { easings, easingCss, type Easing } from "../registry/catalog";
import { bezierEasing } from "../utils/bezier";

const DURATION = 1500;
const HOLD = 700;
const GHOSTS = 10;
// Área do gráfico (viewBox 320 x 260).
const gx = (t: number) => 34 + t * 266;
const gy = (p: number) => 222 - p * 122;

/** Mini ícone da curva, usado nos seletores. */
export function CurveGlyph({ easing, size = 22 }: { easing: Easing; size?: number }) {
  const [x1, y1, x2, y2] = easings[easing].bezier;
  const m = (x: number, y: number) => `${(3 + x * 18).toFixed(1)} ${(19 - y * 14).toFixed(1)}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="curve-glyph">
      <path d={`M${m(0, 0)} C${m(x1, y1)} ${m(x2, y2)} ${m(1, 1)}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EasingPicker({ value, onChange, label = "Curva" }: { value: Easing; onChange: (e: Easing) => void; label?: string }) {
  return (
    <div className="easing-picker" role="radiogroup" aria-label={label}>
      {(Object.keys(easings) as Easing[]).map((key) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          title={easings[key].hint}
          className={value === key ? "on" : ""}
          onClick={() => onChange(key)}
        >
          <CurveGlyph easing={key} />
          {easings[key].label}
        </button>
      ))}
    </div>
  );
}

/** Gráfico de curva ao vivo, com quadros fantasmas mostrando o espaçamento do movimento. */
export function CurveLab() {
  const [easing, setEasing] = useState<Easing>("elastica");
  const [copied, setCopied] = useState(false);
  const fn = useMemo(() => bezierEasing(easings[easing].bezier), [easing]);
  const dot = useRef<SVGCircleElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const playhead = useRef<SVGLineElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [x1, y1, x2, y2] = easings[easing].bezier;

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();
    const paint = (t: number) => {
      const p = fn(t);
      dot.current?.setAttribute("cx", String(gx(t)));
      dot.current?.setAttribute("cy", String(gy(p)));
      playhead.current?.setAttribute("x1", String(gx(t)));
      playhead.current?.setAttribute("x2", String(gx(t)));
      const w = (track.current?.clientWidth ?? 0) - 28;
      if (ball.current) ball.current.style.transform = `translateX(${(p * w).toFixed(2)}px)`;
    };
    if (reduce) {
      paint(1);
      return;
    }
    const loop = (now: number) => {
      const cycle = (now - start) % (DURATION + HOLD * 2);
      const t = cycle < HOLD ? 0 : Math.min(1, (cycle - HOLD) / DURATION);
      paint(t);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [fn]);

  const ghosts = Array.from({ length: GHOSTS + 1 }, (_, i) => fn(i / GHOSTS));
  const css = easingCss(easing);

  async function copy() {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure className="curve-lab" aria-label="Laboratório de curvas de animação">
      <svg viewBox="0 0 320 252" className="curve-graph" role="img" aria-label={`Gráfico da curva ${easings[easing].label}: progresso ao longo do tempo`}>
        {[0, 0.5, 1, 1.5].map((v) => (
          <g key={v}>
            <line x1={gx(v / 1.5)} x2={gx(v / 1.5)} y1={gy(-0.1)} y2={gy(1.6)} className="grid" />
            <line x1={gx(0)} x2={gx(1)} y1={gy(v)} y2={gy(v)} className="grid" />
          </g>
        ))}
        <line x1={gx(0)} x2={gx(1)} y1={gy(0)} y2={gy(0)} className="axis" />
        <line x1={gx(0)} x2={gx(0)} y1={gy(0)} y2={gy(1.6)} className="axis" />
        <text x={gx(1)} y={gy(0) + 22} textAnchor="end" className="axis-label">tempo</text>
        <text x={gx(0) - 10} y={gy(1)} textAnchor="end" dominantBaseline="middle" className="axis-label">100%</text>
        <text x={gx(0) - 10} y={gy(0)} textAnchor="end" dominantBaseline="middle" className="axis-label">0</text>
        <line ref={playhead} x1={gx(0)} x2={gx(0)} y1={gy(-0.1)} y2={gy(1.6)} className="playhead" />
        <line x1={gx(0)} y1={gy(0)} x2={gx(x1)} y2={gy(y1)} className="handle-line" />
        <line x1={gx(1)} y1={gy(1)} x2={gx(x2)} y2={gy(y2)} className="handle-line" />
        <path d={`M${gx(0)} ${gy(0)} C${gx(x1)} ${gy(y1)} ${gx(x2)} ${gy(y2)} ${gx(1)} ${gy(1)}`} className="curve" />
        <rect x={gx(x1) - 4} y={gy(y1) - 4} width="8" height="8" className="handle" transform={`rotate(45 ${gx(x1)} ${gy(y1)})`} />
        <rect x={gx(x2) - 4} y={gy(y2) - 4} width="8" height="8" className="handle" transform={`rotate(45 ${gx(x2)} ${gy(y2)})`} />
        <circle ref={dot} cx={gx(0)} cy={gy(0)} r="6" className="runner" />
      </svg>

      <div className="onion" ref={track} aria-hidden="true">
        {ghosts.map((p, i) => (
          <span key={`${easing}-${i}`} className="ghost" style={{ left: `calc(${(p * 100).toFixed(2)}% - ${(p * 28).toFixed(2)}px)`, opacity: 0.16 + (i / GHOSTS) * 0.34 }} />
        ))}
        <span className="ball" ref={ball} />
      </div>

      <figcaption>
        <EasingPicker value={easing} onChange={setEasing} label="Escolha a curva do gráfico" />
        <p className="lab-hint">{easings[easing].hint} Cada círculo apagado é um quadro: juntos, o movimento está devagar; separados, rápido.</p>
        <div className="lab-code">
          <code>{css}</code>
          <button type="button" onClick={copy} aria-label="Copiar curva">
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
