import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Heart, Home, Menu, Moon, Search, Settings, Sun, X } from "lucide-react";
import { CategoryIcon, Logo } from "./components/Brand";
import { activeCategories, catalog, categoryCount, upcomingCategories } from "./registry/catalog";
import { usePersisted } from "./utils/storage";
import { Library } from "./modules/library/Library";
import { Detail } from "./components/Detail";

function Settings_({ theme, setTheme, favorites, clear }: { theme: string; setTheme: (t: "dark" | "light") => void; favorites: string[]; clear: () => void }) {
  return (
    <div className="settings">
      <h1>Configurações</h1>
      <p className="lede">Preferências guardadas só neste navegador.</p>
      <section className="settings-block">
        <h2>Aparência</h2>
        <p>O tema muda a interface da biblioteca. As prévias continuam num palco escuro para as cores dos componentes ficarem fiéis.</p>
        <div className="segmented" role="radiogroup" aria-label="Tema">
          <button role="radio" aria-checked={theme === "dark"} onClick={() => setTheme("dark")}>
            <Moon size={16} /> Escuro
          </button>
          <button role="radio" aria-checked={theme === "light"} onClick={() => setTheme("light")}>
            <Sun size={16} /> Claro
          </button>
        </div>
      </section>
      <section className="settings-block">
        <h2>Favoritos</h2>
        <p>{favorites.length ? `${favorites.length} ${favorites.length === 1 ? "componente salvo" : "componentes salvos"} neste navegador.` : "Nenhum favorito salvo ainda."} Nada é enviado para servidor.</p>
        <button
          className="btn"
          disabled={!favorites.length}
          onClick={() => {
            if (window.confirm("Remover todos os favoritos deste navegador?")) clear();
          }}
        >
          Limpar favoritos
        </button>
      </section>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = usePersisted<"dark" | "light">("central-theme", "dark");
  const [favorites, setFavorites] = usePersisted<string[]>("central-favorites", []);
  const [query, setQuery] = useState("");
  const [mobile, setMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#16142a" : "#f4f3fb");
  }, [theme]);
  useEffect(() => {
    setMobile(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const t = event.target;
      if (event.key === "/" && !(t instanceof HTMLInputElement) && !(t instanceof HTMLTextAreaElement) && !(t instanceof HTMLSelectElement)) {
        event.preventDefault();
        document.querySelector<HTMLInputElement>(".global-search input")?.focus();
      }
      if (event.key === "Escape") setMobile(false);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  const toggle = (id: string) => setFavorites((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const libraryProps = { query, setQuery, favorites, toggle };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "open" : ""}`} aria-label="Barra lateral">
        <div className="sidebar-top">
          <Link to="/" className="brand" aria-label="Central de Componentes, início">
            <Logo />
            <span className="brand-name">
              Central
              <small>de componentes</small>
            </span>
          </Link>
          <button className="icon-btn mobile-only" onClick={() => setMobile(false)} aria-label="Fechar menu">
            <X size={18} />
          </button>
        </div>
        <nav aria-label="Navegação principal" className="nav">
          <NavLink to="/" end>
            <Home size={18} strokeWidth={1.8} /> Início
          </NavLink>
          <NavLink to="/favoritos">
            <Heart size={18} strokeWidth={1.8} /> Favoritos
            {favorites.length > 0 && <span className="count">{favorites.length}</span>}
          </NavLink>
          <p className="nav-heading">Categorias</p>
          {activeCategories.map(([id, name, icon]) => (
            <NavLink to={`/categoria/${id}`} key={id}>
              <CategoryIcon name={icon} /> {name}
              <span className="count">{categoryCount(id)}</span>
            </NavLink>
          ))}
          {upcomingCategories.length > 0 && (
            <details className="upcoming">
              <summary>Em breve</summary>
              <ul>
                {upcomingCategories.map(([id, name]) => (
                  <li key={id}>{name}</li>
                ))}
              </ul>
            </details>
          )}
        </nav>
        <div className="sidebar-bottom">
          <NavLink to="/configuracoes">
            <Settings size={18} strokeWidth={1.8} /> Configurações
          </NavLink>
        </div>
      </aside>
      {mobile && <button className="scrim" aria-label="Fechar navegação" onClick={() => setMobile(false)} />}
      <div className="main-shell">
        <header className="topbar">
          <button className="icon-btn mobile-only" aria-label="Abrir menu" onClick={() => setMobile(true)}>
            <Menu size={18} />
          </button>
          <div className="global-search">
            <Search size={16} aria-hidden="true" />
            <input
              aria-label="Pesquisa global"
              placeholder={`Buscar entre ${catalog.length} componentes`}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (location.pathname.startsWith("/componente") || location.pathname === "/configuracoes") navigate("/");
              }}
            />
            <kbd title="Atalho: tecla barra">/</kbd>
          </div>
          <button
            className="icon-btn"
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>
        <main id="conteudo">
          <Routes>
            <Route path="/" element={<Library dashboard {...libraryProps} />} />
            <Route path="/categoria/:category" element={<Library {...libraryProps} />} />
            <Route path="/favoritos" element={<Library favoritesOnly {...libraryProps} />} />
            <Route path="/componente/:id" element={<Detail key={location.pathname} favorites={favorites} toggle={toggle} />} />
            <Route path="/configuracoes" element={<Settings_ theme={theme} setTheme={setTheme} favorites={favorites} clear={() => setFavorites([])} />} />
            <Route
              path="*"
              element={
                <div className="empty">
                  <h1>Esta página não existe</h1>
                  <p>O endereço pode ter mudado. A biblioteca inteira continua no início.</p>
                  <Link to="/" className="btn primary">
                    Voltar ao início
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>
        <footer className="site-footer">
          <span>Central de Componentes, versão 2.1</span>
          <a href="https://github.com/NycollasCacique/Central-HUB" target="_blank" rel="noreferrer">
            Código no GitHub
          </a>
        </footer>
      </div>
    </div>
  );
}
