import type { Settings } from "../../registry/catalog";

export interface AnimationModule {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  html: string;
  css: string;
  js: string;
  /** Controles exibidos no playground. */
  controls: (keyof Settings)[];
  /** Ajustes padrão deste componente (duração, curva, tamanhos, textos). */
  defaults?: Partial<Settings>;
  /** Rótulos próprios para controles de texto no playground. */
  labels?: Partial<Record<keyof Settings, string>>;
  /** Unidades próprias para controles deslizantes (ex.: graus). */
  units?: Partial<Record<keyof Settings, string>>;
  /** Data de entrada na biblioteca (AAAA-MM-DD). */
  added?: string;
}
