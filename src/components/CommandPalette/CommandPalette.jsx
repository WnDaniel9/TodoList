import { useState, useMemo } from "react";
import "./CommandPalette.css";
import Icon from "../Icon/Icon";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const CommandPalette = ({ commands, todos, onPickTask, onClose }) => {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const items = useMemo(() => {
    const q = norm(query.trim());
    const cmds = commands.filter((c) => !q || norm(c.label).includes(q));
    const tasks =
      q.length >= 2
        ? todos
            .filter((t) => norm(t.text).includes(q))
            .slice(0, 6)
            .map((t) => ({ id: "t" + t.id, label: t.text, hint: "Tarefa", run: () => onPickTask(t) }))
        : [];
    return [...cmds, ...tasks];
  }, [query, commands, todos, onPickTask]);

  const run = (item) => {
    onClose();
    item?.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(items.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(items[index]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div className="overlay top" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette glass refract" role="dialog" aria-label="Paleta de comandos">
        <div className="palette-input">
          <Icon name="search" size={18} />
          <input
            autoFocus
            placeholder="Digite um comando ou busque uma tarefa"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
          />
          <kbd>Esc</kbd>
        </div>
        <ul>
          {items.map((it, i) => (
            <li key={it.id}>
              <button className={i === index ? "on" : ""} onMouseEnter={() => setIndex(i)} onClick={() => run(it)}>
                <span>{it.label}</span>
                {it.hint && <kbd>{it.hint}</kbd>}
              </button>
            </li>
          ))}
          {!items.length && <li className="palette-empty">Nada encontrado.</li>}
        </ul>
      </div>
    </div>
  );
};

export default CommandPalette;
