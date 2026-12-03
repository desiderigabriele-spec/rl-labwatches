"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppButton";

/**
 * Chat dei contatti, al posto della lunetta: un piccolo dialogo guidato (di cosa hai bisogno, che orologio è) che
 * finisce su WhatsApp, email o telefono con il messaggio già scritto. Nessun servizio esterno e nessuna libreria:
 * il pannello si monta solo quando lo apri, il pulsante è un elemento fermo (niente animazioni continue).
 */
const TOPICS = [
  { k: "restauro", label: "Restauro o riparazione", ask: "Che orologio è e cosa ha? Marca, modello e il problema, se lo sai." },
  { k: "revisione", label: "Revisione / manutenzione", ask: "Che orologio è? Marca e modello, e da quanto non viene revisionato." },
  { k: "vendere", label: "Vendere il mio orologio", ask: "Che orologio vuoi vendere? Marca, modello e anno, se lo sai." },
  { k: "comprare", label: "Comprare un orologio", ask: "Che orologio cerchi? Marca, modello o budget." },
  { k: "altro", label: "Altro", ask: "Scrivimi pure la tua domanda." },
] as const;
type Topic = (typeof TOPICS)[number];
type Msg = { from: "me" | "you"; text: string };

const SEEN = "rl-chat-hint";

function ChatIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4.5h10.5A1.5 1.5 0 0 1 16 6v6.5a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5Z" />
      <path d="M16 8.5h4a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 20 18h-1.5v3L15 18h-4.5A1.5 1.5 0 0 1 9 16.5V14" />
    </svg>
  );
}

function LineIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function Chat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // richiamo: ogni tanto il tondo si accende d'oro (ping) e a volte si allarga con "Contattami" (wide)
  const [ping, setPing] = useState(false);
  const [wide, setWide] = useState(false);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [watch, setWatch] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // il richiamo parte dopo qualche secondo e si ripete ogni 20 s, al massimo 6 volte; una volta su due si allarga.
  // Si ferma per sempre (in questa visita) appena la chat è stata aperta; niente richiamo con "riduci movimento".
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN);
    } catch {}
    if (seen || open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPing(false);
      setWide(false);
      return;
    }
    const timers: number[] = [];
    let n = 0;
    const cycle = () => {
      if (n >= 6) return;
      const largo = n % 2 === 0;
      n++;
      setPing(true);
      if (largo) setWide(true);
      timers.push(window.setTimeout(() => setPing(false), 2600));
      if (largo) timers.push(window.setTimeout(() => setWide(false), 5200));
      timers.push(window.setTimeout(cycle, 20000));
    };
    timers.push(window.setTimeout(cycle, 4500));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // l'ultima risposta sempre in vista
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
    if (topic && watch === null) input.current?.focus({ preventScroll: true });
  }, [topic, watch, open]);

  const restart = () => {
    setTopic(null);
    setWatch(null);
    setDraft("");
  };
  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    setWatch(draft.trim());
  };

  const msgs: Msg[] = [{ from: "you", text: "Ciao, sono Roberto. Di cosa hai bisogno? Rispondi qui sotto, oppure scrivimi o chiamami dai pulsanti in alto." }];
  if (topic) {
    msgs.push({ from: "me", text: topic.label }, { from: "you", text: topic.ask });
    if (watch !== null) {
      if (watch) msgs.push({ from: "me", text: watch });
      msgs.push({ from: "you", text: "Perfetto. Come preferisci continuare? Ti rispondo io, di persona." });
    }
  }

  const text = topic
    ? `Buongiorno Roberto, ti scrivo dal sito. ${topic.label}.${watch ? ` ${watch}` : ""}`
    : "Buongiorno Roberto, ti scrivo dal sito.";
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Richiesta dal sito: ${topic?.label ?? "informazioni"}`)}&body=${encodeURIComponent(`${text}\n\n`)}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-roberto"
        aria-label={open ? "Chiudi" : "Contatta Roberto"}
        className={`chat-fab${ping && !open ? " is-ping" : ""}${wide && !open ? " is-wide" : ""}`}
      >
        <span className="chat-fab-ico">
          {open ? (
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <ChatIcon className="h-5 w-5" />
          )}
        </span>
        <span className="chat-fab-txt" aria-hidden>
          Contattami
        </span>
      </button>

      {open && (
        <div id="chat-roberto" role="dialog" aria-label="Contatta Roberto" data-lenis-prevent className="chat-panel">
          <div className="flex items-center gap-3 px-5 pb-3.5 pt-4">
            <span className="chat-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/roberto-chat.webp" alt="" width={44} height={44} onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl leading-tight text-fg">Roberto Landi</p>
              <p className="mt-0.5 text-xs tracking-[0.04em] text-mute">Orologiaio a Pistoia · rispondo io</p>
            </div>
            {topic && (
              <button type="button" onClick={restart} className="text-xs text-mute underline decoration-gold-2 underline-offset-4 hover:text-fg">
                Ricomincia
              </button>
            )}
          </div>
          <div className="chat-filo" aria-hidden />

          {/* subito, senza domande: chi sa già cosa vuole */}
          <div className="grid grid-cols-3 gap-1 px-3 py-2.5">
            <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="chat-quick">
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
            <a href={mail} className="chat-quick">
              <LineIcon d="M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7" />
              Email
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="chat-quick">
              <LineIcon d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
              Chiama
            </a>
          </div>
          <div className="mx-5 h-px bg-line" aria-hidden />

          <div ref={body} className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-4 py-4">
            {msgs.map((m, i) => (
              <p key={i} className={`chat-msg ${m.from === "you" ? "chat-lui" : "chat-tu"}`}>
                {m.text}
              </p>
            ))}

            {!topic && (
              <div className="flex flex-wrap gap-2 pt-1">
                {TOPICS.map((t) => (
                  <button key={t.k} type="button" onClick={() => setTopic(t)} className="chat-chip">
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            {topic && watch !== null && (
              <div className="grid gap-2 pt-1">
                <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full">
                  <WhatsAppIcon className="h-5 w-5" /> Continua su WhatsApp
                </a>
                <a href={mail} className="btn w-full text-fg">
                  Scrivimi un&apos;email
                </a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="chat-go">
                  Chiamami · {site.phone}
                </a>
                <Link href="/preventivo" onClick={() => setOpen(false)} className="pt-1 text-center text-xs text-mute underline decoration-gold-2 underline-offset-4 hover:text-fg">
                  Preferisci un preventivo con le foto? Compila il modulo
                </Link>
              </div>
            )}
          </div>

          {topic && watch === null && (
            <form onSubmit={send} className="flex items-end gap-2 border-t border-line p-3">
              <label htmlFor="chat-testo" className="sr-only">
                Il tuo messaggio
              </label>
              <textarea
                id="chat-testo"
                ref={input}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) send(e);
                }}
                placeholder="Es. Rolex Submariner, si ferma dopo un giorno"
                className="chat-campo"
              />
              <button type="submit" className="chat-invia">
                {draft.trim() ? "Invia" : "Salta"}
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}
