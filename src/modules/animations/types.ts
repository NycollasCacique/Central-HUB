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
}
