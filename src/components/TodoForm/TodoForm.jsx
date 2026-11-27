import { useState, useRef, useEffect } from "react";
import "./TodoForm.css";
import Icon from "../Icon/Icon";
import { CATEGORIES } from "../../constants/categories";

const TodoForm = ({ addTodo }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("Pessoal");
  const [dueDate, setDueDate] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    setValue("");
    setDueDate("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value.trim(), category, dueDate);
    setValue("");
    setDueDate("");
    inputRef.current?.focus();
  };

  if (!open) {
    return (
      <button className="add-btn" onClick={() => setOpen(true)}>
        <span className="plus">
          <Icon name="plus" size={14} sw={2.5} />
        </span>
        Adicionar tarefa
      </button>
    );
  }

  return (
    <form className="composer" onSubmit={handleSubmit} onKeyDown={(e) => e.key === "Escape" && close()}>
      <input
        ref={inputRef}
        className="title-input"
        placeholder="Nome da tarefa"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <div className="composer-row">
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-label="Data" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Categoria">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="composer-actions">
        <button type="button" className="btn btn-ghost" onClick={close}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={!value.trim()}>
          Adicionar
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
