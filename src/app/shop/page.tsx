import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { BrandNav } from "@/components/ShopGrid";
import ShopFiltri from "@/components/ShopFiltri";
import Showcase from "@/components/Showcase";
import Certificato from "@/components/pages/Certificato";
import ContoAllaRovescia from "@/components/pages/ContoAllaRovescia";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { getCatalogo } from "@/data/catalogo";
import { whatsappLink } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata() {
  const { reale } = await getCatalogo();
  return pageMeta({
    title: "Compravendita orologi di lusso a Pistoia",
    description: "Orologi di lusso usati e d'epoca selezionati a Pistoia: ognuno aperto, controllato e revisionato in laboratorio prima della vendita, con garanzia scritta.",
    path: "/shop",
    noindex: !reale,
  });
}

const PROMISE = [
  ["Revisionato in laboratorio", "Ogni orologio lo apro, lo controllo e lo regolo prima di metterlo in vendita."],
  ["Garanzia 12 mesi", "Scritta, sul movimento e sul lavoro fatto."],
  ["Autenticità verificata", "Controllo movimento, numeri e componenti, con le foto."],
  ["Ritiro o spedizione assicurata", "A Pistoia su appuntamento, oppure con corriere assicurato."],
];

export default async function ShopPage() {
  const { products, reale } = await getCatalogo();
  return (
    <>
      <PageHero
        h1="Compravendita di orologi di lusso a Pistoia"
        title="Orologi aperti, controllati *e revisionati da me.*"
        intro={
          <>
            Puoi chiedermi un modello preciso, o affidarmi il tuo da vendere.
            <ContoAllaRovescia />
          </>
        }
        crumbs={[{ name: "Orologi", path: "/shop" }]}
      />
      <Showcase
        eyebrow="In vetrina"
        title="Scegli la tua marca"
        intro="Ogni orologio in vetrina è aperto, controllato e revisionato da me. Vuoi vendere il tuo? Lo metto in vendita così com'è, oppure, se vuoi, prima lo restauro per aumentarne il valore."
      />

      {/* tutti gli orologi, con i filtri; finché non ci sono quelli veri, le schede di esempio (fuori da Google) */}
      <section id="orologi" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="eyebrow">Tutti gli orologi</p>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
            Scegli, guarda, <em className="text-gold">chiedimi.</em>
          </h2>
        </Reveal>
        {!reale && (
          <p className="mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-gold-2/40 bg-[#fbf8f2] px-4 py-3 text-sm leading-relaxed text-fg/80 sm:px-5">
            <span className="teca-tag oro !static mt-0.5 flex-none">Esempio</span>
            <span>Queste sono schede di esempio: così vedrai ogni orologio in vendita, con le foto, il prezzo e la scheda completa. I pezzi veri arrivano a gennaio 2027.</span>
          </p>
        )}
        <div className="mt-10 mb-10 sm:mb-12">
          <BrandNav />
        </div>
        <ShopFiltri products={products} />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="eyebrow">Come compri da me</p>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
            Prima di venderlo, <em className="text-gold">lo apro io.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="mt-10">
          <Certificato items={PROMISE} />
        </Reveal>
        </div>
      </section>

      <section className="guilloche bg-green-2 text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 className="font-display text-4xl font-light sm:text-5xl">Cerchi un modello preciso?</h2>
            <p className="mt-3 max-w-xl text-cream/80">Dimmi cosa cerchi e il budget: lo trovo io, e prima di proportelo lo apro e lo controllo in laboratorio.</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-3 md:justify-end">
            <a href={whatsappLink("Buongiorno Roberto, cerco un orologio: ")} target="_blank" rel="noopener noreferrer" className="btn-wa whitespace-nowrap">
              <WhatsAppIcon className="h-5 w-5" />
              Cercamelo su WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

    </>
  );
}
