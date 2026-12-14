# Central de Componentes

Biblioteca de componentes de interface com animações ajustadas à mão, em português brasileiro. Cada componente tem prévia ao vivo, personalização de cores, duração e curva de movimento, e código exportável que funciona sozinho.

**Online:** https://nycollascacique.github.io/Central-HUB/

## O que tem

- **37 componentes** em 14 categorias: menus inferiores e laterais, botões, carregamentos, alertas, indicadores, navegação, abas, painéis, entradas, textos animados, cartões interativos, formulários e transições de páginas.
- **Laboratório de curvas** na página inicial: um gráfico de easing ao vivo com quadros fantasmas (onion skin) mostrando o espaçamento do movimento.
- **Prévias que sempre cabem**: se um componente for maior que o palco, a prévia reduz o zoom até caber, sem barra de rolagem. Isso vale só para a prévia; o código exportado não muda.
- **Playground** em cada componente: duração, curva (suave, elástica, expressiva, linear), cores e formas, com câmera lenta (4×) e botão de repetir. A câmera lenta muda só a prévia; o código exportado mantém a duração real.
- **Código pronto**: HTML completo autônomo, abas separadas de HTML, CSS e JavaScript, e versão React + TypeScript para os menus.
- Temas claro e escuro, favoritos salvos no navegador, navegação por teclado e respeito à preferência de movimento reduzido.

## Executar

Requer Node.js 22 ou superior.

```sh
npm install
npm run dev
```

No Windows, `iniciar.cmd` também abre o servidor de desenvolvimento.

```sh
npm test          # testes de registro, busca, geração de código e movimento
npm run build     # build de produção em dist/
```

O deploy no GitHub Pages é automático a cada push na `main` (`.github/workflows/deploy.yml`).

## Verificação no navegador

Com o build servido localmente:

```sh
npm run build
npx vite preview --port 4173
```

Em outro terminal:

```sh
npm run test:browser              # fluxos do app: busca, favoritos, tema, menus, câmera lenta, mobile
node scripts/verify-animations.mjs  # os 31 componentes modulares: teclado e estados
```

Por padrão os scripts usam o Edge. Para outro navegador, defina `BROWSER_CHANNEL=chrome` ou `BROWSER_PATH=/caminho/do/navegador`.

## Organização

```text
src/
  App.tsx                    Layout, navegação e rotas
  registry/catalog.ts        Categorias, curvas, padrões e cadastro dos componentes
  modules/animations/        Um arquivo por componente (HTML, CSS, JS, controles e padrões)
  modules/library/           Página inicial, categorias e cards
  components/
    CurveLab.tsx             Laboratório de curvas e seletor de curva
    Detail.tsx               Playground de personalização
    Preview.tsx              Prévia isolada em iframe, com carregamento sob demanda
    CodePanel.tsx            Abas de código, cópia e download
    Brand.tsx                Logo e ícones das categorias
  utils/
    generate.ts              Geração dos menus inferiores
    bezier.ts                Avaliação de curvas cubic-bezier
  styles/app.css             Design system e responsividade
tests/                       Testes automatizados (Vitest)
scripts/                     Verificação no navegador (Playwright)
```

## Cadastrar um componente

1. Crie um arquivo em `src/modules/animations/` com `id`, `name`, `category`, `description`, `tags`, `html`, `css`, `js`, `controls` e `defaults`. Opcionais: `labels` e `units` (rótulos e unidades próprios dos controles) e `added` (data de entrada, que define a ordem em "Mais recentes").
2. Use as variáveis CSS disponíveis: `--primary`, `--secondary`, `--background`, `--on-primary`, `--muted`, `--speed`, `--ease`, `--size`, `--width`, `--height`, `--thickness`, `--gap`, `--radius`, `--intensity`, `--scale` e `--fontSize`. Os seletores são isolados automaticamente com o prefixo do componente.
3. Defina em `defaults` a duração e a curva certas para o tipo de movimento. Como referência: loops entre 1,2 e 2 segundos, transições de resposta entre 500 e 700 ms, entradas entre 900 ms e 1,3 s.
4. Deixe o estado final como estilo base e anime a partir dele (`@keyframes ... { from { ... } }`). Assim o componente continua completo quando o movimento reduzido está ativo.
5. Importe o arquivo em `src/modules/animations/index.ts`. Categoria, contagem, busca e filtros são derivados do registro. Categorias sem componentes ficam em "Em breve" na barra lateral.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS 4 (apenas a base), React Router, Lucide, Prism, Vitest e Playwright. Tipografia: Bricolage Grotesque e JetBrains Mono, servidas localmente.
