import { useState } from "react";
import "./Todo.css";
import Icon from "../Icon/Icon";
import TaskEditor from "../TaskEditor/TaskEditor";
import { CATEGORY_COLORS, PRIORITIES } from "../../constants/categories";
import { formatShort, todayISO } from "../../utils/dates";

const Todo = ({ todo, completeTodo, removeTodo, updateTodo, onFocus, dnd }) => {
  const [leaving, setLeaving] = useState(false);
  const [popped, setPopped] = useState(false);
  const [editing, setEditing] = useState(false);
  const [addingSub, setAddingSub] = useState(false);
  const [subText, setSubText] = useState("");

  const prio = todo.priority || 4;
  const subs = todo.subtasks || [];
  const late = todo.dueDate && !todo.isCompleted && todo.dueDate < todayISO();

  const toggle = () => {
    if (!todo.isCompleted) {
      setPopped(true);
      setTimeout(() => setPopped(false), 650);
    }
    completeTodo(todo.id);
  };
  const remove = () => {
    setLeaving(true);
    setTimeout(() => removeTodo(todo.id), 260);
  };
  const setSubs = (next) => updateTodo(todo.id, { subtasks: next });
  const addSub = (e) => {
    e.preventDefault();
    if (!subText.trim()) return;
    setSubs([...subs, { id: Date.now() + Math.random(), text: subText.trim(), done: false }]);
    setSubText("");
  };

  if (editing) {
    return (
      <div className="todo editing">
        <TaskEditor
          initial={todo}
          onSave={(data) => {
            updateTodo(todo.id, data);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  const cls = ["todo", todo.isCompleted && "done", leaving && "leaving", dnd?.dragId === todo.id && "dragging"];
  if (dnd && dnd.overId === todo.id && dnd.dragId !== todo.id) cls.push("over");

  return (
    <div
      className={cls.filter(Boolean).join(" ")}
      draggable={!!dnd}
      onDragStart={(e) => {
        dnd.start(todo.id);
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(todo.id));
      }}
      onDragOver={(e) => {
        if (!dnd) return;
        e.preventDefault();
        dnd.over(todo.id);
      }}
      onDrop={(e) => {
        if (!dnd) return;
        e.preventDefault();
        dnd.drop();
      }}
      onDragEnd={() => dnd?.end()}
    >
      <div className="todo-inner">
        {dnd && (
          <span className="grip" aria-hidden="true">
            <Icon name="grip" size={14} />
          </span>
        )}

        <button
          className={`check ${popped ? "pop" : ""}`}
          style={{ "--prio": PRIORITIES[prio].color }}
          onClick={toggle}
          aria-pressed={todo.isCompleted}
          aria-label={todo.isCompleted ? "Marcar como pendente" : "Concluir tarefa"}
        >
          <Icon name="check" size={14} sw={3.4} />
        </button>

        <div className="todo-body" onDoubleClick={() => setEditing(true)}>
          <span className="todo-text">{todo.text}</span>
          <div className="meta">
            {prio < 4 && (
              <span className="prio" style={{ color: PRIORITIES[prio].color }}>
                {PRIORITIES[prio].short}
              </span>
            )}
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
            {subs.length > 0 && (
              <span className="due">
                <Icon name="subtask" size={13} />
                {subs.filter((s) => s.done).length}/{subs.length}
              </span>
            )}
            {todo.focusSessions > 0 && <span className="due">{todo.focusSessions}x foco</span>}
          </div>

          {subs.length > 0 && (
            <ul className="subs">
              {subs.map((s) => (
                <li key={s.id} className={s.done ? "sub-done" : ""}>
                  <button
                    className="subcheck"
                    aria-pressed={s.done}
                    aria-label="Concluir subtarefa"
                    onClick={() => setSubs(subs.map((x) => (x.id === s.id ? { ...x, done: !x.done } : x)))}
                  >
                    <Icon name="check" size={10} sw={3.6} />
                  </button>
                  <span>{s.text}</span>
                  <button className="sub-x" aria-label="Remover subtarefa" onClick={() => setSubs(subs.filter((x) => x.id !== s.id))}>
                    <Icon name="x" size={12} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {addingSub && (
            <form className="sub-form" onSubmit={addSub} onKeyDown={(e) => e.key === "Escape" && setAddingSub(false)}>
              <input autoFocus placeholder="Nova subtarefa" value={subText} onChange={(e) => setSubText(e.target.value)} />
            </form>
          )}
        </div>

        <div className="row-actions">
          {!todo.isCompleted && (
            <button className="icon-btn" onClick={() => onFocus(todo.id)} aria-label="Modo foco" title="Modo foco">
              <Icon name="play" size={15} />
            </button>
          )}
          <button className="icon-btn" onClick={() => setAddingSub((v) => !v)} aria-label="Adicionar subtarefa" title="Subtarefa">
            <Icon name="subtask" size={15} />
          </button>
          <button className="icon-btn" onClick={() => setEditing(true)} aria-label="Editar tarefa" title="Editar">
            <Icon name="edit" size={15} />
          </button>
          <button className="icon-btn danger" onClick={remove} aria-label="Excluir tarefa" title="Excluir">
            <Icon name="trash" size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Todo;
