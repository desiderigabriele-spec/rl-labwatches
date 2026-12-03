"use client";
import { useEffect, useState } from "react";
import NotifyDialog from "@/components/NotifyDialog";

/** apertura della vetrina online: 1 gennaio 2027, ora italiana */
const APERTURA = new Date("2027-01-01T00:00:00+01:00").getTime();

/**
 * Compravendita: "gennaio 2027" detto una volta sola, con il conto alla rovescia vero (giorni, ore, minuti) e i due
 * pulsanti: farsi avvisare all'apertura (stessa finestra della vetrina) o vendere il proprio orologio.
 * Nell'HTML i numeri sono trattini: si riempiono appena la pagina è caricata. Dopo l'apertura il riquadro sparisce.
 */
export default function ContoAllaRovescia() {
  const [ms, setMs] = useState<number | null>(null);
  const [avviso, setAvviso] = useState(false);
  useEffect(() => {
    const tick = () => setMs(APERTURA - Date.now());
    tick();
    const t = window.setInterval(tick, 15000);
    return () => window.clearInterval(t);
  }, []);
  if (ms !== null && ms <= 0) return null;
  const v = ms === null ? null : { g: Math.floor(ms / 864e5), o: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60 };
  const cell = (n: number | undefined, l: string, pad = true) => (
    <div className="w-[5.25rem] rounded-xl border border-gold-3/35 bg-[linear-gradient(#1d1b17,#0e0d0b)] pb-2 pt-3 text-center shadow-[0_10px_24px_rgb(0_0_0/0.18)] sm:w-24">
      <span className="block font-display text-4xl leading-none text-gold-3 tabular-nums sm:text-5xl">{n === undefined ? "–" : pad ? String(n).padStart(2, "0") : n}</span>
      <span className="mt-1.5 block text-[0.6875rem] uppercase tracking-[0.18em] text-cream/65">{l}</span>
    </div>
  );
  return (
    <div className="mt-10 max-w-2xl">
      <p className="eyebrow">La vetrina online apre a gennaio 2027</p>
      <div className="mt-4 flex gap-2 sm:gap-3" role="timer" aria-label={v ? `Mancano ${v.g} giorni, ${v.o} ore e ${v.m} minuti` : "Conto alla rovescia"}>
        {cell(v?.g, "giorni", false)}
        {cell(v?.o, "ore")}
        {cell(v?.m, "minuti")}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-solid" onClick={() => setAvviso(true)}>
          Avvisami quando apre
        </button>
        <a href="#vendi" className="btn">
          Vendi il tuo orologio <span aria-hidden>→</span>
        </a>
      </div>
      <NotifyDialog open={avviso} onClose={() => setAvviso(false)} />
    </div>
  );
}
