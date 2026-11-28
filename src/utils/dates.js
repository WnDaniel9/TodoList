export const pad = (n) => String(n).padStart(2, "0");
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayISO = () => toISO(new Date());

export const addDays = (iso, n) => {
  const d = new Date(iso + "T00:00");
  d.setDate(d.getDate() + n);
  return toISO(d);
};

// Rótulo curto: Hoje, Amanhã ou "27 de nov."
export const formatShort = (iso) => {
  const t = todayISO();
  if (iso === t) return "Hoje";
  if (iso === addDays(t, 1)) return "Amanhã";
  return new Date(iso + "T00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
};

// Rótulo de seção (agenda e calendário)
export const formatDay = (iso) => {
  const long = new Date(iso + "T00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const t = todayISO();
  if (iso === t) return `Hoje · ${long}`;
  if (iso === addDays(t, 1)) return `Amanhã · ${long}`;
  return long.charAt(0).toUpperCase() + long.slice(1);
};
