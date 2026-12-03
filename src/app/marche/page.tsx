import { DarkHero, EndCta } from "@/components/pages/Bits";
import PalcoMarche from "@/components/pages/PalcoMarche";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Riparazione Rolex, Patek e Omega a Pistoia",
  description:
    "Riparazione e restauro di Rolex, Patek Philippe, Audemars Piguet, Cartier, Tudor e Omega a Pistoia, da orologiaio indipendente. Preventivo gratuito su foto.",
  path: "/marche",
});

export default function MarchePage() {
  return (
    <>
      <DarkHero
        h1="Riparazione di Rolex, Patek Philippe e grandi marche a Pistoia"
        title={
          <>
            Ogni maison ha i suoi segreti. <em className="text-gold-3">Li conosco a memoria.</em>
          </>
        }
        intro="Calibri, finiture, tolleranze: ogni casa orologiera ha le sue. Questi sono i marchi che passano più spesso sul mio banco, ma lavoro su tutti i movimenti di qualità."
        crumbs={[{ name: "Marche", path: "/marche" }]}
      />
      <section className="guilloche relative bg-night pb-20 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <PalcoMarche />
        </div>
      </section>
      <EndCta
        title={<>Un&apos;altra <em className="text-gold">marca?</em></>}
        text="Lavoro su tutti i movimenti meccanici e automatici di qualità. Mandami una foto e ti dico subito."
        whatsapp="Buongiorno Roberto, ho un orologio di un'altra marca da far vedere."
      />
    </>
  );
}
