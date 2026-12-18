import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Reveal from "@/components/Reveal";
import Gear from "@/components/Gear";
import RestorationSection from "@/components/RestorationSection";
import Reviews from "@/components/Reviews";
import BrandStrip from "@/components/BrandStrip";
import QuickContact from "@/components/QuickContact";
import Showcase from "@/components/Showcase";
import ServicesRail from "@/components/ServicesRail";
import SplitText from "@/components/SplitText";
import ParallaxImage from "@/components/ParallaxImage";
import IrisReveal from "@/components/IrisReveal";
import TrustBar from "@/components/TrustBar";
import Filigrana from "@/components/Filigrana";
import BeforeAfter from "@/components/BeforeAfter";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { site, whatsappLink } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Orologiaio a Pistoia: restauro orologi | Roberto Landi",
    description:
      "Roberto Landi, orologiaio a Pistoia: revisione, restauro e riparazione di Rolex, Patek Philippe, Omega e altri marchi. Garanzia 12 mesi, preventivo gratis.",
    path: "/",
  }),
  title: { absolute: "Orologiaio a Pistoia: restauro orologi | Roberto Landi" },
};

export default function Home() {
  return (
    <>
      {/* APERTURA: il volto di Roberto e un solo invito, mandare una foto */}
      <section className="relative overflow-hidden">
        {/* filigrana del quadrante dietro il ritratto, con una luce più chiara che lo stacca dal fondo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_42%,rgba(255,251,240,0.9),rgba(255,251,240,0)_58%)]" />
        <Filigrana className="absolute right-[-38%] top-[18%] h-[min(120vw,640px)] w-auto opacity-[0.2] sm:right-[-14%] lg:right-[-6%] lg:top-[-6%] lg:h-[118%]" />
        <div className="relative mx-auto grid max-w-7xl px-4 pt-36 sm:px-8 sm:pt-44 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-4">
          <div className="relative z-10 lg:self-center lg:pb-16">
            <Reveal>
              {/* il titolo per Google è il sopratitolo; lo slogan grande sotto resta com'è */}
              <h1 className="eyebrow">{site.owner}, orologiaio a Pistoia</h1>
            </Reveal>
            <p className="mt-5 font-display text-display font-light leading-[1.04] sm:text-6xl xl:text-7xl">
              {/* spazio non separabile: su telefono va a capo "Restauro l'orologio / che hai.", mai "hai." da solo */}
              <SplitText text={"Restauro\u00a0l'orologio che hai."} className="block" delay={0.1} />{" "}
              <SplitText text="*Vendo quello che cerchi.*" className="block" delay={0.25} />
            </p>
            {/* su telefono il testo sta a sinistra, accanto al ritratto */}
            <div className="relative mt-4 flex min-h-[50svh] items-end sm:mt-8 lg:block lg:min-h-0">
              <Reveal delay={0.45} className="relative z-10 max-w-[64%] pb-6 pr-3 sm:max-w-none lg:pb-0">
                <p className="max-w-md text-base leading-relaxed text-mute sm:text-lg">
                  Rolex, Patek Philippe, Audemars Piguet e Omega. Ogni orologio lo apro io, e ti rispondo di persona.
                </p>
                <div className="mt-6 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
                  <a
                    href={whatsappLink("Buongiorno Roberto, le mando una foto del mio orologio per un preventivo.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Scrivimi su WhatsApp
                  </a>
                  {/* il bivio: subito sotto c'è la vetrina */}
                  <a href="#vetrina" className="btn-link">
                    o guarda la vetrina ↓
                  </a>
                </div>
                <p className="mt-3 text-sm text-mute">Mandami una foto dell&apos;orologio: rispondo io.</p>
              </Reveal>
              <div className="absolute inset-y-0 right-[-18%] w-[72%] sm:right-[-6%] sm:w-[48%] lg:hidden">
                <Image
                  src="/images/roberto-landi-ritratto.webp"
                  alt="Roberto Landi, orologiaio a Pistoia"
                  fill
                  // il ritratto è l'elemento LCP: subito e con priorità alta. Niente preload in testa (sconsigliato
                  // da Next quando l'immagine LCP cambia con lo schermo); le due versioni puntano allo stesso file
                  loading="eager"
                  fetchPriority="high"
                  sizes="50vw"
                  // la foto sfuma verso sinistra e in basso: niente riquadro dietro al testo
                  className="object-contain object-bottom [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,black_38%),linear-gradient(to_bottom,black_80%,transparent)] [-webkit-mask-composite:source-in]"
                />
              </div>
            </div>
          </div>
          <div className="relative hidden h-[78dvh] lg:block">
            <Image
              src="/images/roberto-landi-ritratto.webp"
              alt="Roberto Landi, orologiaio a Pistoia"
              fill
              // su telefono questa versione è nascosta: "lazy" evita che venga precaricata e scaricata due volte
              // (su computer è comunque a schermo e parte subito)
              loading="lazy"
              sizes="45vw"
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
            />
          </div>
        </div>
      </section>

      {/* le garanzie, subito: tolgono il rischio dove si decide */}
      <TrustBar />

      {/* COMPRAVENDITA: la vetrina che scorre (con il posto vuoto "il tuo orologio qui?") e, sotto, come vendere con Roberto */}
      {/* ogni sezione sotto l'apertura ha il suo confine Suspense: l'HTML resta identico, ma React la idrata a parte,
          a priorità bassa e in task brevi, dopo intestazione e apertura (meno TBT, CTA dell'apertura subito pronte) */}
      <Suspense>
        <Showcase />
      </Suspense>


      {/* la prova: prima e dopo, e come funziona in tre passi */}
      <Suspense>
        <BeforeAfter />
      </Suspense>

      {/* RESTAURO: sequenza guidata dallo scroll */}
      <Suspense>
        <RestorationSection />
      </Suspense>

      {/* le parole dei clienti prima di vetrina e servizi */}
      <Suspense>
        <Reviews />
      </Suspense>

      {/* SERVIZI: scorrimento orizzontale */}
      <Suspense>
        <ServicesRail />
      </Suspense>



      <BrandStrip />

      {/* IL MIO MONDO: chi è Roberto, al banco (confine Suspense: idratato a parte, come le sezioni sopra) */}
      <Suspense>
      <section className="relative overflow-hidden py-16 sm:py-32">
        <Gear className="absolute -left-40 top-1/2 h-[480px] w-[480px] -translate-y-1/2 text-gold/15" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-8 lg:grid-cols-2">
          <IrisReveal>
            <ParallaxImage
              src="/images/roberto-landi-orologiaio-al-lavoro.jpg"
              alt="Roberto Landi al banco di lucidatura durante il restauro di un orologio di lusso"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/11]"
              imgClassName="grayscale-[20%]"
            />
          </IrisReveal>
          <div>
            <Reveal>
              <p className="eyebrow">Il mio mondo</p>
            </Reveal>
            <SplitText
              as="h2"
              text="Ogni dettaglio conta. Curo ogni orologio *come se fosse il mio.*"
              className="mt-6 block font-display text-3xl font-light leading-snug sm:text-5xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 leading-relaxed text-mute">
                Sono nato a Pistoia, in una famiglia di artigiani dove l&apos;orologeria c&apos;è da 40 anni. Dopo gli studi artistici dedicati alla lavorazione dei metalli ho collaborato con diversi negozi di orologeria. Oggi, poco fuori dal centro di Pistoia, ho il mio laboratorio: restauro orologi di lusso vintage e moderni, e i grandi marchi si possono provare al polso.
              </p>
              <p className="mt-4 leading-relaxed text-mute">
                Dal restauro estetico alla riparazione meccanica, nulla è lasciato al caso: è così che risveglio la bellezza di ogni orologio che passa tra le mie mani.
              </p>
              <Link href="/chi-sono" className="btn mt-8">La mia storia</Link>
            </Reveal>
          </div>
        </div>
      </section>
      </Suspense>

      {/* CONTATTI rapidi (il modulo completo è nelle pagine Contatti e Preventivo) */}
      <Suspense>
      <section className="relative overflow-hidden border-t border-line py-16 sm:py-28" aria-labelledby="contattami">
        <Gear className="absolute -right-40 -top-20 h-[460px] w-[460px] text-gold/10" teeth={28} reverse />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <p className="eyebrow">Contattami</p>
          </Reveal>
          <SplitText as="h2" id="contattami" text="Il tuo orologio merita *le mani giuste.*" className="mb-10 mt-4 block font-display text-4xl font-light sm:mb-14 sm:text-5xl" />
          <Reveal delay={0.1}>
            <QuickContact />
          </Reveal>
        </div>
      </section>
      </Suspense>
    </>
  );
}
