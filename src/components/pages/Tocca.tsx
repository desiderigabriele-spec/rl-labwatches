/** Scritta sopra i pulsanti di scelta: dice chiaramente che si possono toccare (dito che tocca + testo). */
export default function Tocca({ children = "Tocca per scegliere", scura = false, className = "" }: { children?: React.ReactNode; scura?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] ${scura ? "text-gold-3" : "text-gold"} ${className}`}>
      <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11" />
        <path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2" />
        <path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.5L4 15.2a1.5 1.5 0 0 1 2.3-1.9L9 15V11" />
        <path d="M6.5 4.5 5 3M14.5 4.5 16 3M10.5 2.5V1" />
      </svg>
      {children}
    </p>
  );
}
