"use client";
import { useEffect, useState } from "react";
import { FASCE, GIORNI, adessoRoma, ore, statoLaboratorio, testoGiorno } from "@/lib/orari";
import Tocca from "./Tocca";

const C = 130; // centro
const R = 104; // raggio degli archi
const ang = (h: number) => ((h / 24) * 360 - 90) * (Math.PI / 180);
const pt = (h: number, r: number) => [C + r * Math.cos(ang(h)), C + r * Math.sin(ang(h))] as const;
const arco = (a: number, b: number) => {
  const [x1, y1] = pt(a, R);
  const [x2, y2] = pt(b, R);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${R} ${R} 0 ${b - a > 12 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};
/** pulsanti dei giorni da lunedì a domenica (indici di Date.getDay) */
const SETTIMANA = [1, 2, 3, 4, 5, 6, 0];

/**
 * Contatti: gli orari su un quadrante di 24 ore. Gli archi d'oro sono le ore di apertura; oggi la lancetta segna l'ora
 * di adesso a Pistoia. I sette giorni sono pulsanti tutti in fila: tocchi un giorno e il quadrante mostra i suoi orari.
 * L'elenco completo degli orari resta scritto sotto (per chi legge con lo screen reader e per Google).
 */
export default function QuadranteOrari() {
  const [oggi, setOggi] = useState<{ d: number; h: number } | null>(null);
  const [giorno, setGiorno] = useState(1);
  useEffect(() => {
    const a = adessoRoma();
    setOggi(a);
    setGiorno(a.d);
    const id = window.setInterval(() => setOggi(adessoRoma()), 60000);
    return () => window.clearInterval(id);
  }, []);
  const eOggi = oggi?.d === giorno;
  const stato = eOggi ? statoLaboratorio() : null;
  const tacche = Array.from({ length: 24 }, (_, h) => {
    const [x1, y1] = pt(h, 86);
    const [x2, y2] = pt(h, h % 6 ? 90 : 81);
    return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-mute)" strokeOpacity={h % 6 ? 0.4 : 0.9} strokeWidth={h % 6 ? 1 : 1.6} />;
  });
  return (
    <div>
      <div className="mx-auto max-w-[19rem]">
        <svg viewBox="0 0 260 260" className="block h-auto w-full" role="img" aria-label={`Orari di ${GIORNI[giorno].toLowerCase()}: ${testoGiorno(giorno)}`}>
          <defs>
            <linearGradient id="oro-orari" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#a47e33" />
              <stop offset="0.5" stopColor="#e4c983" />
              <stop offset="1" stopColor="#b8913f" />
            </linearGradient>
          </defs>
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-line)" strokeWidth="13" />
          {FASCE[giorno].map((f) => (
            <path key={f.da} d={arco(ore(f.da), ore(f.a))} fill="none" stroke="url(#oro-orari)" strokeWidth="13" strokeLinecap="round" />
          ))}
          {tacche}
          {[0, 6, 12, 18].map((h) => {
            const [x, y] = pt(h, 70);
            return (
              <text key={h} x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="var(--color-mute)" fontFamily="var(--font-serif), Georgia, serif">
                {h}
              </text>
            );
          })}
          {eOggi && oggi && (
            <g>
              <line x1={C} y1={C} x2={pt(oggi.h, 80)[0]} y2={pt(oggi.h, 80)[1]} stroke="var(--color-fg)" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx={C} cy={C} r="5.5" fill="var(--color-fg)" />
              <circle cx={C} cy={C} r="2" fill="#d2ad63" />
            </g>
          )}
        </svg>
      </div>
      <div className="mt-3 text-center" aria-live="polite">
        <p className="font-display text-2xl">
          {stato ? (stato.open ? "Aperto ora" : "Chiuso ora") : GIORNI[giorno]}
        </p>
        <p className="mt-1 text-mute">{stato ? `${stato.breve} · oggi ${testoGiorno(giorno)}` : testoGiorno(giorno)}</p>
      </div>
      <Tocca className="mt-6 justify-center">Tocca un giorno</Tocca>
      <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2" role="group" aria-label="Giorni della settimana">
        {SETTIMANA.map((d) => (
          <button key={d} type="button" aria-pressed={giorno === d} aria-label={GIORNI[d]} onClick={() => setGiorno(d)} className="scelta !min-h-12 !rounded-full !px-0 !text-[0.8125rem]">
            {GIORNI[d].slice(0, 2)}
            {oggi?.d === d && <span aria-hidden className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold-2" />}
          </button>
        ))}
      </div>
      {/* l'elenco completo, per lo screen reader e per Google */}
      <ul className="sr-only">
        {SETTIMANA.map((d) => (
          <li key={d}>
            {GIORNI[d]}: {testoGiorno(d)}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-sm text-mute">Consegna e ritiro degli orologi su appuntamento.</p>
    </div>
  );
}
