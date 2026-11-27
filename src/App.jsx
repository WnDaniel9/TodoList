import { useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import Sidebar from "./components/Sidebar/Sidebar";
import Toolbar from "./components/Toolbar/Toolbar";
import Todo from "./components/Todo/Todo";
import TodoForm from "./components/TodoForm/TodoForm";
import Agenda from "./components/Agenda/Agenda";
import Projects from "./components/Projects/Projects";
import { decode } from "./components/Share/Share";
import "./App.css";

const SEED = [
  { id: 1, text: "Criar funcionalidade X no sistema", category: "Trabalho", isCompleted: false, dueDate: "" },
  { id: 2, text: "Ir para a academia", category: "Pessoal", isCompleted: false, dueDate: "" },
  { id: 3, text: "Estudar React", category: "Estudos", isCompleted: false, dueDate: "" },
];

const TITLES = { tasks: "Caixa de entrada", agenda: "Agenda", projects: "Projetos" };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function App() {
  const [todos, setTodos] = useLocalStorage("todos-v2", SEED);
  const [tab, setTab] = useState("tasks");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Date");

  // Importa lista compartilhada via link (#share=...)
  useEffect(() => {
    const m = location.hash.match(/^#share=(.+)$/);
    if (!m) return;
    try {
      const shared = decode(m[1]);
      if (confirm(`Importar ${shared.length} tarefas compartilhadas? Elas serão adicionadas à sua lista.`)) {
        setTodos((prev) => [...prev, ...shared.map((t) => ({ ...t, id: Date.now() + Math.random() }))]);
      }
    } catch {}
    history.replaceState(null, "", location.pathname + location.search);
  }, [setTodos]);

  const addTodo = (text, category, dueDate) =>
    setTodos([...todos, { id: Date.now(), text, category, dueDate, isCompleted: false }]);
  const removeTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const completeTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)));

  const openProject = (category) => {
    setCat(category);
    setTab("tasks");
  };

  const visible = todos
    .filter((t) => (filter === "All" ? true : filter === "Completed" ? t.isCompleted : !t.isCompleted))
    .filter((t) => (cat === "All" ? true : t.category === cat))
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sort === "Asc" ? a.text.localeCompare(b.text)
      : sort === "Desc" ? b.text.localeCompare(a.text)
      : (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
    );

  const done = todos.filter((t) => t.isCompleted).length;
  const subtitle = {
    tasks: `${plural(todos.length - done, "pendente", "pendentes")} · ${plural(done, "concluída", "concluídas")}`,
    agenda: "Próximas tarefas por data",
    projects: "Progresso por categoria",
  }[tab];

  return (
    <div className="layout">
      <Sidebar tab={tab} setTab={setTab} todos={todos} />

      <main className="main">
        <section className="view" key={tab}>
          <header className="view-head">
            <h1>{TITLES[tab]}</h1>
            <span className="sub">{subtitle}</span>
          </header>

          {tab === "tasks" && (
            <>
              <Toolbar {...{ search, setSearch, filter, setFilter, cat, setCat, sort, setSort }} />
              {visible.length ? (
                visible.map((t) => (
                  <Todo key={t.id} todo={t} removeTodo={removeTodo} completeTodo={completeTodo} />
                ))
              ) : (
                <div className="empty">
                  <p>Nenhuma tarefa encontrada.</p>
                  <small>Ajuste a pesquisa ou os filtros.</small>
                </div>
              )}
              <TodoForm addTodo={addTodo} />
            </>
          )}
          {tab === "agenda" && <Agenda todos={todos} removeTodo={removeTodo} completeTodo={completeTodo} />}
          {tab === "projects" && <Projects todos={todos} onOpen={openProject} />}
        </section>
      </main>
    </div>
  );
}

export default App;
