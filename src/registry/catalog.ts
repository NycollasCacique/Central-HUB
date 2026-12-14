import { animations } from "../modules/animations";

/** Cor do palco onde as prévias acontecem (igual nos dois temas). */
export const STAGE = "#13121f";

export const categories = [
  ["menus-inferiores", "Menus inferiores", "PanelBottom", "Barras de navegação para telas de celular, cada uma com um jeito próprio de marcar a página atual."],
  ["botoes-animados", "Botões animados", "MousePointerClick", "Botões que mostram o que está acontecendo depois do clique."],
  ["carregamentos", "Carregamentos", "LoaderCircle", "Indicadores de espera que acalmam em vez de apressar."],
  ["alertas-e-notificacoes", "Alertas e notificações", "BellRing", "Respostas visuais para acertos e erros."],
  ["indicadores-e-numeros", "Indicadores e números", "Gauge", "Números e progresso que chegam ao valor final com suavidade."],
  ["menus-e-navegacao", "Menus e navegação", "Menu", "Peças de navegação que mudam de forma."],
  ["seletores-e-abas", "Seletores e abas", "PanelTop", "Trocas de seção com um marcador que acompanha a escolha."],
  ["paineis-e-acordeoes", "Painéis e acordeões", "ListCollapse", "Conteúdo que abre e fecha sem pulos."],
  ["entradas-e-revelacoes", "Entradas e revelações", "Sparkles", "Formas de apresentar um bloco quando ele aparece."],
  ["textos-animados", "Textos animados", "Type", "Títulos que entram palavra por palavra."],
  ["menus-laterais", "Menus laterais", "PanelLeft", "Navegação lateral recolhível."],
  ["cartoes-interativos", "Cartões interativos", "SquareStack", "Cartões que respondem ao toque e ao cursor."],
  ["formularios-e-campos", "Formulários e campos", "TextCursorInput", "Campos com rótulos, validação e foco animados."],
  ["transicoes-de-paginas", "Transições de páginas", "ArrowRightLeft", "Passagens entre telas."],
] as const;

export type CategoryId = (typeof categories)[number][0];
export type Variant = string;

export const easings = {
  suave: { label: "Suave", hint: "Desacelera no final. Boa para quase tudo.", bezier: [0.22, 1, 0.36, 1] },
  elastica: { label: "Elástica", hint: "Passa um pouco do ponto e volta.", bezier: [0.34, 1.56, 0.64, 1] },
  expressiva: { label: "Expressiva", hint: "Arranca devagar, acelera e freia.", bezier: [0.83, 0, 0.17, 1] },
  linear: { label: "Linear", hint: "Velocidade constante. Ideal para giros.", bezier: [0, 0, 1, 1] },
} as const;
export type Easing = keyof typeof easings;
export const easingCss = (e: Easing) => {
  const b = (easings[e] ?? easings.suave).bezier;
  return `cubic-bezier(${b.join(", ")})`;
};

export interface Settings {
  size: number; height: number; thickness: number; gap: number; value: number;
  text: string; successText: string; tabLabels: string; direction: "left" | "right" | "top" | "bottom";
  scale: number; fontSize: number; start: number; end: number;
  primary: string;
  secondary: string;
  background: string;
  icons: string;
  speed: number;
  easing: Easing;
  intensity: number;
  radius: number;
  iconSize: number;
  width: number;
  count: number;
}

export const defaults: Settings = {
  size: 64, height: 6, thickness: 4, gap: 8, value: 65,
  text: "Experimente a animação", successText: "Confirmado", tabLabels: "Visão geral|Projetos|Equipe",
  direction: "left", scale: 1.04, fontSize: 32, start: 0, end: 1250,
  primary: "#ffc94d",
  secondary: "#2c2950",
  background: "#1f1d36",
  icons: "#a6a2cc",
  speed: 560,
  easing: "suave",
  intensity: 12,
  radius: 20,
  iconSize: 22,
  width: 380,
  count: 5,
};

