"use client";
import Link from "next/link";
import { useState } from "react";
import { brands } from "@/data/brands";
import { whatsappLink } from "@/data/site";
import Tocca from "./Tocca";

/**
 * Pagina Marche: i sei loghi sono pulsanti tutti visibili (3 per riga sul telefono, una riga sul computer). Tocchi una
 * marca e sul palco, sotto il faretto, compare il suo cofanetto con una luce del colore della maison; accanto il testo e i
 * pulsanti. I testi di tutte le marche restano nell'HTML (quelli non scelti sono solo nascosti).
 */
export default function PalcoMarche() {
  const [cur, setCur] = useState(0);
  const b = brands[cur];
  return (
    <div>
      <Tocca scura>Tocca una marca</Tocca>
      <div role="tablist" aria-label="Marche" className="mt-3 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
        {brands.map((x, i) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            id={`marca-${x.slug}`}
            aria-selected={cur === i}
            aria-controls={`palco-${x.slug}`}
            aria-label={x.name}
            onClick={() => setCur(i)}
            className="scelta scelta-scura !min-h-16 !px-2 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cur === i ? x.logo : `/marche/chiaro/${x.slug}.webp`}
              alt=""
              className={`w-auto max-w-full ${x.ratio > 3 ? "h-4 sm:h-5" : "h-7 sm:h-8"}`}
              style={{ aspectRatio: `${x.ratio}` }}
            />
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-center gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-16">
        {/* il palco: faretto, alone del colore della marca, cofanetto */}
        <div className="palco relative mx-auto h-[16.5rem] w-full max-w-md overflow-hidden sm:h-[24rem] lg:h-[30rem]" aria-hidden>
          <span className="palco-lampada" />
          <span className="palco-cono" />
          <span className="palco-alone" style={{ background: b.accent }} />
          {brands.map((x, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={x.slug}
              src={`/vetrina/fila/${x.slug}.webp`}
              alt=""
              width={840}
              height={1200}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`palco-box ${cur === i ? "is-on" : ""}`}
            />
          ))}
        </div>

        {brands.map((x, i) => (
          <div key={x.slug} id={`palco-${x.slug}`} role="tabpanel" aria-labelledby={`marca-${x.slug}`} hidden={cur !== i} className="scheda-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/marche/chiaro/${x.slug}.webp`} alt={x.name} loading="lazy" className={`w-auto ${x.ratio > 3 ? "h-6 sm:h-7" : "h-12 sm:h-14"}`} style={{ aspectRatio: `${x.ratio}` }} />
            <h2 className="mt-5 font-display text-3xl font-light sm:text-4xl">
              Riparazione e restauro <em className="text-gold-3">{x.name}</em>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">{x.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappLink(`Buongiorno Roberto, ho un ${x.name} da far vedere.`)} target="_blank" rel="noopener noreferrer" className="btn-solid">
                Ho un {x.name}
              </a>
              <Link href={`/shop/marca/${x.slug}`} className="btn-gold">
                {x.name} in vendita <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
