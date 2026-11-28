import { useState, useEffect, useRef } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { ACCENTS } from "./constants/categories";
import { addDays, todayISO } from "./utils/dates";
import GlassFilter from "./components/GlassFilter/GlassFilter";
import Background from "./components/Background/Background";
import Sidebar from "./components/Sidebar/Sidebar";
import Toolbar from "./components/Toolbar/Toolbar";
import Todo from "./components/Todo/Todo";
import TodoForm from "./components/TodoForm/TodoForm";
import Agenda from "./components/Agenda/Agenda";
import Projects from "./components/Projects/Projects";
import Stats from "./components/Stats/Stats";
import Trash from "./components/Trash/Trash";
import Settings from "./components/Settings/Settings";
import Focus from "./components/Focus/Focus";
import CommandPalette from "./components/CommandPalette/CommandPalette";
import Toast from "./components/Toast/Toast";
import About from "./components/About/About";
import "./App.css";

const today = todayISO();
const SEED = [
  { id: 1, text: "Criar funcionalidade X no sistema", category: "Trabalho", priority: 2, isCompleted: false, dueDate: today, subtasks: [] },
  { id: 2, text: "Ir para a academia", category: "Pessoal", priority: 4, isCompleted: false, dueDate: "", subtasks: [] },
  { id: 3, text: "Estudar React", category: "Estudos", priority: 3, isCompleted: false, dueDate: addDays(today, 1), subtasks: [] },
];

const DEFAULT_PREFS = { theme: "dark", accent: "green", pinned: false };
const TITLES = {
  tasks: "Caixa de entrada",
  agenda: "Agenda",
  projects: "Projetos",
  stats: "Estatísticas",
  trash: "Lixeira",
  settings: "Ajustes",
  about: "Quem fez este projeto?",
};
const TAB_KEYS = { 1: "tasks", 2: "agenda", 3: "projects", 4: "stats" };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const clean = (t) => ({ priority: 4, subtasks: [], isCompleted: false, category: "Outros", dueDate: "", ...t, id: Date.now() });

const AllDone = () => (
  <div className="alldone">
    <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">
      <circle cx="24" cy="24" r="21" pathLength="1" />
      <path d="M14 25l7 7 13-15" pathLength="1" />
    </svg>
    <div>
      <strong>Tudo concluído</strong>
      <span>Nenhuma tarefa pendente. Aproveite.</span>
    </div>
  </div>
);

