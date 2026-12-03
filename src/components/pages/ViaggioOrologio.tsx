import Image from "next/image";
import Reveal from "@/components/Reveal";

const TAPPE = [
  {
    t: "Lo ritiriamo",
    d: "Con UPS, Ferrari o un portavalori specializzato, in Italia e all'estero.",
    icon: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19.1a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM17 19.1a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z" />,
  },
  {
    t: "Lo segui in viaggio",
    d: "Ricevi un codice di tracciamento e vedi dov'è in ogni momento.",
    icon: <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11zM12 12.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z" />,
  },
  {
    t: "Arriva in laboratorio",
    d: "Lo apro, lo valuto e ti mando il preventivo, prima di iniziare.",
    icon: <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 7v5l3 2" />,
  },
  {
    t: "Torna a casa",
    d: "Con la spedizione tracciata, oppure di persona su appuntamento a Pistoia.",
    icon: <path d="M4 12l5 5L20 6" />,
  },
];

/** Spedizioni: le quattro tappe del viaggio dell'orologio, unite da un tratteggio come un percorso, e la foto del portavalori */
export default function ViaggioOrologio() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow">Da tutta Italia e dall&apos;estero</p>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
            Il viaggio del <em className="text-gold">tuo orologio</em>
          </h2>
          <ol className="viaggio relative mt-8 grid gap-6">
            {TAPPE.map((x, i) => (
              <li key={x.t} className="relative grid grid-cols-[3rem_1fr] items-start gap-4">
                <span className="relative z-10 grid h-12 w-12 place-items-center tappa-ico rounded-full text-gold">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {x.icon}
                  </svg>
                </span>
                <span className="pt-1">
                  <span className="block text-xs uppercase tracking-[0.2em] text-gold">Tappa {i + 1}</span>
                  <span className="mt-0.5 block font-display text-2xl leading-tight">{x.t}</span>
                  <span className="mt-1 block leading-relaxed text-mute">{x.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2">
            <Image src="/images/spedizione-sicura-portavalori.jpg" alt="Furgone portavalori per la spedizione sicura degli orologi" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
