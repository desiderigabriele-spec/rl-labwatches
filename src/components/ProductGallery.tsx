"use client";
import Image from "next/image";
import { useState } from "react";
import Viewer360 from "./Viewer360";
import Loupe from "./Loupe";
import { WatchPlaceholder } from "./ProductCard";

/** Galleria della scheda orologio, nella teca con il filetto d'oro: vista a 360° (se presente) + foto, miniature da toccare */
export default function ProductGallery({ name, frames, photos }: { name: string; frames: string[]; photos: string[] }) {
  const has360 = frames.length > 0;
  const [view, setView] = useState<number>(has360 ? -1 : 0); // -1 = vista 360°
  const thumbs = [...(has360 ? [-1] : []), ...photos.map((_, i) => i)];

  return (
    <div>
      <div className={`teca aspect-square ${view === -1 && has360 ? "p-[6%]" : "con-foto"}`}>
        {view === -1 && has360 ? (
          <Viewer360 frames={frames} alt={name} />
        ) : photos[view] ? (
          <Loupe src={photos[view]} className="h-full w-full">
            <Image src={photos[view]} alt={`${name} – foto ${view + 1}`} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Loupe>
        ) : (
          <div className="flex h-full items-center justify-center"><WatchPlaceholder /></div>
        )}
      </div>
      {thumbs.length > 1 && (
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-gold">
          {String(thumbs.indexOf(view) + 1).padStart(2, "0")} / {String(thumbs.length).padStart(2, "0")} · {view === -1 ? "vista a 360°" : "galleria"}
        </p>
      )}
      {thumbs.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2 sm:gap-3">
          {thumbs.map((t) => (
            <li key={t}>
              <button
                type="button"
                onClick={() => setView(t)}
                aria-pressed={view === t}
                aria-label={t === -1 ? "Vista a 360°" : `Foto ${t + 1}`}
                className="scelta !h-[4.5rem] !w-[4.5rem] overflow-hidden !p-0 sm:!h-20 sm:!w-20"
              >
                {t === -1 ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={frames[0]} alt="" className="absolute inset-0 h-full w-full object-contain opacity-60" />
                    <span className="relative font-display text-lg">360°</span>
                  </>
                ) : (
                  <Image src={photos[t]} alt="" fill sizes="80px" className="object-cover" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
