import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductGallery from "@/components/ProductGallery";
import JsonLd from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { formatPrice, spinFrames } from "@/data/products";
import { assoluto, getCatalogo } from "@/data/catalogo";
import { fiducia, rigaSpecifiche } from "@/data/filtri";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const { products } = await getCatalogo();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { products, reale } = await getCatalogo();
  const p = products.find((x) => x.slug === slug);
  return p ? pageMeta({ title: `${p.brand} ${p.name}`, description: p.description, path: `/shop/${p.slug}`, noindex: !reale }) : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const { products, reale } = await getCatalogo();
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  const subject = encodeURIComponent(`Richiesta informazioni: ${p.brand} ${p.name} (${p.ref})`);
  const frames = spinFrames(p);
  const f = fiducia(p);
  const photos = [...(p.image ? [p.image] : []), ...(p.photos ?? [])];
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${p.name}`,
    brand: { "@type": "Brand", name: p.brand },
    sku: p.ref,
    description: p.description,
    image: [...photos, ...frames.slice(0, 1)].map((u) => assoluto(u, site.url)),
    itemCondition: "https://schema.org/UsedCondition",
    ...(p.price !== null && {
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "EUR",
        availability: p.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
        url: `${site.url}/shop/${p.slug}`,
        seller: { "@id": `${site.url}/#business` },
      },
    }),
  };

  const chip = "inline-flex items-center rounded-full border border-line bg-[#fbf8f2] px-3 py-1 text-[0.8125rem] text-fg/75";
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
      {reale && <JsonLd data={productLd} />}
      <JsonLd data={breadcrumbLd([{ name: "Orologi", path: "/shop" }, { name: `${p.brand} ${p.name}`, path: `/shop/${p.slug}` }])} />
      <Link href="/shop#orologi" className="scelta !min-h-10 !rounded-full !px-4 !text-[0.8125rem]">
        <span aria-hidden>←</span> Tutti gli orologi
      </Link>
      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <ProductGallery name={`${p.brand} ${p.name}`} frames={frames} photos={photos} />
        </Reveal>
        <Reveal delay={0.1} className="lg:pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {p.esempio ? <span className="teca-tag oro !static">Scheda di esempio</span> : <p className="eyebrow">{p.brand}</p>}
          </div>
          <h1 className="mt-3 font-display text-5xl font-light leading-[1.05] sm:text-6xl">{p.name}</h1>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className={chip}>Ref. {p.ref}</span>
            <span className={chip}>{p.year}</span>
            {rigaSpecifiche(p) && <span className={chip}>{rigaSpecifiche(p)}</span>}
            {!p.esempio && <span className={chip}>{p.condition}</span>}
          </div>
          {/* prezzo chiaro e rassicurante, nel riquadro con il filetto d'oro: barrato, cifra grande, risparmio, fiducia, un pulsante */}
          <div className="certificato relative mt-8 rounded-2xl p-5 sm:p-7">
            {!p.sold && p.listPrice != null && <s className="block text-base text-mute">{formatPrice(p.listPrice)}</s>}
            <p className={`font-display text-4xl leading-tight sm:text-5xl ${p.sold ? "text-mute" : "text-fg"}`}>{formatPrice(p.price)}</p>
            {!p.sold && p.listPrice != null && p.price != null && (
              <p className="mt-3"><span className="teca-tag nero !static">Risparmi {formatPrice(p.listPrice - p.price)}</span></p>
            )}
            {!p.sold && (
              <ul className="mt-5 grid gap-2 text-sm">
                {f.revisionato && <li className="flex gap-2"><span aria-hidden className="text-gold-2">✓</span>Revisionato nel laboratorio di {site.owner.split(" ")[0]}</li>}
                {(f.garanzia || f.corredo) && <li className="flex gap-2"><span aria-hidden className="text-gold-2">✓</span>{[f.garanzia, f.corredo].filter(Boolean).join(" · ")}</li>}
                <li className="flex gap-2"><span aria-hidden className="text-gold-2">✓</span>Spedizione assicurata o ritiro a {site.address.city}</li>
              </ul>
            )}
            {p.esempio ? (
              <div className="mt-6 grid gap-4 border-t border-line pt-5">
                <p className="text-sm leading-relaxed text-mute">
                  Questa è una scheda di esempio: così vedrai ogni orologio in vendita, da gennaio 2027. Cerchi un modello preciso? Dimmelo: lo trovo, lo controllo in laboratorio e te lo propongo.
                </p>
                <a href={whatsappLink("Buongiorno Roberto, cerco un orologio: ")} target="_blank" rel="noopener noreferrer" className="btn-wa w-full sm:w-auto sm:self-start">
                  <WhatsAppIcon className="h-5 w-5" /> Cercamelo su WhatsApp
                </a>
              </div>
            ) : p.sold ? (
              <div className="mt-2 grid gap-4">
                <p className="text-sm uppercase tracking-[0.2em] text-mute">Questo orologio è stato venduto.</p>
                <a href={whatsappLink(`Buongiorno, ho visto che ${p.brand} ${p.name} è stato venduto: cerco un orologio simile.`)} target="_blank" rel="noopener noreferrer" className="btn self-start">
                  <WhatsAppIcon className="h-4 w-4" /> Cerchi un orologio simile?
                </a>
              </div>
            ) : (
              <div className="mt-6 grid gap-3">
                <a href={whatsappLink(`Buongiorno, vorrei informazioni su ${p.brand} ${p.name} (${p.ref}).`)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full sm:w-auto sm:self-start">
                  <WhatsAppIcon className="h-5 w-5" /> {p.price === null ? "Chiedi il prezzo su WhatsApp" : "Chiedi su WhatsApp"}
                </a>
                <a href={`mailto:${site.email}?subject=${subject}`} className="text-sm text-mute underline underline-offset-4 hover:text-gold">oppure scrivi un&apos;email</a>
              </div>
            )}
          </div>
          <h2 className="eyebrow mt-10">Scheda tecnica</h2>
          <dl className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-[#fbf8f2] text-sm">
            {([["Marca", p.brand], ["Referenza", p.ref], ["Anno", p.year], ["Condizioni", p.condition], ...(p.details ?? [])] as [string, string][]).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 px-4 py-3 sm:px-5">
                <dt className="text-mute">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 leading-relaxed text-mute">{p.description}</p>
        </Reveal>
      </div>
    </section>
  );
}
