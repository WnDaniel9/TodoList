import { useState } from "react";
import "./Share.css";
import Icon from "../Icon/Icon";

// A lista vai codificada no # da URL, então não precisa de servidor
export const encode = (todos) => btoa(unescape(encodeURIComponent(JSON.stringify(todos))));
export const decode = (s) => JSON.parse(decodeURIComponent(escape(atob(s))));

const Share = ({ todos }) => {
  const [copied, setCopied] = useState("");

  const copy = async (kind, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
    } catch {
      setCopied("error");
    }
    setTimeout(() => setCopied(""), 2000);
  };

  const link = `${location.origin}${location.pathname}#share=${encode(todos)}`;
  const text = todos
    .map((t) => `[${t.isCompleted ? "x" : " "}] ${t.text} (${t.category})`)
    .join("\n");

  return (
    <>
      <button className={`nav-item ${copied === "link" ? "copied" : ""}`} onClick={() => copy("link", link)}>
        <Icon name={copied === "link" ? "check" : "link"} />
        {copied === "link" ? "Link copiado" : "Copiar link"}
      </button>
      <button className={`nav-item ${copied === "text" ? "copied" : ""}`} onClick={() => copy("text", text)}>
        <Icon name={copied === "text" ? "check" : "copy"} />
        {copied === "text" ? "Lista copiada" : "Copiar como texto"}
      </button>
      {copied === "error" && <small className="share-error">Não foi possível copiar.</small>}
    </>
  );
};

export default Share;
