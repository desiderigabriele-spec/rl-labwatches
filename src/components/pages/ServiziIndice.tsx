"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Service } from "@/data/services";
import Tocca from "./Tocca";

type Famiglia = { k: string; d: string; items: Service[] };

/**
 * Pagina Restauro: i servizi divisi in tre schede (tutte visibili, anche sul telefono). Ogni servizio è una riga con la
 * foto nella "lente" d'oro: sul telefono si apre lì sotto, sul computer la scheda grande sta a destra.
 * Tutti i testi sono nell'HTML (le schede chiuse sono solo nascoste), e /servizi#slug apre la scheda e il servizio giusti.
 */
export default function ServiziIndice({ families }: { families: Famiglia[] }) {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<string | null>(families[0]?.items[0]?.slug ?? null);
  const desktop = () => window.matchMedia("(min-width: 1024px)").matches;

  useEffect(() => {
    const go = (slug: string) => {
      const fi = families.findIndex((f) => f.items.some((s) => s.slug === slug));
      if (fi < 0) return;
      setTab(fi);
      setOpen(slug);
      setTimeout(() => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    };
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (h) go(h);
    };
    const onPick = (e: Event) => go((e as CustomEvent<string>).detail);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("rl-servizio", onPick);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("rl-servizio", onPick);
    };
  }, [families]);

  const scegliTab = (i: number) => {
    setTab(i);
    setOpen(families[i].items[0]?.slug ?? null);
  };

  return (
    <div>
      <Tocca>Scegli il tipo di lavoro</Tocca>
      <div role="tablist" aria-label="Tipi di lavoro" className="sticky top-16 z-20 -mx-4 mt-3 grid grid-cols-3 gap-2 bg-paper/95 px-4 py-3 backdrop-blur-sm sm:-mx-8 sm:gap-3 sm:px-8">
        {families.map((f, i) => (
          <button
            key={f.k}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`pannello-${i}`}
            onClick={() => scegliTab(i)}
            className="scelta !min-h-[3.75rem] flex-col !gap-0.5 !px-2 sm:!min-h-16 sm:!text-base"
          >
            <span className="text-[0.6875rem] tracking-[0.16em] opacity-70">0{i + 1} · {f.items.length} lavori</span>
            <span className="font-medium">{f.k}</span>
          </button>
        ))}
      </div>

      {families.map((f, fi) => {
        const sel = f.items.find((s) => s.slug === open) ?? f.items[0];
        return (
          <div key={f.k} role="tabpanel" id={`pannello-${fi}`} aria-labelledby={`tab-${fi}`} hidden={tab !== fi}>
            <p className="mt-6 max-w-xl font-display text-2xl text-mute">{f.d}</p>
            <div className="mt-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
              <ul className="border-t border-line">
                {f.items.map((s) => {
                  const aperto = open === s.slug;
                  return (
                    <li key={s.slug} id={s.slug} className={`scroll-mt-40 border-b border-line transition-colors ${aperto ? "lg:bg-paper-3/35" : ""}`}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={aperto}
                          onClick={() => setOpen(aperto && !desktop() ? null : s.slug)}
                          className="group grid w-full grid-cols-[3.75rem_1fr_auto] items-center gap-4 py-4 text-left lg:px-3"
                        >
                          <span className="lente">
                            <Image src={s.image} alt="" width={120} height={120} sizes="60px" className="h-full w-full rounded-full object-cover" />
                          </span>
                          <span>
                            <span className="block font-display text-2xl leading-tight group-hover:text-gold">{s.title}</span>
                            <span className="mt-0.5 block font-display text-base italic text-gold">{s.tagline}</span>
                          </span>
                          <span aria-hidden className={`apri ${aperto ? "is-on" : ""}`}>
                            <span className="lg:hidden">+</span>
                            <span className="hidden lg:inline">→</span>
                          </span>
                        </button>
                      </h3>
                      {/* sul telefono il servizio si apre qui sotto */}
                      <div className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${aperto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          <div className="pb-6">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-paper-2">
                              <Image src={s.image} alt={s.alt} fill sizes="100vw" className="object-cover" />
                            </div>
                            <p className="mt-4 leading-relaxed text-mute">{s.text}</p>
                            <Link href={`/preventivo?servizio=${encodeURIComponent(s.title)}`} className="btn mt-4">
                              Preventivo per questo lavoro <span aria-hidden>→</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {/* sul computer: la scheda del servizio scelto, a destra */}
              {sel && (
                <div className="sticky top-44 hidden lg:block" aria-live="polite">
                  <div key={sel.slug} className="scheda-in">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2">
                      <Image src={sel.image} alt={sel.alt} fill sizes="50vw" className="object-cover" />
                    </div>
                    <p className="mt-6 font-display text-4xl font-light">{sel.title}</p>
                    <p className="mt-1 font-display text-lg italic text-gold">{sel.tagline}</p>
                    <p className="mt-3 leading-relaxed text-mute">{sel.text}</p>
                    <Link href={`/preventivo?servizio=${encodeURIComponent(sel.title)}`} className="btn mt-5">
                      Preventivo per questo lavoro <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
