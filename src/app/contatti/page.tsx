import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import BigliettoContatti from "@/components/pages/BigliettoContatti";
import QuadranteOrari from "@/components/pages/QuadranteOrari";
import { site } from "@/data/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contatti e orari: orologiaio a Pistoia",
  description:
    "Laboratorio in Via Padre Giovanni Antonelli 69 a Pistoia, aperto dal lunedì al sabato 10–13 e 16–19:30. Chiama, scrivi su WhatsApp o mandami una foto.",
  path: "/contatti",
});

export default function ContattiPage() {
  const mapQuery = encodeURIComponent(`Roberto Landi Lab Watches, ${site.address.street}, ${site.address.zip} ${site.address.city}`);
  const maps = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contatti", path: "/contatti" }])} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-36 sm:px-8 sm:pt-44 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
        <Reveal>
          <nav aria-label="Percorso" className="mb-6 text-xs uppercase tracking-[0.2em] text-mute">
            <Link href="/" className="inline-block py-1.5 hover:text-gold">Home</Link> <span aria-hidden>/</span> Contatti
          </nav>
          <h1 className="eyebrow">Contatti del laboratorio di orologeria a Pistoia</h1>
          <p className="mt-5 font-display text-display font-light leading-[1.04] sm:text-6xl">
            Scrivimi, chiamami <em className="text-gold">o passa in laboratorio.</em>
          </p>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-mute">
            WhatsApp è la via più veloce: mandami anche una foto dell&apos;orologio. Consegna e ritiro su appuntamento.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <BigliettoContatti maps={maps} />
        </Reveal>
      </section>

      <section className="border-t border-line bg-paper-2">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Orari del laboratorio</p>
            <h2 className="mt-3 font-display text-4xl font-light">
              Quando <em className="text-gold">mi trovi</em>
            </h2>
            <address className="mt-2 text-mute not-italic">
              {site.address.street}, {site.address.zip} {site.address.city} ({site.address.province})
            </address>
            <div className="mt-8">
              <QuadranteOrari />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mb-8 font-display text-3xl">Preferisci scrivere qui?</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
