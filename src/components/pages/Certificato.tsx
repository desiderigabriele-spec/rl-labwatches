/**
 * Compravendita: le quattro promesse come un certificato. Cornice d'oro con il filetto interno, spunte d'oro,
 * la firma di Roberto e il sigillo RL in fondo.
 */
export default function Certificato({ items }: { items: string[][] }) {
  return (
    <div className="certificato relative mx-auto max-w-4xl rounded-md px-5 py-8 sm:px-12 sm:py-12">
      <p className="eyebrow text-center">Ogni orologio esce con</p>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {items.map(([t, d]) => (
          <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-3 border-b border-dotted border-gold-2/50 py-4 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
            <span aria-hidden className="mt-0.5 grid h-7 w-7 place-items-center rounded-full bg-[image:var(--oro-spazzolato)] text-sm text-fg">✓</span>
            <span>
              <span className="block font-display text-2xl leading-tight">{t}</span>
              <span className="mt-1 block text-base leading-relaxed text-mute">{d}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-end justify-between gap-4 border-t border-gold-2/40 pt-5">
        <div>
          <p className="font-display text-2xl italic text-gold sm:text-3xl">Roberto Landi</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mute">Orologiaio · Pistoia</p>
        </div>
        <span aria-hidden className="grid h-16 w-16 flex-none place-items-center rounded-full bg-[image:var(--oro-spazzolato)] font-display text-xl font-semibold text-fg shadow-[inset_0_0_0_3px_rgb(0_0_0/0.14),0_6px_16px_rgb(120_90_30/0.25)]">
          RL
        </span>
      </div>
    </div>
  );
}