function App() {
  const [todos, setTodos] = useLocalStorage("todos-v2", SEED);
  const [trash, setTrash] = useLocalStorage("todos-v2-trash", []);
  const [storedPrefs, setPrefs] = useLocalStorage("todo-prefs", DEFAULT_PREFS);
  const prefs = { ...DEFAULT_PREFS, ...storedPrefs };
  const patchPrefs = (o) => setPrefs((prev) => ({ ...DEFAULT_PREFS, ...prev, ...o }));

  const [tab, setTab] = useState("tasks");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Manual");
  const [composerOpen, setComposerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [focusId, setFocusId] = useState(null);
  const [toast, setToast] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);

  const todosRef = useRef(todos);
  todosRef.current = todos;
  const modalRef = useRef(false);
  modalRef.current = paletteOpen || focusId !== null;

  // Aplica tema e cor de destaque
  useEffect(() => {
    const r = document.documentElement;
    const a = ACCENTS[prefs.accent] || ACCENTS.green;
    r.dataset.theme = prefs.theme;
    r.style.setProperty("--accent", a.hex);
    r.style.setProperty("--accent-rgb", a.rgb);
    r.classList.toggle("refract-on", /Chrome|Edg/.test(navigator.userAgent));
  }, [prefs.theme, prefs.accent]);

  // Borda de luz que acompanha o mouse nos cards de vidro
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove);
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Atalhos de teclado
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      if (["input", "textarea", "select"].includes(tag) || e.target.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey || modalRef.current) return;
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setTab("tasks");
        setComposerOpen(true);
      } else if (e.key === "/") {
        e.preventDefault();
        setTab("tasks");
        setTimeout(() => document.getElementById("search-input")?.focus(), 60);
      } else if (TAB_KEYS[e.key]) {
        setTab(TAB_KEYS[e.key]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Toast some sozinho
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(id);
  }, [toast]);
  const showToast = (message, undo) => setToast({ id: Date.now(), message, undo });

  // ---- ações ----
  const addTodo = (data) => setTodos((p) => [...p, clean({ ...data, completedAt: "", focusSessions: 0 })]);
  const updateTodo = (id, patch) => setTodos((p) => p.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const setComplete = (id, done) => updateTodo(id, { isCompleted: done, completedAt: done ? todayISO() : "" });

  const completeTodo = (id) => {
    const t = todosRef.current.find((x) => x.id === id);
    if (!t) return;
    const done = !t.isCompleted;
    setComplete(id, done);
    if (done) showToast("Tarefa concluída", () => setComplete(id, false));
  };

  const removeTodo = (id) => {
    const list = todosRef.current;
    const idx = list.findIndex((x) => x.id === id);
    if (idx < 0) return;
    const t = list[idx];
    setTodos((p) => p.filter((x) => x.id !== id));
    setTrash((p) => [{ ...t, deletedAt: Date.now() }, ...p].slice(0, 50));
    showToast("Tarefa excluída", () => {
      setTodos((p) => {
        const c = [...p];
        c.splice(Math.min(idx, c.length), 0, t);
        return c;
      });
      setTrash((p) => p.filter((x) => x.id !== id));
    });
  };

  const restoreTodo = (id) => {
    const t = trash.find((x) => x.id === id);
    if (!t) return;
    const { deletedAt, ...rest } = t;
    void deletedAt;
    setTodos((p) => [...p, rest]);
    setTrash((p) => p.filter((x) => x.id !== id));
    showToast("Tarefa restaurada");
  };

  const reorder = (from, to) =>
    setTodos((p) => {
      const c = [...p];
      const i = c.findIndex((t) => t.id === from);
      if (i < 0) return p;
      const [m] = c.splice(i, 1);
      const j = c.findIndex((t) => t.id === to);
      c.splice(j < 0 ? c.length : j, 0, m);
      return c;
    });

  const bumpFocus = (id) =>
    setTodos((p) => p.map((t) => (t.id === id ? { ...t, focusSessions: (t.focusSessions || 0) + 1 } : t)));

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), todos, trash }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `todo-list-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup exportado");
  };

  const importText = (text) => {
    try {
      const json = JSON.parse(text);
      const list = (Array.isArray(json) ? json : json.todos || []).filter((t) => t && typeof t.text === "string");
      if (!list.length) throw new Error("vazio");
      if (!confirm(`Importar ${list.length} tarefas? Elas serão adicionadas às que você já tem.`)) return;
      setTodos((p) => [...p, ...list.map(clean)]);
      showToast(`${plural(list.length, "tarefa importada", "tarefas importadas")}`);
    } catch {
      showToast("Arquivo inválido");
    }
  };

  const openProject = (c) => {
    setCat(c);
    setFilter("All");
    setTab("tasks");
  };

  // ---- derivados ----
  const visible = todos
    .filter((t) => (filter === "All" ? true : filter === "Completed" ? t.isCompleted : !t.isCompleted))
    .filter((t) => (cat === "All" ? true : t.category === cat))
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()));
  if (sort !== "Manual") {
    visible.sort((a, b) =>
      sort === "Asc" ? a.text.localeCompare(b.text)
      : sort === "Desc" ? b.text.localeCompare(a.text)
      : sort === "Priority" ? (a.priority || 4) - (b.priority || 4) || (a.dueDate || "9999").localeCompare(b.dueDate || "9999")
      : (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
    );
  }

  const done = todos.filter((t) => t.isCompleted).length;
  const pending = todos.length - done;
  const focusTodo = todos.find((t) => t.id === focusId);

  const dnd =
    sort === "Manual"
      ? {
          dragId,
          overId,
          start: setDragId,
          over: setOverId,
          drop: () => {
            if (dragId !== null && overId !== null && dragId !== overId) reorder(dragId, overId);
            setDragId(null);
            setOverId(null);
          },
          end: () => {
            setDragId(null);
            setOverId(null);
          },
        }
      : null;

  const rowProps = { completeTodo, removeTodo, updateTodo, onFocus: setFocusId };

  const subtitle = {
    tasks: `${plural(pending, "pendente", "pendentes")} · ${plural(done, "concluída", "concluídas")}`,
    agenda: "Próximas tarefas por data",
    projects: "Progresso por categoria",
    stats: "Como você está indo",
    trash: "Restaure ou apague de vez",
    settings: "Aparência, dados e atalhos",
  }[tab];

  const commands = [
    { id: "new", label: "Nova tarefa", hint: "N", run: () => (setTab("tasks"), setComposerOpen(true)) },
    { id: "g1", label: "Ir para Caixa de entrada", hint: "1", run: () => setTab("tasks") },
    { id: "g2", label: "Ir para Agenda", hint: "2", run: () => setTab("agenda") },
    { id: "g3", label: "Ir para Projetos", hint: "3", run: () => setTab("projects") },
    { id: "g4", label: "Ir para Estatísticas", hint: "4", run: () => setTab("stats") },
    { id: "g5", label: "Ir para Lixeira", run: () => setTab("trash") },
    { id: "g6", label: "Ir para Ajustes", run: () => setTab("settings") },
    { id: "theme", label: prefs.theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro", run: () => patchPrefs({ theme: prefs.theme === "dark" ? "light" : "dark" }) },
    ...Object.entries(ACCENTS).map(([k, a]) => ({ id: "acc-" + k, label: `Cor de destaque: ${a.label}`, run: () => patchPrefs({ accent: k }) })),
   { id: "g7", label: "Ir para Sobre", run: () => setTab("about") }, 
    { id: "pin", label: prefs.pinned ? "Desafixar barra lateral" : "Fixar barra lateral", run: () => patchPrefs({ pinned: !prefs.pinned }) },
    { id: "export", label: "Exportar backup (JSON)", run: exportData },
  ];

  const pickTask = (t) => {
    setTab("tasks");
    setFilter("All");
    setCat("All");
    setSearch(t.text);
  };

  return (
    <div className={`layout ${prefs.pinned ? "pinned" : ""}`}>
      <GlassFilter />
      <Background />

      <Sidebar
        tab={tab}
        setTab={setTab}
        todos={todos}
        trashCount={trash.length}
        pinned={prefs.pinned}
        togglePin={() => patchPrefs({ pinned: !prefs.pinned })}
        openPalette={() => setPaletteOpen(true)}
      />

      <main className="main">
        <section className="view" key={tab}>
          <header className="view-head">
            <h1>{TITLES[tab]}</h1>
            <span className="sub">{subtitle}</span>
          </header>

          {tab === "tasks" && (
            <>
              <Toolbar {...{ search, setSearch, filter, setFilter, cat, setCat, sort, setSort }} />
              <div className="list glass spot">
                {pending === 0 && todos.length > 0 && filter === "All" && cat === "All" && !search && <AllDone />}
                {visible.length ? (
                  visible.map((t) => <Todo key={t.id} todo={t} dnd={dnd} {...rowProps} />)
                ) : (
                  <div className="empty">
                    <p>Nenhuma tarefa encontrada.</p>
                    <small>Ajuste a pesquisa ou os filtros.</small>
                  </div>
                )}
                <TodoForm open={composerOpen} setOpen={setComposerOpen} addTodo={addTodo} />
              </div>
            </>
          )}
          {tab === "agenda" && <Agenda todos={todos} rowProps={rowProps} />}
          {tab === "projects" && <Projects todos={todos} onOpen={openProject} />}
          {tab === "stats" && <Stats todos={todos} />}
          {tab === "trash" && (
            <Trash
              trash={trash}
              restore={restoreTodo}
              deleteForever={(id) => setTrash((p) => p.filter((t) => t.id !== id))}
              emptyTrash={() => confirm("Apagar tudo da lixeira de vez?") && setTrash([])}
            />
          )}
          {tab === "settings" && <Settings prefs={prefs} patchPrefs={patchPrefs} exportData={exportData} importText={importText} />}
          {tab === "about" && <About />}
        </section>
      </main>

      {paletteOpen && <CommandPalette commands={commands} todos={todos} onPickTask={pickTask} onClose={() => setPaletteOpen(false)} />}
      {focusTodo && (
        <Focus
          todo={focusTodo}
          onClose={() => setFocusId(null)}
          onSession={() => bumpFocus(focusTodo.id)}
          onComplete={() => {
            if (!focusTodo.isCompleted) completeTodo(focusTodo.id);
            setFocusId(null);
          }}
        />
      )}
      {toast && <Toast key={toast.id} message={toast.message} undo={toast.undo} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
