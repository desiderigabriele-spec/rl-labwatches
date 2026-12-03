"use client";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import type { Brand } from "@/data/brands";
import { whatsappLink } from "@/data/site";
import Tocca from "./Tocca";

const elenco = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} o ${l[l.length - 1]}` : l[0]);

/**
 * Pagina di una marca con la vetrina vuota: invece del vicolo cieco, il cofanetto vuoto e i modelli da toccare (tutti
 * visibili, con + / ✓). Il messaggio WhatsApp per Roberto si scrive da solo mentre scegli, e si vede prima di mandarlo.
 */
export default function Cercamelo({ brand, modelli }: { brand: Brand; modelli: string[] }) {
  const [scelti, setScelti] = useState<string[]>([]);
  const toggle = (m: string) => setScelti((s) => (s.includes(m) ? s.filter((x) => x !== m) : [...modelli.filter((x) => s.includes(x) || x === m)]));
  const msg = scelti.length
    ? `Buongiorno Roberto, cerco un ${brand.name} ${elenco(scelti)}. Mi avvisa se le capita?`
    : `Buongiorno Roberto, cerco un ${brand.name}. Mi avvisa se le capita?`;
  return (
    <div className="grid overflow-hidden rounded-2xl bg-night text-cream lg:grid-cols-[0.8fr_1.2fr]">
      <div className="guilloche relative flex min-h-[15rem] items-end justify-center overflow-hidden pt-8 sm:min-h-[18rem] lg:min-h-full">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_40%_70%_at_50%_0%,rgb(255_236_190/0.14),transparent)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/vetrina/fila/${brand.slug}.webp`} alt={`Cofanetto ${brand.name}`} width={840} height={1200} loading="lazy" className="relative -mb-[6%] w-[62%] max-w-[17rem] opacity-80 grayscale-[0.35]" />
        <span className="absolute bottom-4 left-1/2 w-max max-w-[90%] -translate-x-1/2 text-center rounded-full bg-black/55 px-3 py-1.5 text-xs text-cream/80 backdrop-blur-sm">
          I pezzi migliori partono prima di arrivare sul sito
        </span>
      </div>
      <div className="p-6 sm:p-10">
        <p className="eyebrow !text-gold-3">{brand.name} in vetrina</p>
        <p className="mt-2 font-display text-4xl font-light">
          Vuota, <em className="text-gold-3">per ora.</em>
        </p>
        <p className="mt-3 max-w-xl leading-relaxed text-cream/75">
          Dimmi che modello cerchi: lo trovo, lo controllo in laboratorio e te lo propongo.
        </p>
        <Tocca scura className="mt-6">Che {brand.name} cerchi? Toccane uno o più</Tocca>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label={`Modelli ${brand.name}`}>
          {modelli.map((m) => (
            <button key={m} type="button" aria-pressed={scelti.includes(m)} onClick={() => toggle(m)} className="scelta scelta-scura !justify-start text-left">
              <span className="segno" aria-hidden />
              {m}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-2xl rounded-bl-sm bg-[#e8f3ec] px-4 py-3 text-[#183b2a]" aria-live="polite">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-wa">Il tuo messaggio WhatsApp</p>
          <p className="mt-1 text-[0.9375rem] leading-snug">{msg}</p>
        </div>
        <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-5">
          <WhatsAppIcon className="h-5 w-5" />
          Cercamelo su WhatsApp
        </a>
      </div>
    </div>
  );
}
