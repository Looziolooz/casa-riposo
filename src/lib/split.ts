// Titoli a due toni della Creative Direction: la seconda parte va nel colore d'accento.

/** Divide una frase alla prima fine di periodo: «Sappiamo che è una scelta importante.» + il resto. */
export function splitSentence(s: string): [string, string] {
  const i = s.indexOf(". ");
  return i === -1 ? [s, ""] : [s.slice(0, i + 1), s.slice(i + 2)];
}

/** Divide all'ultima virgola: «Ci prendiamo cura di chi amate, ogni giorno,» + «come in famiglia.» */
export function splitLastComma(s: string): [string, string] {
  const i = s.lastIndexOf(", ");
  return i === -1 ? [s, ""] : [s.slice(0, i + 1), s.slice(i + 2)];
}

/** Divide un titolo breve a metà delle parole: «Prestazioni sanitarie» + «e riabilitative». */
export function splitWords(s: string): [string, string] {
  const w = s.split(" ");
  if (w.length < 2) return [s, ""];
  const k = Math.ceil(w.length / 2);
  return [w.slice(0, k).join(" "), w.slice(k).join(" ")];
}
