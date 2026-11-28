import "./Sidebar.css";
import Icon from "../Icon/Icon";
import Logo from "../Logo/Logo";

const Sidebar = ({ tab, setTab, todos, trashCount, pinned, togglePin, openPalette }) => {
  const pending = todos.filter((t) => !t.isCompleted);
  const main = [
    ["tasks", "Caixa de entrada", "inbox", pending.length],
    ["agenda", "Agenda", "calendar", pending.filter((t) => t.dueDate).length],
    ["projects", "Projetos", "folder", 0],
    ["stats", "Estatísticas", "chart", 0],
  ];
  const bottom = [
    ["trash", "Lixeira", "trash", trashCount],
    ["settings", "Ajustes", "settings", 0],
    ["about", "Sobre", "info", 0],
  ];

  const item = ([key, label, icon, count]) => (
    <button
      key={key}
      className={`nav-item ${tab === key ? "on" : ""}`}
      onClick={() => setTab(key)}
      title={label}
      aria-current={tab === key ? "page" : undefined}
    >
      <Icon name={icon} />
      <span className="label">{label}</span>
      {count > 0 && <span className="nav-count label">{count}</span>}
    </button>
  );

  return (
    <aside className={`sidebar glass refract ${pinned ? "pinned" : ""}`}>
      <div className="brand" onClick={() => window.location.reload()} title="Recarregar página">
        <Logo size={34} />
        <span className="brand-name label">To Do List</span>
        <button className={`pin label ${pinned ? "on" : ""}`} onClick={togglePin} aria-label="Fixar barra lateral" title="Fixar barra lateral">
          <Icon name="pin" size={15} />
        </button>
      </div>

      <button className="nav-item palette-btn" onClick={openPalette} title="Comandos (Ctrl K)">
        <Icon name="command" />
        <span className="label">Comandos</span>
        <kbd className="label">Ctrl K</kbd>
      </button>

      <nav>{main.map(item)}</nav>

      <div className="sidebar-foot">
        {bottom.map(item)}
      </div>
    </aside>
  );
};

export default Sidebar;
