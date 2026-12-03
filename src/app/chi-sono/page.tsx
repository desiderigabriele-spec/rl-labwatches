import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import StoryTimeline from "@/components/StoryTimeline";
import { EndCta } from "@/components/pages/Bits";
import { GOOGLE_REVIEWS_URL } from "@/data/reviews";
import { breadcrumbLd, pageMeta, personLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Chi sono: orologiaio artigiano a Pistoia",
  description:
    "Roberto Landi, orologiaio artigiano a Pistoia: la bottega di famiglia, il Liceo Artistico, la passione per l'orologeria e un laboratorio per orologi di lusso.",
  path: "/chi-sono",
});

const NUMERI: { k: string; n?: string; u?: string; t: string; stelle?: boolean }[] = [
  { k: "In famiglia", n: "40", u: "anni", t: "di orologeria in famiglia" },
  { k: "Garanzia", n: "12", u: "mesi", t: "su ogni lavoro" },
  { k: "Google", t: "Le recensioni dei clienti", stelle: true },
  { k: "Preventivo", n: "Gratis", t: "la prima valutazione e il preventivo" },
];

const STORY: [string, string, string][] = [
  ["L'inizio", "La bottega di famiglia", "Mio padre era un abile restauratore e intarsiatore del legno: da lui ho imparato la pazienza e la cura per ogni dettaglio."],
  ["La scuola", "Il Liceo Artistico", "La manualità e la creatività mi hanno portato a specializzarmi nell'arte dei metalli."],
  ["La vocazione", "L'orologeria", "A rivelarmela è stato mio zio, orologiaio: in famiglia l'orologeria c'è da 40 anni. Da lì non ho più smesso."],
  ["L'esperienza", "Le collaborazioni", "Negli anni ho collaborato con diversi negozi di orologeria, dove ho potuto specializzarmi frequentando vari corsi e perfezionare le tecniche del mestiere."],
  ["Oggi", "Il mio laboratorio", "Oggi ho il mio laboratorio, poco fuori dal centro di Pistoia: è specializzato nel restauro di orologi di lusso, vintage e moderni. E al suo interno puoi provare al polso i marchi più prestigiosi."],
];

export default function ChiSonoPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Chi sono", path: "/chi-sono" }])} />
      <JsonLd data={personLd} />
      <section className="relative overflow-hidden pt-36 sm:pt-44">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="pb-6 lg:pb-20">
            <nav aria-label="Percorso" className="mb-6 text-xs uppercase tracking-[0.2em] text-mute">
              <Link href="/" className="inline-block py-1.5 hover:text-gold">Home</Link> <span aria-hidden>/</span> Chi sono
            </nav>
            <h1 className="eyebrow">Roberto Landi, orologiaio artigiano a Pistoia</h1>
            <p className="mt-5 font-display text-display font-light italic leading-[1.08] sm:text-6xl">
              &ldquo;Non mi limito a riparare: <span className="text-gold">risveglio la bellezza</span> di ogni orologio.&rdquo;
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
              Mani da artigiano, cuore da orologiaio. Sapere artigiano e strumenti di ultima generazione, con una meticolosa attenzione ai dettagli. E a ogni
              cliente rispondo io.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-[931/1475] w-[72%] max-w-sm lg:w-full">
              <Image src="/images/roberto-landi-ritratto.webp" alt="Roberto Landi, orologiaio a Pistoia" fill priority sizes="(min-width: 1024px) 30vw, 70vw" className="object-contain object-bottom" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* i numeri come un quadrante: due per due sul telefono, divisi da due fili d'oro che si incrociano al centro come le
          lancette; in fila sul computer, separati da fili verticali */}
      <section className="guilloche bg-green-2 text-cream">
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:px-8 lg:grid-cols-4 lg:py-10">
          <span aria-hidden className="pointer-events-none absolute inset-y-8 left-1/2 w-px bg-gradient-to-b from-transparent via-gold-3/55 to-transparent lg:hidden" />
          <span aria-hidden className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-gradient-to-r from-transparent via-gold-3/55 to-transparent lg:hidden" />
          <span aria-hidden className="absolute left-1/2 top-1/2 z-[1] h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 lg:hidden" style={{ background: "var(--oro-spazzolato)" }} />
          {NUMERI.map((n, i) => {
            const body = (
              <>
                <p className="eyebrow !text-gold-3">{n.k}</p>
                {n.stelle ? (
                  <p className="font-display text-2xl leading-[3.25rem] tracking-[0.18em] text-gold-3 sm:leading-[4rem]" aria-label="Cinque stelle">★★★★★</p>
                ) : (
                  <p className="font-display text-5xl font-light leading-none text-gold-3 sm:text-6xl">
                    {n.n}
                    {n.u ? <i className="ml-1.5 text-2xl text-cream/85">{n.u}</i> : null}
                  </p>
                )}
                <p className="max-w-[13rem] text-sm leading-snug text-cream/75">
                  {n.t}
                  {n.stelle ? <> · <span className="border-b border-gold-3/50 text-gold-3 transition-colors group-hover:border-gold-3">leggile</span></> : null}
                </p>
              </>
            );
            const cls = "relative flex flex-col items-center justify-center gap-2.5 px-3 py-8 text-center lg:py-6";
            const sep = i > 0 ? <span aria-hidden className="pointer-events-none absolute inset-y-4 left-0 hidden w-px bg-gradient-to-b from-transparent via-gold-3/50 to-transparent lg:block" /> : null;
            return n.stelle ? (
              <a key={n.k} href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={`group ${cls}`}>{sep}{body}</a>
            ) : (
              <div key={n.k} className={cls}>{sep}{body}</div>
            );
          })}
        </div>
      </section>

      {/* la storia: gli indici si accendono mentre scorri; sul computer la foto resta ferma accanto */}
      <section className="mx-auto grid max-w-7xl items-start gap-14 px-4 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-8">Il mio percorso</p>
          <StoryTimeline items={STORY}>
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2 lg:hidden">
              <Image src="/images/roberto-landi-orologiaio-al-lavoro.jpg" alt="Roberto Landi al banco da orologiaio" fill sizes="90vw" className="object-cover" />
            </div>
          </StoryTimeline>
        </div>
        <Reveal delay={0.1} className="hidden lg:sticky lg:top-28 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-2">
            <Image src="/images/roberto-landi-orologiaio-al-lavoro.jpg" alt="Roberto Landi al banco da orologiaio" fill sizes="45vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <EndCta
        title={<>Il tuo orologio, <em className="text-gold">nelle mie mani.</em></>}
        text="Raccontamelo con una foto: ti rispondo io, di persona."
        whatsapp="Buongiorno Roberto, le scrivo dal sito per un orologio."
      />
    </>
  );
}
