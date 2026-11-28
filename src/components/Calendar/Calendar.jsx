import { useState } from "react";
import "./Calendar.css";
import Icon from "../Icon/Icon";
import Todo from "../Todo/Todo";
import { CATEGORY_COLORS } from "../../constants/categories";
import { pad, todayISO, formatDay } from "../../utils/dates";

const Calendar = ({ todos, rowProps }) => {
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [sel, setSel] = useState(todayISO());

  const y = month.getFullYear();
  const m = month.getMonth();
  const blanks = month.getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const iso = (d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const today = todayISO();

  const byDate = {};
  todos.filter((t) => t.dueDate).forEach((t) => (byDate[t.dueDate] ||= []).push(t));
  const selected = byDate[sel] || [];

  const title = month.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const go = (n) => setMonth(new Date(y, m + n, 1));

  return (
    <>
      <div className="cal glass spot">
        <div className="cal-head">
          <button className="icon-btn" onClick={() => go(-1)} aria-label="Mês anterior">
            <Icon name="chevL" />
          </button>
          <strong>{title.charAt(0).toUpperCase() + title.slice(1)}</strong>
          <button className="icon-btn" onClick={() => go(1)} aria-label="Próximo mês">
            <Icon name="chevR" />
          </button>
        </div>
        <div className="cal-grid">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
            <span key={i} className="cal-dow">
              {d}
            </span>
          ))}
          {Array.from({ length: blanks }, (_, i) => (
            <span key={"b" + i} />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const d = i + 1;
            const key = iso(d);
            const items = byDate[key] || [];
            return (
              <button
                key={key}
                className={`cal-day ${key === today ? "today" : ""} ${key === sel ? "sel" : ""}`}
                onClick={() => setSel(key)}
                aria-label={`Dia ${d}, ${items.length} tarefas`}
              >
                {d}
                <span className="cal-dots">
                  {items.slice(0, 3).map((t) => (
                    <i key={t.id} style={{ background: CATEGORY_COLORS[t.category] || "#8d8d8d" }} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <section className="day glass spot">
        <h2>
          {formatDay(sel)}
          <span className="count">{selected.length}</span>
        </h2>
        {selected.length ? (
          selected.map((t) => <Todo key={t.id} todo={t} {...rowProps} />)
        ) : (
          <p className="cal-empty">Nada marcado para este dia.</p>
        )}
      </section>
    </>
  );
};

export default Calendar;
