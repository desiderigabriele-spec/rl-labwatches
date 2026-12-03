import PageHero from "./PageHero";
import type { LegalPage as LP } from "@/content/legal";

const slug = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Testo legale invariato, impaginato per leggerlo comodo: in cima un "in breve" scuro (dove c'è), l'indice come
 * etichette tutte visibili (a lato sul computer), i capitoli numerati con §. Un titolo seguito subito da un altro
 * titolo (es. "Politica di Spedizione e Consegna" sopra "Spedizione e Consegna") è un doppione e non si ripete.
 * `intro`: un blocco della pagina prima del testo (Spedizioni: il viaggio dell'orologio).
 */
export default function LegalPage({ page, path, intro }: { page: LP; path: string; intro?: React.ReactNode }) {
  const blocks = page.blocks.filter(([t], i) => !(t === "h" && page.blocks[i + 1]?.[0] === "h"));
  let n = 0;
  const heads = blocks.flatMap(([t, text]) => (t === "h" ? [{ n: ++n, text: text.replace(/^\d+\.\s*/, ""), id: slug(text) }] : []));
  const head = (text: string) => heads.find((h) => h.id === slug(text));
  return (
    <>
      <PageHero eyebrow="Informazioni legali" title={page.title} crumbs={[{ name: page.title, path }]} />
      {intro}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[15rem_1fr] lg:gap-12">
        {heads.length > 2 && (
          <nav aria-label="Indice" className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Indice · tocca un capitolo</p>
            <ol className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-1">
              {heads.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="scelta !min-h-10 !justify-start !rounded-full !px-3 !py-1.5 !text-[0.8125rem] lg:!min-h-0 lg:!rounded-lg lg:!border-transparent lg:!bg-transparent lg:!shadow-none lg:hover:!border-line">
                    <span className="text-gold-2 tabular-nums">§ {h.n}</span>
                    <span className="text-left">{h.text}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <article className="max-w-3xl">
          {page.summary && (
            <div className="guilloche mb-14 rounded-2xl bg-night p-6 text-cream sm:p-9">
              <p className="eyebrow !text-gold-3">In breve</p>
              <ul className="mt-4 space-y-3">
                {page.summary.map((t) => (
                  <li key={t} className="flex gap-3 text-lg leading-relaxed text-cream/90">
                    <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-3" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-cream/65">Qui sotto il testo completo, che è quello che vale.</p>
            </div>
          )}
          {blocks.map(([type, text], i) => {
            if (type === "h") {
              const h = head(text);
              return (
                <h2 key={i} id={slug(text)} className="mt-14 flex scroll-mt-28 items-baseline gap-3 border-t border-line pt-8 font-display text-3xl font-light text-fg first:mt-0 first:border-t-0 first:pt-0">
                  <span className="flex-none text-lg text-gold-2 tabular-nums">§ {h?.n}</span>
                  <span>{h?.text ?? text}</span>
                </h2>
              );
            }
            return type === "note" ? (
              <p key={i} className="mt-12 border-t border-line pt-6 text-sm text-mute">{text}</p>
            ) : (
              <p key={i} className="mt-4 text-base leading-[1.8] text-mute">{text}</p>
            );
          })}
        </article>
      </div>
    </>
  );
}
