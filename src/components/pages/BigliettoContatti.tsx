"use client";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { site, whatsappLink } from "@/data/site";
import { statoLaboratorio } from "@/lib/orari";

/**
 * Contatti: un solo biglietto da visita con la cornice d'oro. Foto, nome, indirizzo, lo stato vero del laboratorio
 * (aperto / chiuso, ora italiana) e i tre pulsanti grandi tutti in fila: WhatsApp, Chiama, Indicazioni.
 */
export default function BigliettoContatti({ maps }: { maps: string }) {
  const [stato, setStato] = useState<ReturnType<typeof statoLaboratorio> | null>(null);
  useEffect(() => {
    const t = () => setStato(statoLaboratorio());
    t();
    const id = window.setInterval(t, 60000);
    return () => window.clearInterval(id);
  }, []);
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  return (
    <div className="biglietto rounded-2xl p-5 sm:p-8">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/roberto-chat.webp" alt="Roberto Landi" width={64} height={64} className="h-16 w-16 flex-none rounded-full bg-[image:var(--oro-spazzolato)] object-cover p-[2px]" />
        <div>
          <p className="font-display text-2xl leading-tight">Roberto Landi</p>
          <p className="mt-0.5 text-sm leading-snug text-mute">
            Orologiaio · {site.address.street}, {site.address.city}
          </p>
        </div>
      </div>
      <p className="mt-5 h-8" aria-live="polite">
        {stato && (
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${stato.open ? "bg-[#e6f1ea] text-[#1d5a3a]" : "bg-[#f3e9dc] text-gold"}`}>
            <span aria-hidden className={`h-2 w-2 rounded-full ${stato.open ? "bg-wa" : "bg-gold"}`} />
            {stato.text}
          </span>
        )}
      </p>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        <a href={whatsappLink("Buongiorno Roberto, le scrivo dal sito.")} target="_blank" rel="noopener noreferrer" className="azione tile-oro">
          <WhatsAppIcon className="h-6 w-6" />
          WhatsApp
        </a>
        <a href={tel} className="azione">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          Chiama
        </a>
        <a href={maps} target="_blank" rel="noopener noreferrer" className="azione">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.4" />
          </svg>
          Indicazioni
        </a>
      </div>
      <div className="mt-6 grid gap-1 border-t border-line pt-5 text-sm">
        <a href={tel} className="flex justify-between gap-4 py-1 hover:text-gold">
          <span className="text-mute">Telefono</span>
          {site.phone}
        </a>
        <a href={`mailto:${site.email}`} className="flex justify-between gap-4 py-1 hover:text-gold">
          <span className="text-mute">Email</span>
          {site.email}
        </a>
        <p className="flex justify-between gap-4 py-1">
          <span className="text-mute">Social</span>
          <span className="flex gap-4">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Facebook</a>
          </span>
        </p>
      </div>
    </div>
  );
}
