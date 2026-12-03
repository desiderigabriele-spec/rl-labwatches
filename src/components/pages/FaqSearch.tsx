"use client";
import { useMemo, useState } from "react";
import { faq } from "@/data/faq";
import Tocca from "./Tocca";

/** le tre risposte che chiedono di più, in cima */
const IN_BREVE = [
  ["12 mesi", "di garanzia su ogni lavoro"],
  ["Gratis", "il preventivo"],
  ["Ovunque", "spedizione tracciata"],
];

/**
 * Domande frequenti: tre risposte lampo, la ricerca, gli argomenti come pulsanti tutti visibili (4 per riga sul
 * telefono, una riga sul computer) e le domande numerate. Ogni risposta porta la piccola foto di Roberto.
 */
export default function FaqSearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Tutte");
  const cats = useMemo(() => ["Tutte", ...Array.from(new Set(faq.map((f) => f.cat)))], []);
  const t = q.trim().toLowerCase();
  const list = faq.filter((f) => (cat === "Tutte" || f.cat === cat) && (!t || (f.q + " " + f.a).toLowerCase().includes(t)));
  const openChat = () => document.querySelector<HTMLButtonElement>('button[aria-controls="chat-roberto"]')?.click();
  return (
    <div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {IN_BREVE.map(([n, l]) => (
          <li key={n} className="guilloche rounded-2xl bg-night px-2 py-4 text-center text-cream sm:px-4 sm:py-6">
            <span className="block font-display text-2xl leading-none text-gold-3 sm:text-4xl">{n}</span>
            <span className="mt-2 block text-xs leading-snug text-cream/75 sm:text-sm">{l}</span>
          </li>
        ))}
      </ul>

      <label htmlFor="faq-q" className="sr-only">Cerca tra le domande</label>
      <input
        id="faq-q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cerca: garanzia, spedizione, quanto costa…"
        className="mt-8 w-full rounded-full border border-line bg-paper-2 px-5 py-3.5 text-base outline-none placeholder:text-mute/60 focus:border-gold"
      />
      <Tocca className="mt-6">Oppure tocca un argomento</Tocca>
      <div className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2 lg:grid-cols-8" role="group" aria-label="Argomenti">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="scelta !px-1 !text-[0.8125rem] sm:!text-sm">
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-line">
        {list.map((f, i) => (
          <details key={f.q} className="group border-b border-line py-5 sm:py-6" open={i === 0 && !t && cat === "Tutte"}>
            <summary className="grid cursor-pointer list-none grid-cols-[2rem_1fr_auto] items-start gap-3 sm:grid-cols-[2.75rem_1fr_auto] sm:gap-4 [&::-webkit-details-marker]:hidden">
              <span className="pt-1.5 font-display text-base text-gold-2 tabular-nums sm:text-lg">{String(faq.indexOf(f) + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-2xl leading-tight sm:text-3xl">{f.q}</h2>
              <span className="apri mt-0.5 group-open:rotate-45 group-open:!bg-[image:var(--oro-spazzolato)] group-open:!text-fg" aria-hidden>+</span>
            </summary>
            <div className="mt-4 pl-[2.75rem] sm:pl-[3.75rem]">
              <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-gold">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/roberto-chat.webp" alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
                Risponde Roberto
              </p>
              <p className="mt-3 max-w-2xl border-l-2 border-gold-2 pl-4 leading-relaxed text-mute">{f.a}</p>
            </div>
          </details>
        ))}
        {!list.length && <p className="py-8 text-mute">Nessuna risposta per &ldquo;{q}&rdquo;. Chiedimelo in chat, ti rispondo io.</p>}
      </div>
      <div className="mt-14 rounded-2xl bg-paper-2 p-8 text-center">
        <p className="font-display text-3xl font-light">Non trovi la risposta?</p>
        <button type="button" onClick={openChat} className="btn btn-solid mt-5">Chiedimelo in chat</button>
      </div>
    </div>
  );
}
