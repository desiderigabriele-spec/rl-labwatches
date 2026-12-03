import { site } from "@/data/site";

/** Orari del laboratorio per giorno, presi da data/site.ts. Indice 0 = domenica (come Date.getDay). */
const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
export const ore = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h + m / 60;
};
export type Fascia = { da: string; a: string };
export const FASCE: Fascia[][] = EN.map((g) =>
  site.hours.flatMap((h) => ("schema" in h ? h.schema.filter((f) => (f.days as readonly string[]).includes(g)).map((f) => ({ da: f.opens, a: f.closes })) : []))
);
/** testo degli orari di un giorno, come "10:00–13:00 · 16:00–19:30" */
export const testoGiorno = (d: number) => (FASCE[d].length ? FASCE[d].map((f) => `${f.da}–${f.a}`).join(" · ") : "Chiuso, o su appuntamento");

/** giorno (0 = domenica) e ora decimale adesso, a Pistoia */
export function adessoRoma() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Rome" }));
  return { d: now.getDay(), h: now.getHours() + now.getMinutes() / 60 };
}

/** "Aperto ora · fino alle 13:00" / "Chiuso ora · riapre domani alle 10:00" */
export function statoLaboratorio(): { open: boolean; text: string; breve: string } {
  const { d, h } = adessoRoma();
  const ora = FASCE[d].find((f) => h >= ore(f.da) && h < ore(f.a));
  if (ora) return { open: true, text: `Aperto ora · fino alle ${ora.a}`, breve: `fino alle ${ora.a}` };
  const oggi = FASCE[d].find((f) => ore(f.da) > h);
  if (oggi) return { open: false, text: `Chiuso ora · riapre oggi alle ${oggi.da}`, breve: `riapre oggi alle ${oggi.da}` };
  for (let i = 1; i <= 7; i++) {
    const g = (d + i) % 7;
    if (FASCE[g].length) {
      const quando = `${i === 1 ? "domani" : GIORNI[g].toLowerCase()} alle ${FASCE[g][0].da}`;
      return { open: false, text: `Chiuso ora · riapre ${quando}`, breve: `riapre ${quando}` };
    }
  }
  return { open: false, text: "Chiuso ora", breve: "" };
}
