"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const GIORNI = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const NOMI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
const ore = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h + m / 60;
};
/** fasce di apertura per giorno della settimana (0 = domenica), prese dagli orari in data/site.ts */
const FASCE = GIORNI.map((g) =>
  site.hours.flatMap((h) => ("schema" in h ? h.schema.filter((f) => (f.days as readonly string[]).includes(g)).map((f) => ({ da: f.opens, a: f.closes })) : []))
);

/** "Aperto ora" / "Chiuso ora · riapre…" secondo gli orari del laboratorio (ora italiana) */
export default function OpenNow() {
  const [label, setLabel] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Rome" }));
    const d = now.getDay();
    const h = now.getHours() + now.getMinutes() / 60;
    const ora = FASCE[d].find((f) => h >= ore(f.da) && h < ore(f.a));
    if (ora) return setLabel({ open: true, text: `Aperto ora · fino alle ${ora.a}` });
    // prossima apertura: più tardi oggi, altrimenti il primo giorno con una fascia
    const oggi = FASCE[d].find((f) => ore(f.da) > h);
    if (oggi) return setLabel({ open: false, text: `Chiuso ora · riapre oggi alle ${oggi.da}` });
    for (let i = 1; i <= 7; i++) {
      const g = (d + i) % 7;
      if (FASCE[g].length) return setLabel({ open: false, text: `Chiuso ora · riapre ${i === 1 ? "domani" : NOMI[g]} alle ${FASCE[g][0].da}` });
    }
  }, []);
  if (!label) return <span className="inline-block h-5" />;
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${label.open ? "text-green" : "text-gold"}`}>
      <span aria-hidden className={`h-2 w-2 rounded-full ${label.open ? "bg-wa" : "bg-gold"}`} />
      {label.text}
    </span>
  );
}
