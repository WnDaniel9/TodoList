import { CATEGORIES } from "../constants/categories";
import { addDays, todayISO, toISO, pad, formatShort } from "./dates";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const WEEK = { domingo: 0, segunda: 1, terca: 2, quarta: 3, quinta: 4, sexta: 5, sabado: 6 };

/**
 * Adição rápida em linguagem natural.
 * "estudar react amanhã #estudos p1" -> texto, data, categoria e prioridade.
 * Aceita: hoje, amanhã, depois de amanhã, em N dias, dias da semana, dd/mm, #categoria, p1-p4 ou !1-!4.
 */
export function parseQuick(input) {
  let text = input;
  const out = { text: "", dueDate: "", category: "", priority: 0, chips: [] };

  // Remove do texto original o trecho achado no texto normalizado (mesmo tamanho)
  const take = (re, fn) => {
    const m = re.exec(norm(text));
    if (!m) return false;
    if (fn(m) === false) return false;
    text = text.slice(0, m.index) + " " + text.slice(m.index + m[0].length);
    return true;
  };

  take(/(^|\s)#(\w+)/, (m) => {
    const c = CATEGORIES.find((x) => norm(x).startsWith(m[2]));
    if (!c) return false;
    out.category = c;
    out.chips.push(c);
  });

  take(/(^|\s)(?:p|!)([1-4])(?=\s|$)/, (m) => {
    out.priority = Number(m[2]);
    out.chips.push(`P${m[2]}`);
  });

  const today = todayISO();
  const setDate = (iso) => {
    out.dueDate = iso;
    out.chips.push(formatShort(iso));
  };

  const found =
    take(/\bdepois de amanha\b/, () => setDate(addDays(today, 2))) ||
    take(/\bamanha\b/, () => setDate(addDays(today, 1))) ||
    take(/\bhoje\b/, () => setDate(today)) ||
    take(/\bem (\d{1,3}) dias?\b/, (m) => setDate(addDays(today, Number(m[1])))) ||
    take(/\b(domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:-feira)?\b/, (m) => {
      const diff = (WEEK[m[1]] - new Date().getDay() + 7) % 7 || 7;
      setDate(addDays(today, diff));
    }) ||
    take(/\b(\d{1,2})\/(\d{1,2})\b/, (m) => {
      const day = Number(m[1]);
      const month = Number(m[2]);
      if (day < 1 || day > 31 || month < 1 || month > 12) return false;
      let year = new Date().getFullYear();
      let iso = `${year}-${pad(month)}-${pad(day)}`;
      if (iso < today) iso = `${year + 1}-${pad(month)}-${pad(day)}`;
      setDate(iso);
    });
  void found;

  out.text = text.replace(/\s+/g, " ").trim();
  return out;
}
