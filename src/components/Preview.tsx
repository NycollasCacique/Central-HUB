import { useEffect, useMemo, useRef, useState } from "react";
import { generate } from "../utils/generate";
import { defaults, type Settings, type Variant } from "../registry/catalog";

export function Preview({
  variant,
  settings = defaults,
  title = "Prévia do componente",
  lazy = false,
  slow = 1,
  replay = 0,
}: {
  variant: Variant;
  settings?: Settings;
  title?: string;
  /** Só monta o iframe quando ele se aproxima da área visível. */
  lazy?: boolean;
  /** Multiplicador de duração para câmera lenta (afeta só a prévia, nunca o código exportado). */
  slow?: number;
  /** Mude o valor para recarregar a prévia do zero. */
  replay?: number;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!lazy);
  const dynamicProgress = variant === "progresso-circular";
  const stable = JSON.stringify({ ...settings, speed: Math.round(settings.speed * slow), value: dynamicProgress ? 0 : settings.value });
  const document = useMemo(() => {
    const s = JSON.parse(stable) as Settings;
    return generate(variant, { ...s, value: settings.value })["Código completo"];
    // O valor do progresso é enviado por mensagem para não recarregar o iframe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, stable]);
  const update = () => {
    if (dynamicProgress) frame.current?.contentWindow?.postMessage({ type: "hub-progress", value: settings.value }, "*");
  };
  useEffect(update, [dynamicProgress, settings.value, document]);
  useEffect(() => {
    if (visible || !holder.current) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    io.observe(holder.current);
    return () => io.disconnect();
  }, [visible]);

  if (!visible) return <div ref={holder} className="preview-frame preview-wait" aria-hidden="true" />;
  return (
    <iframe
      key={replay}
      ref={frame}
      onLoad={update}
      title={title}
      sandbox="allow-scripts"
      srcDoc={document}
      className="preview-frame"
      loading="lazy"
    />
  );
}
