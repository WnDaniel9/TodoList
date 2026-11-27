import "./Projects.css";
import Tilt from "../Tilt/Tilt";
import { CATEGORIES, CATEGORY_COLORS } from "../../constants/categories";

const Projects = ({ todos, onOpen }) => (
  <div className="projects">
    {CATEGORIES.map((c) => {
      const items = todos.filter((t) => t.category === c);
      const done = items.filter((t) => t.isCompleted).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      return (
        <Tilt
          key={c}
          className="project"
          role="button"
          tabIndex={0}
          onClick={() => onOpen(c)}
          onKeyDown={(e) => e.key === "Enter" && onOpen(c)}
        >
          <div className="project-name">
            <i className="dot" style={{ background: CATEGORY_COLORS[c] }} />
            {c}
          </div>
          <p className="project-meta">
            {items.length === 0 ? "Sem tarefas" : `${done} de ${items.length} concluídas`}
          </p>
          <div className="bar">
            <i style={{ width: `${pct}%` }} />
          </div>
        </Tilt>
      );
    })}
  </div>
);

export default Projects;
