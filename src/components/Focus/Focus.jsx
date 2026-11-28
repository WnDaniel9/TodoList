import { useState, useEffect, useRef } from "react";
import "./Focus.css";
import Icon from "../Icon/Icon";

const MODES = { focus: { label: "Foco", secs: 25 * 60 }, rest: { label: "Pausa", secs: 5 * 60 } };

function beep() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.2, c.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.7);
    o.start();
    o.stop(c.currentTime + 0.7);
  } catch {}
}

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const Focus = ({ todo, onClose, onSession, onComplete }) => {
  const [mode, setMode] = useState("focus");
  const [left, setLeft] = useState(MODES.focus.secs);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const endAt = useRef(0);
  const total = MODES[mode].secs;

  const switchMode = (m) => {
    setMode(m);
    setLeft(MODES[m].secs);
    setRunning(false);
    setFinished(false);
  };
  const toggle = () => {
    if (!running) endAt.current = Date.now() + left * 1000;
    setFinished(false);
    setRunning(!running);
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        setRunning(false);
        setFinished(true);
        beep();
        if (mode === "focus") onSession();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, mode, onSession]);

  useEffect(() => {
    const old = document.title;
    document.title = running ? `${fmt(left)} · ${todo.text}` : old;
    return () => {
      document.title = old;
    };
  }, [running, left, todo.text]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const R = 88;
  const C = 2 * Math.PI * R;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="focus glass refract" role="dialog" aria-label="Modo foco">
        <button className="icon-btn focus-x" onClick={onClose} aria-label="Fechar">
          <Icon name="x" />
        </button>
        <div className="segmented">
          {Object.entries(MODES).map(([k, m]) => (
            <button key={k} className={mode === k ? "on" : ""} onClick={() => switchMode(k)}>
              {m.label}
            </button>
          ))}
        </div>
        <p className="focus-task">{todo.text}</p>

        <div className="ring">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r={R} className="ring-bg" />
            <circle
              cx="100"
              cy="100"
              r={R}
              className="ring-fg"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - left / total)}
              transform="rotate(-90 100 100)"
            />
          </svg>
          <div className="ring-time">{fmt(left)}</div>
        </div>

        {finished && <p className="focus-done">{mode === "focus" ? "Sessão concluída. Hora de uma pausa." : "Pausa terminada."}</p>}

        <div className="focus-actions">
          <button className="btn btn-primary" onClick={toggle}>
            <Icon name={running ? "pause" : "play"} size={15} /> {running ? "Pausar" : "Iniciar"}
          </button>
          <button className="btn btn-ghost" onClick={() => switchMode(mode)}>
            Reiniciar
          </button>
          <button className="btn btn-ghost" onClick={onComplete}>
            Concluir tarefa
          </button>
        </div>
      </div>
    </div>
  );
};

export default Focus;
