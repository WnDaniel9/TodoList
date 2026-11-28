import { useRef } from "react";
import "./Settings.css";
import Icon from "../Icon/Icon";
import { ACCENTS } from "../../constants/categories";

const Switch = ({ on, onChange, label }) => (
  <button className={`switch ${on ? "on" : ""}`} role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
    <i />
  </button>
);

const SHORTCUTS = [
  ["Ctrl + K", "Paleta de comandos"],
  ["N", "Nova tarefa"],
  ["/", "Pesquisar"],
  ["1 a 4", "Caixa de entrada, Agenda, Projetos, Estatísticas"],
  ["Esc", "Fechar formulário ou janela"],
  ["Duplo clique", "Editar tarefa"],
];

const Settings = ({ prefs, patchPrefs, exportData, importText }) => {
  const fileRef = useRef(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (file) importText(await file.text());
    e.target.value = "";
  };

  return (
    <>
      <section className="panel glass spot">
        <h2>Aparência</h2>
        <div className="set-row">
          <span>Tema</span>
          <div className="segmented">
            <button className={prefs.theme === "dark" ? "on" : ""} onClick={() => patchPrefs({ theme: "dark" })}>
              <Icon name="moon" size={15} /> Escuro
            </button>
            <button className={prefs.theme === "light" ? "on" : ""} onClick={() => patchPrefs({ theme: "light" })}>
              <Icon name="sun" size={15} /> Claro
            </button>
          </div>
        </div>
        <div className="set-row">
          <span>Cor de destaque</span>
          <div className="swatches">
            {Object.entries(ACCENTS).map(([k, a]) => (
              <button
                key={k}
                className={`swatch ${prefs.accent === k ? "on" : ""}`}
                style={{ background: a.hex }}
                onClick={() => patchPrefs({ accent: k })}
                aria-label={a.label}
                title={a.label}
              />
            ))}
          </div>
        </div>
        <div className="set-row">
          <span>Barra lateral sempre aberta</span>
          <Switch on={prefs.pinned} onChange={(v) => patchPrefs({ pinned: v })} label="Fixar barra lateral" />
        </div>
      </section>

      <section className="panel glass spot">
        <h2>Dados</h2>
        <p className="set-note">Tudo fica salvo neste navegador. Exporte um backup para guardar ou levar para outro lugar.</p>
        <div className="set-actions">
          <button className="btn btn-ghost" onClick={exportData}>
            <Icon name="download" size={15} /> Exportar JSON
          </button>
          <button className="btn btn-ghost" onClick={() => fileRef.current?.click()}>
            <Icon name="upload" size={15} /> Importar JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
        </div>
      </section>

      <section className="panel glass spot">
        <h2>Atalhos</h2>
        {SHORTCUTS.map(([k, d]) => (
          <div key={k} className="set-row">
            <span>{d}</span>
            <kbd>{k}</kbd>
          </div>
        ))}
      </section>
    </>
  );
};

export default Settings;
