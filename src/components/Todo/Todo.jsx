import { useState } from "react";
import "./Todo.css";
import Icon from "../Icon/Icon";
import { CATEGORY_COLORS } from "../../constants/categories";
import { formatShort, todayISO } from "../../utils/dates";

const Todo = ({ todo, removeTodo, completeTodo }) => {
  const [leaving, setLeaving] = useState(false);
  const late = todo.dueDate && !todo.isCompleted && todo.dueDate < todayISO();

  // Toca a animação de saída antes de remover de verdade
  const remove = () => {
    setLeaving(true);
    setTimeout(() => removeTodo(todo.id), 260);
  };

  return (
    <div className={`todo ${todo.isCompleted ? "done" : ""} ${leaving ? "leaving" : ""}`}>
      <div className="todo-inner">
        <button
          className="check"
          onClick={() => completeTodo(todo.id)}
          aria-pressed={todo.isCompleted}
          aria-label={todo.isCompleted ? "Marcar como pendente" : "Concluir tarefa"}
        >
          <Icon name="check" size={13} sw={3} />
        </button>

        <div className="todo-body">
          <span className="todo-text">{todo.text}</span>
          <div className="meta">
            {todo.dueDate && (
              <span className={`due ${late ? "late" : ""}`}>
                <Icon name="calendar" size={13} />
                {formatShort(todo.dueDate)}
              </span>
            )}
            <span className="cat">
              <i className="dot" style={{ background: CATEGORY_COLORS[todo.category] || "#8d8d8d" }} />
              {todo.category}
            </span>
          </div>
        </div>

        <button className="icon-btn" onClick={remove} aria-label="Excluir tarefa">
          <Icon name="trash" size={16} />
        </button>
      </div>
    </div>
  );
};

export default Todo;
