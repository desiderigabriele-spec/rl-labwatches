import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { DarkHero, EndCta, StepsBand } from "@/components/pages/Bits";
import ProblemPicker from "@/components/pages/ProblemPicker";
import ServiziIndice from "@/components/pages/ServiziIndice";
import { services } from "@/data/services";
import JsonLd from "@/components/JsonLd";
import { pageMeta, servicesLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Riparazione e restauro orologi a Pistoia",
  description:
    "Revisione del movimento, restauro di cassa e bracciale, vetro, impermeabilità e ricambi originali per orologi di lusso nel mio laboratorio di Pistoia.",
  path: "/servizi",
});

/** i servizi raccolti in tre famiglie: il movimento, cassa e bracciale, ricambi e vetro */
const FAMILIES = [
  { k: "Movimento", d: "Il cuore dell'orologio: revisione, tenuta all'acqua, autenticità.", slugs: ["revisione-completa", "prova-impermeabilita", "verifica-autenticita"] },
  { k: "Cassa e bracciale", d: "L'aspetto originale, senza perdere linee e spigoli.", slugs: ["restauro-estetico", "saldatura-artigianale", "rimagliatura-bracciale"] },
  { k: "Ricambi e vetro", d: "Pezzi originali, anche difficili da trovare.", slugs: ["sostituzione-vetro", "ricambi"] },
];

export default function ServiziPage() {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  const consegna = bySlug["consegna-e-ritiro"];
  return (
    <>
      <JsonLd data={servicesLd(services)} />
      <DarkHero
        h1="Riparazione e restauro di orologi di lusso a Pistoia"
        title={
          <>
            Ogni orologio lo apro io. <em className="text-gold-3">E lo richiudo meglio di prima.</em>
          </>
        }
        intro="Revisione, restauro e ricambi per Rolex, Patek Philippe, Audemars Piguet, Omega e gli altri grandi marchi. A mano, nel mio laboratorio, con garanzia di 12 mesi su ogni lavoro."
        image="/images/restauro-estetico-rolex-daytona.jpg"
        alt="Rolex Daytona smontato pezzo per pezzo sul banco del laboratorio"
        crumbs={[{ name: "Restauro", path: "/servizi" }]}
        whatsapp="Buongiorno Roberto, le mando una foto del mio orologio per un preventivo."
        cta={<Link href="/preventivo" className="btn-gold">Preventivo con le foto <span aria-hidden>→</span></Link>}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="eyebrow">Da dove partiamo?</p>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
            Che cosa ha <em className="text-gold">il tuo orologio?</em>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-8">
          <ProblemPicker />
        </Reveal>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <p className="eyebrow">I miei lavori</p>
            <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
              Tutto quello che serve <em className="text-gold">al tuo orologio</em>
            </h2>
          </Reveal>
          <div className="mt-8">
            <ServiziIndice families={FAMILIES.map((f) => ({ k: f.k, d: f.d, items: f.slugs.map((x) => bySlug[x]).filter(Boolean) }))} />
          </div>
        </div>
      </section>

      <StepsBand />

      {consegna && (
        <section id={consegna.slug} className="mx-auto grid max-w-7xl scroll-mt-28 items-center gap-10 px-4 py-16 sm:px-8 sm:py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2">
              <Image src={consegna.image} alt={consegna.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">Da tutta Italia e dall&apos;estero</p>
            <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">{consegna.title}</h2>
            <p className="mt-2 font-display text-lg italic text-gold">{consegna.tagline}</p>
            <p className="mt-4 leading-relaxed text-mute">{consegna.text}</p>
          </Reveal>
        </section>
      )}

      <EndCta
        title={<>Mandami una foto, <em className="text-gold">ti dico io.</em></>}
        text="La prima valutazione e il preventivo sono gratuiti. Rispondo io, di persona."
        whatsapp="Buongiorno Roberto, le mando una foto del mio orologio per un preventivo."
      />
    </>
  );
}
