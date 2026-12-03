"use client";
import { useEffect, useRef, useState } from "react";

const ROMANI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/**
 * La storia di Roberto come una linea con gli indici del quadrante (numeri romani). Mentre scorri, la linea si riempie
 * d'oro fino al punto in cui sei e ogni passaggio si accende quando ci arrivi. Nell'HTML tutto è visibile e acceso:
 * le parti spente compaiono solo dopo il caricamento, e con "riduci movimento" restano tutte accese.
 */
export default function StoryTimeline({ items, children }: { items: [string, string, string][]; children?: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState<number>(items.length); // quanti passaggi sono accesi
  const [fill, setFill] = useState<number | null>(null); // altezza della linea d'oro, in px
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ol = ref.current;
    if (!ol || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.62;
      const r = ol.getBoundingClientRect();
      const marks = [...ol.querySelectorAll<HTMLElement>("[data-indice]")];
      let n = 0;
      for (const m of marks) if (m.getBoundingClientRect().top + 22 < line) n++;
      const first = marks[0]?.getBoundingClientRect().top ?? r.top;
      const last = marks[marks.length - 1]?.getBoundingClientRect().top ?? r.bottom;
      setOn(n);
      setFill(Math.max(0, Math.min(last - first, line - first - 22)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="relative">
      {/* il filo d'oro che si riempie dal primo indice fino al punto in cui sei (i fili di fondo li disegna il CSS) */}
      <span aria-hidden className="storia-oro" style={live && fill !== null ? { height: fill } : undefined} />
      <ol ref={ref} className={`storia grid gap-9 ${live ? "is-live" : ""}`}>
      {items.map(([k, t, d], i) => {
        const acceso = !live || i < on;
        return (
          <li key={t} className="relative grid grid-cols-[2.75rem_1fr] gap-5">
            <span data-indice aria-hidden className={`indice ${acceso ? "is-on" : ""}`}>{ROMANI[i]}</span>
            <div className={`pt-0.5 transition-opacity duration-500 ${acceso ? "opacity-100" : "opacity-45"}`}>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{k}</p>
              <h2 className="mt-1 font-display text-3xl font-light">{t}</h2>
              <p className="mt-2 leading-relaxed text-mute">{d}</p>
              {i === items.length - 1 ? children : null}
            </div>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
