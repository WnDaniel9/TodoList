import { useState, useRef, useEffect, useMemo } from "react";
import "./TaskEditor.css";
import { CATEGORIES, PRIORITIES } from "../../constants/categories";
import { parseQuick } from "../../utils/parse";

// Formulário usado para criar (quick = linguagem natural) e para editar tarefas
const TaskEditor = ({ initial, onSave, onCancel, submitLabel = "Salvar", quick = false, resetOnSave = false }) => {
  const [text, setText] = useState(initial.text || "");
  const [dueDate, setDueDate] = useState(initial.dueDate || "");
  const [category, setCategory] = useState(initial.category || "Pessoal");
  const [priority, setPriority] = useState(initial.priority || 4);
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const parsed = useMemo(() => (quick ? parseQuick(text) : null), [quick, text]);
  const finalText = quick ? parsed.text : text.trim();

  const submit = (e) => {
    e.preventDefault();
    if (!finalText) return;
    onSave({
      text: finalText,
      dueDate: (quick && parsed.dueDate) || dueDate,
      category: (quick && parsed.category) || category,
      priority: (quick && parsed.priority) || priority,
    });
    if (resetOnSave) {
      setText("");
      setDueDate("");
      setPriority(4);
      ref.current?.focus();
    }
  };

  return (
    <form className="composer" onSubmit={submit} onKeyDown={(e) => e.key === "Escape" && onCancel()}>
      <input
        ref={ref}
        className="title-input"
        placeholder={quick ? "Ex.: estudar react amanhã #estudos p1" : "Nome da tarefa"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {quick && parsed.chips.length > 0 && (
        <div className="chips">
          {parsed.chips.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
      )}
      <div className="composer-row">
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-label="Data" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Categoria">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select value={priority} onChange={(e) => setPriority(Number(e.target.value))} aria-label="Prioridade">
          {Object.entries(PRIORITIES).map(([k, p]) => (
            <option key={k} value={k}>
              {p.short} · {p.label}
            </option>
          ))}
        </select>
      </div>
      <div className="composer-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={!finalText}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default TaskEditor;
