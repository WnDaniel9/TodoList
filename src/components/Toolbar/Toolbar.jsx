import "./Toolbar.css";
import Icon from "../Icon/Icon";
import { CATEGORIES } from "../../constants/categories";

const Toolbar = ({ search, setSearch, filter, setFilter, cat, setCat, sort, setSort }) => (
  <div className="toolbar glass">
    <label className="search">
      <Icon name="search" size={16} />
      <input id="search-input" placeholder="Pesquisar  ( / )" value={search} onChange={(e) => setSearch(e.target.value)} />
    </label>
    <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Status">
      <option value="All">Todas</option>
      <option value="Incomplete">Pendentes</option>
      <option value="Completed">Concluídas</option>
    </select>
    <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Categoria">
      <option value="All">Todas as categorias</option>
      {CATEGORIES.map((c) => (
        <option key={c}>{c}</option>
      ))}
    </select>
    <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
      <option value="Manual">Manual (arrastar)</option>
      <option value="Date">Por data</option>
      <option value="Priority">Por prioridade</option>
      <option value="Asc">A a Z</option>
      <option value="Desc">Z a A</option>
    </select>
  </div>
);

export default Toolbar;
