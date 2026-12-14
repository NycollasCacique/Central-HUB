import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, Search, SlidersHorizontal, X } from "lucide-react";
import {
  activeCategories,
  catalog,
  categories,
  filterCatalog,
  settingsFor,
  type Entry,
} from "../../registry/catalog";
import { Preview } from "../../components/Preview";
import { CurveLab } from "../../components/CurveLab";
import { CategoryIcon } from "../../components/Brand";

const categoryName = (id: string) => categories.find((c) => c[0] === id)?.[1] ?? "";

function Card({ entry, saved, toggle }: { entry: Entry; saved: boolean; toggle: (id: string) => void }) {
  return (
    <article className="card">
      <div className="card-stage">
        <Preview lazy variant={entry.variant} settings={settingsFor(entry)} title={`Prévia de ${entry.name}`} />
        <button
          className={`fav ${saved ? "saved" : ""}`}
          aria-label={`${saved ? "Desfavoritar" : "Favoritar"} ${entry.name}`}
          aria-pressed={saved}
          onClick={() => toggle(entry.id)}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-meta">
        <div className="card-title-row">
          <Link to={`/componente/${entry.id}`} className="card-title">
            {entry.name}
          </Link>
          <Link to={`/componente/${entry.id}`} className="card-tune" aria-label={`Personalizar ${entry.name}`} title="Personalizar">
            <SlidersHorizontal size={15} />
          </Link>
        </div>
        <p>{entry.description}</p>
        <span className="card-foot">
          {categoryName(entry.category)}
          {entry.technologies.includes("React + TypeScript") && <span className="tsx">com versão React</span>}
        </span>
      </div>
    </article>
  );
}

export function Library({
  dashboard = false,
  favoritesOnly = false,
  query,
  setQuery,
  favorites,
  toggle,
}: {
  dashboard?: boolean;
  favoritesOnly?: boolean;
  query: string;
  setQuery: (s: string) => void;
  favorites: string[];
  toggle: (id: string) => void;
}) {
  const { category } = useParams();
  const [technology, setTechnology] = useState("");
  const [order, setOrder] = useState("recent");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [featured, setFeatured] = useState(false);
  const cat = categories.find((c) => c[0] === category);

  const base = catalog.filter(
    (e) => (!category || e.category === category) && (!categoryFilter || e.category === categoryFilter) && (!featured || e.featured),
  );
  const entries = filterCatalog(base, query, technology, favoritesOnly || onlySaved ? favorites : undefined, order);
  const filtered = Boolean(query || technology || categoryFilter || onlySaved || featured);

  const clearAll = () => {
    setQuery("");
    setTechnology("");
    setCategoryFilter("");
    setOnlySaved(false);
    setFeatured(false);
  };

  return (
    <>
      {dashboard ? (
        <section className="hero">
          <div className="hero-copy">
            <h1>Interfaces que se movem no tempo certo.</h1>
            <p className="lede">
              {catalog.length} componentes com duração e curva ajustadas à mão. Experimente aqui, mude as cores e o ritmo e leve o código pronto para o seu projeto.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#biblioteca" onClick={(e) => { e.preventDefault(); document.getElementById("biblioteca")?.scrollIntoView({ behavior: "smooth" }); }}>
                Explorar a biblioteca
              </a>
              <button className="btn ghost" onClick={() => { setFeatured(true); document.getElementById("biblioteca")?.scrollIntoView({ behavior: "smooth" }); }}>
                Ver os destaques
              </button>
            </div>
            <ul className="hero-facts">
              <li><strong>{activeCategories.length}</strong> categorias</li>
              <li><strong>4</strong> curvas de movimento</li>
              <li><strong>0</strong> dependências no código exportado</li>
            </ul>
          </div>
          <CurveLab />
        </section>
      ) : (
        <header className="page-head">
          {cat && (
            <span className="page-icon">
              <CategoryIcon name={cat[2]} size={22} />
            </span>
          )}
          <div>
            <h1>{favoritesOnly ? "Favoritos" : cat?.[1] ?? "Categoria não encontrada"}</h1>
            <p className="lede">
              {favoritesOnly
                ? "Os componentes que você quer manter por perto. Ficam salvos neste navegador."
                : cat?.[3] ?? "Escolha uma categoria na barra lateral."}
            </p>
          </div>
        </header>
      )}

      <section className="library" id="biblioteca" aria-labelledby="lib-title">
        <div className="library-head">
          <h2 id="lib-title">
            {dashboard ? "Biblioteca" : favoritesOnly ? "Salvos" : "Componentes"} <span className="tally">{entries.length}</span>
          </h2>
          {dashboard && (
            <div className="tabs-inline" role="tablist" aria-label="Coleção">
              <button role="tab" aria-selected={!featured} onClick={() => setFeatured(false)}>Todos</button>
              <button role="tab" aria-selected={featured} onClick={() => setFeatured(true)}>Destaques</button>
            </div>
          )}
        </div>

        <div className="filterbar">
          <label className="filter-search">
            <Search size={16} aria-hidden="true" />
            <input aria-label="Pesquisar no catálogo" placeholder="Nome, descrição ou tag" value={query} onChange={(e) => setQuery(e.target.value)} />
            {query && (
              <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}>
                <X size={14} />
              </button>
            )}
          </label>
          {!category && !favoritesOnly && (
            <select aria-label="Filtrar categoria" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">Todas as categorias</option>
              {activeCategories.map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          )}
          <select aria-label="Filtrar tecnologia" value={technology} onChange={(e) => setTechnology(e.target.value)}>
            <option value="">Qualquer tecnologia</option>
            {[...new Set(catalog.flatMap((e) => e.technologies))].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select aria-label="Ordenar componentes" value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="recent">Mais recentes</option>
            <option value="alpha">Nome, de A a Z</option>
          </select>
          {!favoritesOnly && (
            <button
              type="button"
              className={`toggle-btn ${onlySaved ? "on" : ""}`}
              aria-label="Mostrar só favoritos"
              aria-pressed={onlySaved}
              title="Mostrar só favoritos"
              onClick={() => setOnlySaved(!onlySaved)}
            >
              <Heart size={16} fill={onlySaved ? "currentColor" : "none"} />
            </button>
          )}
        </div>

        {entries.length ? (
          <div className="grid">
            {entries.map((entry) => (
              <Card key={entry.id} entry={entry} saved={favorites.includes(entry.id)} toggle={toggle} />
            ))}
          </div>
        ) : (
          <div className="empty">
            {favoritesOnly && !favorites.length ? (
              <>
                <h2>Nenhum favorito ainda</h2>
                <p>Toque no coração de um componente para guardar aqui.</p>
                <Link className="btn primary" to="/">Explorar a biblioteca</Link>
              </>
            ) : !base.length && !filtered ? (
              <>
                <h2>Esta categoria ainda está vazia</h2>
                <p>Os primeiros componentes dela estão em produção. Enquanto isso, veja o que já está pronto.</p>
                <Link className="btn primary" to="/">Ver a biblioteca</Link>
              </>
            ) : (
              <>
                <h2>Nada encontrado com esses filtros</h2>
                <p>Tente outra palavra ou remova algum filtro.</p>
                <button className="btn primary" onClick={clearAll}>Limpar filtros</button>
              </>
            )}
          </div>
        )}
      </section>
    </>
  );
}
