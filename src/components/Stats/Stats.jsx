import { useState, useEffect } from "react";
import "./Stats.css";
import { CATEGORIES, CATEGORY_COLORS } from "../../constants/categories";
import { addDays, todayISO } from "../../utils/dates";

function useCountUp(target) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 700);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

const Stat = ({ label, value, unit = "" }) => {
  const v = useCountUp(value);
  return (
    <div className="stat glass spot">
      <strong>
        {v}
        <small>{unit}</small>
      </strong>
      <span>{label}</span>
    </div>
  );
};

const Stats = ({ todos }) => {
  const today = todayISO();
  const doneOn = (iso) => todos.filter((t) => t.completedAt === iso).length;

  const week = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(today, i - 6);
    const label = new Date(iso + "T00:00").toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    return { iso, label, count: doneOn(iso) };
  });
  const max = Math.max(1, ...week.map((d) => d.count));
  const weekTotal = week.reduce((s, d) => s + d.count, 0);

  let streak = 0;
  let cursor = doneOn(today) ? today : addDays(today, -1);
  while (doneOn(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }

  const sessions = todos.reduce((s, t) => s + (t.focusSessions || 0), 0);

  return (
    <>
      <div className="stat-grid">
        <Stat label="Concluídas hoje" value={doneOn(today)} />
        <Stat label="Nos últimos 7 dias" value={weekTotal} />
        <Stat label={streak === 1 ? "Dia de sequência" : "Dias de sequência"} value={streak} />
        <Stat label="Foco acumulado" value={sessions * 25} unit=" min" />
      </div>

      <section className="panel glass spot">
        <h2>Concluídas por dia</h2>
        <div className="week">
          {week.map((d, i) => (
            <div key={d.iso} className="week-col">
              <span className="week-n">{d.count || ""}</span>
              <div className="week-bar">
                <i style={{ height: `${(d.count / max) * 100}%`, animationDelay: `${i * 60}ms` }} />
              </div>
              <span className={`week-l ${d.iso === today ? "now" : ""}`}>{d.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel glass spot">
        <h2>Por categoria</h2>
        {CATEGORIES.map((c) => {
          const all = todos.filter((t) => t.category === c);
          const done = all.filter((t) => t.isCompleted).length;
          const pct = all.length ? (done / all.length) * 100 : 0;
          return (
            <div key={c} className="cat-row">
              <span>
                <i className="dot" style={{ background: CATEGORY_COLORS[c] }} /> {c}
              </span>
              <div className="bar">
                <i style={{ width: `${pct}%` }} />
              </div>
              <small>
                {done}/{all.length}
              </small>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Stats;
