import "./Trash.css";
import Icon from "../Icon/Icon";
import { CATEGORY_COLORS } from "../../constants/categories";

const Trash = ({ trash, restore, deleteForever, emptyTrash }) => {
  if (!trash.length) {
    return (
      <div className="empty">
        <p>A lixeira está vazia.</p>
        <small>Tarefas excluídas ficam aqui até você apagar de vez.</small>
      </div>
    );
  }
  return (
    <section className="trash glass spot">
      {trash.map((t) => (
        <div key={t.id} className="trash-row">
          <div>
            <span>{t.text}</span>
            <div className="meta">
              <i className="dot" style={{ background: CATEGORY_COLORS[t.category] || "#8d8d8d" }} />
              {t.category} · excluída em {new Date(t.deletedAt).toLocaleDateString("pt-BR")}
            </div>
          </div>
          <button className="btn btn-ghost" onClick={() => restore(t.id)}>
            <Icon name="restore" size={15} /> Restaurar
          </button>
          <button className="icon-btn danger" onClick={() => deleteForever(t.id)} aria-label="Excluir definitivamente">
            <Icon name="x" size={16} />
          </button>
        </div>
      ))}
      <div className="trash-foot">
        <button className="btn btn-ghost" onClick={emptyTrash}>
          Esvaziar lixeira
        </button>
      </div>
    </section>
  );
};

export default Trash;
