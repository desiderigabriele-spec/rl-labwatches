import Image from "next/image";
import Link from "next/link";
import { formatPrice, spinFrames, type Product } from "@/data/products";
import { fiducia, rigaSpecifiche } from "@/data/filtri";

export function WatchPlaceholder() {
  return (
    <svg viewBox="0 0 200 200" className="h-2/3 w-2/3 text-gold/40" aria-hidden>
      <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="0.5" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={(100 + Math.sin(a) * 44).toFixed(2)} y1={(100 - Math.cos(a) * 44).toFixed(2)} x2={(100 + Math.sin(a) * 50).toFixed(2)} y2={(100 - Math.cos(a) * 50).toFixed(2)} stroke="currentColor" strokeWidth="1.5" />;
      })}
      <line x1="100" y1="100" x2="100" y2="68" stroke="currentColor" strokeWidth="2" />
      <line x1="100" y1="100" x2="124" y2="112" stroke="currentColor" strokeWidth="1.5" />
      <rect x="92" y="10" width="16" height="28" rx="3" fill="none" stroke="currentColor" />
      <rect x="92" y="162" width="16" height="28" rx="3" fill="none" stroke="currentColor" />
    </svg>
  );
}

/**
 * La scheda di un orologio nella lista: una piccola teca con il filetto d'oro (foto 4:5) e al massimo due etichette
 * (a sinistra «Esempio», «Venduto» o il corredo; a destra lo sconto o il 360°), poi marca e anno, il modello, una riga
 * con misura, materiale e movimento, il prezzo con il cerchio → che dice che si apre, e i motivi di fiducia.
 * Due per riga sul telefono, tre sul computer: stessi contenuti, solo più piccoli.
 */
export default function ProductCard({ product: p }: { product: Product }) {
  const foto = p.image;
  const cover = foto ?? spinFrames(p)[0];
  const f = fiducia(p);
  const specifiche = rigaSpecifiche(p);
  const sconto = p.listPrice != null && p.price != null && p.listPrice > p.price ? Math.round((1 - p.price / p.listPrice) * 100) : 0;
  return (
    <Link href={`/shop/${p.slug}`} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-2">
      <div className={`teca flex aspect-[4/5] items-center justify-center ${foto ? "con-foto" : ""}`}>
        {cover ? (
          <Image
            src={cover}
            alt={`${p.brand} ${p.name}`}
            fill
            sizes="(min-width: 1024px) 30vw, 50vw"
            className={`transition-transform duration-700 group-hover:scale-[1.04] ${foto ? "object-cover" : "object-contain px-[10%] pb-[7%] pt-[9%]"}`}
          />
        ) : (
          <WatchPlaceholder />
        )}
        {p.esempio ? (
          <span className="teca-tag oro left-2.5 sm:left-3">Esempio</span>
        ) : p.sold ? (
          <span className="teca-tag nero left-2.5 sm:left-3">Venduto</span>
        ) : f.etichettaCorredo ? (
          <span className="teca-tag left-2.5 hidden sm:inline-flex sm:left-3">{f.etichettaCorredo}</span>
        ) : null}
        {!p.sold && sconto > 0 ? (
          <span className="teca-tag nero right-2.5 sm:right-3">−{sconto}%</span>
        ) : p.spin ? (
          <span className="teca-tag right-2.5 sm:right-3">360°</span>
        ) : null}
      </div>
      <div className="mt-3 px-0.5 sm:mt-4">
        <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-gold sm:text-xs">{[p.brand, p.year].filter(Boolean).join(" · ")}</p>
        <h3 className="mt-1 font-display text-xl leading-tight sm:text-2xl">{p.name}</h3>
        {specifiche && <p className="mt-1 text-[0.8125rem] leading-snug text-mute sm:text-sm">{specifiche}</p>}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
          <p className="flex min-w-0 flex-wrap items-baseline gap-x-2">
            <span className={`font-display text-base leading-tight sm:text-xl ${p.sold ? "text-mute" : "text-fg"}`}>
              {p.price === null ? (
                <>
                  <span className="sm:hidden">Su richiesta</span>
                  <span className="hidden sm:inline">Prezzo su richiesta</span>
                </>
              ) : (
                formatPrice(p.price)
              )}
            </span>
            {!p.sold && p.listPrice != null && <s className="text-xs text-mute">{formatPrice(p.listPrice)}</s>}
          </p>
          <span aria-hidden className="apri !h-8 !w-8 flex-none !text-base transition-transform duration-300 group-hover:translate-x-0.5 sm:!h-9 sm:!w-9">
            →
          </span>
        </div>
        {!p.sold && f.riga && (
          <p className="mt-2 flex gap-1.5 text-xs leading-snug text-mute">
            <span aria-hidden className="text-gold-2">✓</span>
            {f.riga}
          </p>
        )}
      </div>
    </Link>
  );
}
