import { useState } from "react";
import "./Agenda.css";
import Todo from "../Todo/Todo";
import Calendar from "../Calendar/Calendar";
import Icon from "../Icon/Icon";
import { todayISO, formatDay } from "../../utils/dates";

const Agenda = ({ todos, rowProps }) => {
  const [mode, setMode] = useState("list");
  const today = todayISO();
  const open = todos.filter((t) => !t.isCompleted);

  const overdue = open.filter((t) => t.dueDate && t.dueDate < today);
  const byDay = {};
  open.filter((t) => t.dueDate && t.dueDate >= today).forEach((t) => (byDay[t.dueDate] ||= []).push(t));
  const noDate = open.filter((t) => !t.dueDate);

  const sections = [
    ...(overdue.length ? [{ key: "overdue", title: "Atrasadas", items: overdue, late: true }] : []),
    ...Object.keys(byDay).sort().map((d) => ({ key: d, title: formatDay(d), items: byDay[d] })),
    ...(noDate.length ? [{ key: "none", title: "Sem data", items: noDate }] : []),
  ];

  return (
    <>
      <div className="segmented" role="tablist">
        <button className={mode === "list" ? "on" : ""} onClick={() => setMode("list")}>
          <Icon name="list" size={15} /> Lista
        </button>
        <button className={mode === "month" ? "on" : ""} onClick={() => setMode("month")}>
          <Icon name="calendar" size={15} /> Mês
        </button>
      </div>

      {mode === "month" ? (
        <Calendar todos={todos} rowProps={rowProps} />
      ) : !sections.length ? (
        <div className="empty">
          <p>Tudo em dia.</p>
          <small>Nenhuma tarefa pendente na agenda.</small>
        </div>
      ) : (
        sections.map((s) => (
          <section key={s.key} className={`day glass spot ${s.late ? "overdue" : ""}`}>
            <h2>
              {s.title}
              <span className="count">{s.items.length}</span>
            </h2>
            {s.items.map((t) => (
              <Todo key={t.id} todo={t} {...rowProps} />
            ))}
          </section>
        ))
      )}
    </>
  );
};

export default Agenda;
