import "./Sidebar.css";
import Icon from "../Icon/Icon";
import Share from "../Share/Share";

const Sidebar = ({ tab, setTab, todos }) => {
  const pending = todos.filter((t) => !t.isCompleted);
  const items = [
    ["tasks", "Caixa de entrada", "inbox", pending.length],
    ["agenda", "Agenda", "calendar", pending.filter((t) => t.dueDate).length],
    ["projects", "Projetos", "folder", null],
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">
          <Icon name="check" size={14} sw={3.2} />
        </span>
        Tarefas
      </div>

      <nav>
        {items.map(([key, label, icon, count]) => (
          <button key={key} className={`nav-item ${tab === key ? "on" : ""}`} onClick={() => setTab(key)}>
            <Icon name={icon} />
            {label}
            {count > 0 && <span className="nav-count">{count}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <Share todos={todos} />
      </div>
    </aside>
  );
};

export default Sidebar;