export interface Entry {
  id: string;
  name: string;
  description: string;
  category: string;
  variant: Variant;
  tags: string[];
  added: string;
  featured: boolean;
  technologies: string[];
  /** Ajustes próprios deste componente (duração, curva, tamanhos). */
  preset: Partial<Settings>;
  /** Rótulos próprios para os controles de texto. */
  labels?: Partial<Record<keyof Settings, string>>;
  units?: Partial<Record<keyof Settings, string>>;
}

const menus: { id: string; name: string; description: string; variant: string; tags: string[]; preset: Partial<Settings> }[] = [
  { id: "selecao-deslizante", name: "Seleção deslizante", description: "Uma cápsula desliza até o item escolhido e o ícone sobe de leve.", variant: "slide", tags: ["cápsula", "suave", "indicador", "seleção"], preset: { speed: 620, easing: "suave" } },
  { id: "elevacao-liquida", name: "Elevação líquida", description: "A barra abre um recorte e o item ativo sobe por dentro dele.", variant: "liquid", tags: ["orgânico", "líquido", "curva", "recorte"], preset: { speed: 680, easing: "elastica", intensity: 14 } },
  { id: "icone-flutuante", name: "Ícone flutuante", description: "O ícone escolhido sai da barra e flutua acima dela, deixando um ponto no lugar.", variant: "float", tags: ["elevação", "circular", "ícone", "flutuar"], preset: { speed: 660, easing: "elastica", intensity: 16 } },
  { id: "preenchimento-animado", name: "Preenchimento animado", description: "Um círculo de cor cresce a partir do centro do ícone.", variant: "fill", tags: ["circular", "preenchimento", "cor"], preset: { speed: 520, easing: "suave" } },
  { id: "rotulo-expansivel", name: "Rótulo expansível", description: "O item ativo se alarga e mostra o nome. Mais contexto só quando você precisa.", variant: "expand", tags: ["texto", "expansão", "rótulo", "contexto"], preset: { speed: 600, easing: "suave" } },
  { id: "bolha-flutuante", name: "Bolha flutuante", description: "Uma bolha macia salta de um item para o outro.", variant: "bubble", tags: ["elástico", "bolha", "indicador", "salto"], preset: { speed: 700, easing: "elastica" } },
];

export const catalog: Entry[] = menus.map((item, i) => ({
  ...item,
  category: "menus-inferiores",
  added: `2026-11-${String(10 + i).padStart(2, "0")}`,
  featured: [0, 2, 5].includes(i),
  technologies: ["HTML", "CSS", "JavaScript", "React + TypeScript"],
}));

const featuredModules = ["botao-confirmacao", "abas-deslizantes", "texto-com-foco", "cartao-inclinacao", "troca-de-telas", "holofote-no-cursor", "interruptor-elastico", "cartao-para-pagina"];
catalog.push(
  ...animations.map((m) => ({
    id: m.id,
    name: m.name,
    description: m.description,
    category: m.category,
    variant: m.id,
    tags: m.tags,
    added: m.added ?? "2026-11-17",
    featured: featuredModules.includes(m.id),
    technologies: ["HTML", "CSS", "JavaScript"],
    preset: m.defaults ?? {},
    labels: m.labels,
    units: m.units,
  })),
);

/** Configuração inicial de um componente: padrões gerais + ajustes do próprio componente. */
export const settingsFor = (entry: Pick<Entry, "preset"> | undefined): Settings => ({
  ...defaults,
  ...(entry?.preset ?? {}),
});

export const categoryCount = (id: string) => catalog.filter((e) => e.category === id).length;
export const activeCategories = categories.filter(([id]) => categoryCount(id) > 0);
export const upcomingCategories = categories.filter(([id]) => categoryCount(id) === 0);

export const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function filterCatalog(
  entries: Entry[],
  query: string,
  technology = "",
  favorites?: string[],
  order = "recent",
) {
  const q = normalize(query.trim());
  return entries
    .filter(
      (e) =>
        normalize([e.name, e.description, ...e.tags].join(" ")).includes(q) &&
        (!technology || e.technologies.includes(technology)) &&
        (!favorites || favorites.includes(e.id)),
    )
    .sort((a, b) =>
      order === "alpha"
        ? a.name.localeCompare(b.name, "pt-BR")
        : b.added.localeCompare(a.added) || a.name.localeCompare(b.name, "pt-BR"),
    );
}
