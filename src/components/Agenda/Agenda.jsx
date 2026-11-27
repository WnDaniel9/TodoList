import "./Agenda.css";
import Todo from "../Todo/Todo";
import { todayISO, formatDay } from "../../utils/dates";

const Agenda = ({ todos, removeTodo, completeTodo }) => {
  const today = todayISO();
  const open = todos.filter((t) => !t.isCompleted);

  const overdue = open.filter((t) => t.dueDate && t.dueDate < today);
  const byDay = {};
  open
    .filter((t) => t.dueDate && t.dueDate >= today)
    .forEach((t) => (byDay[t.dueDate] ||= []).push(t));
  const noDate = open.filter((t) => !t.dueDate);

  const sections = [
    ...(overdue.length ? [{ key: "overdue", title: "Atrasadas", items: overdue, late: true }] : []),
    ...Object.keys(byDay)
      .sort()
      .map((d) => ({ key: d, title: formatDay(d), items: byDay[d] })),
    ...(noDate.length ? [{ key: "none", title: "Sem data", items: noDate }] : []),
  ];

  if (!sections.length) {
    return (
      <div className="empty">
        <p>Tudo em dia.</p>
        <small>Nenhuma tarefa pendente na agenda.</small>
      </div>
    );
  }

  return sections.map((s) => (
    <section key={s.key} className={`day ${s.late ? "overdue" : ""}`}>
      <h2>
        {s.title}
        <span className="count">{s.items.length}</span>
      </h2>
      {s.items.map((t) => (
        <Todo key={t.id} todo={t} removeTodo={removeTodo} completeTodo={completeTodo} />
      ))}
    </section>
  ));
};

export default Agenda;
