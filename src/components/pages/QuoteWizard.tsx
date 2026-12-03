"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brands } from "@/data/brands";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import BrandLogo from "@/components/BrandLogo";
import Tocca from "./Tocca";

/**
 * Preventivo in tre passi brevi: che orologio è, cosa serve, come ti rispondo.
 * Invio con /api/contatto (email a Roberto); se l'invio diretto non è attivo si apre WhatsApp con tutto già scritto.
 * Le foto si mandano su WhatsApp (un tocco, messaggio già pronto).
 */
const NEEDS = [...services.filter((s) => s.slug !== "consegna-e-ritiro").map((s) => s.title), "Non so, da valutare"];

export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [need, setNeed] = useState("");
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  // servizio già scelto dalla pagina Restauro (?servizio=...)
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("servizio");
    if (s && NEEDS.includes(s)) setNeed(s);
  }, []);

  const watch = [brand, model.trim()].filter(Boolean).join(" ");
  const summary = `Richiesta di preventivo. Orologio: ${watch || "-"}. Intervento: ${need || "-"}.${f.message.trim() ? ` ${f.message.trim()}` : ""}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = f.email.trim();
    const phone = f.phone.trim();
    if (!f.name.trim()) return setError("Scrivi il tuo nome.");
    if (!email && !phone) return setError("Lasciami l'email o il telefono: basta uno dei due.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError("Controlla l'email: non sembra giusta.");
    setError("");
    setState("sending");
    const payload = { kind: "preventivo", name: f.name.trim(), email, phone, brand, model: model.trim(), service: need, message: f.message.trim() || "(nessuna descrizione)", website: f.website };
    try {
      const res = await fetch("/api/contatto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) return setState("sent");
      if (res.status === 503) {
        window.open(whatsappLink(`Buongiorno Roberto, sono ${payload.name}. ${summary}`), "_blank", "noopener");
        return setState("sent");
      }
      setError("Invio non riuscito: riprova, oppure usa WhatsApp qui sotto.");
    } catch {
      setError("Invio non riuscito: controlla la connessione, oppure usa WhatsApp qui sotto.");
    }
    setState("idle");
  };

  const field = "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-fg outline-none placeholder:text-mute/60 focus:border-gold";
  const label = "text-xs font-semibold uppercase tracking-[0.2em] text-mute";
  const titles = ["Che orologio è?", "Cosa ti serve?", "Come ti rispondo"];

  if (state === "sent")
    return (
      <div className="rounded-2xl border border-line bg-paper-2 p-10 text-center" role="status">
        <p className="font-display text-4xl font-light">Grazie, <em className="text-gold">ci penso io.</em></p>
        <p className="mx-auto mt-3 max-w-md text-mute">Ti rispondo entro la giornata lavorativa. Se vuoi, intanto mandami qualche foto: aiuta a darti una stima precisa.</p>
        <a href={whatsappLink(`Buongiorno Roberto, ti mando le foto per il preventivo (${watch || "il mio orologio"}).`)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-6 inline-flex">
          <WhatsAppIcon className="h-5 w-5" />
          Mando le foto su WhatsApp
        </a>
      </div>
    );

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start lg:gap-10">
    <div className="rounded-2xl border border-line bg-paper-2 p-5 sm:p-10">
      {/* i tre passi come gli indici del quadrante, uniti da un filo d'oro che si riempie; si torna indietro toccandoli */}
      <ol className="flex items-center" aria-label="Passi">
        {titles.map((t, i) => (
          <li key={t} className={`flex items-center ${i < 2 ? "flex-1" : ""}`}>
            <button
              type="button"
              disabled={i >= step}
              onClick={() => setStep(i)}
              aria-current={i === step ? "step" : undefined}
              aria-label={`Passo ${i + 1}: ${t}`}
              className={`indice flex-none !cursor-default disabled:opacity-100 ${i <= step ? "is-on" : ""} ${i < step ? "!cursor-pointer" : ""}`}
            >
              {["I", "II", "III"][i]}
            </button>
            {i < 2 && (
              <span aria-hidden className="mx-2 h-[3px] flex-1 overflow-hidden rounded-full bg-line">
                <span className="block h-full bg-[image:var(--oro-spazzolato)] transition-[width] duration-500" style={{ width: step > i ? "100%" : "0%" }} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <p className="eyebrow">Passo {["I", "II", "III"][step]} di III</p>
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="text-sm text-mute underline underline-offset-2 hover:text-gold">
            Indietro
          </button>
        )}
      </div>
      <h2 className="mt-2 font-display text-4xl font-light">{titles[step]}</h2>

      {step === 0 && (
        <div className="mt-6">
          <Tocca>Tocca la marca</Tocca>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-4" role="group" aria-label="Marca">
            {brands.map((b) => (
              <button key={b.slug} type="button" aria-pressed={brand === b.name} aria-label={b.name} onClick={() => setBrand(b.name)} className="scelta !min-h-16 !px-2">
                <BrandLogo brand={b} className={`max-w-full ${b.ratio > 3 ? "h-4 sm:h-5" : b.ratio < 1.5 || b.slug === "patek-philippe" ? "h-9" : "h-7"}`} />
              </button>
            ))}
            <button type="button" aria-pressed={brand === "Altra marca"} onClick={() => setBrand("Altra marca")} className="scelta col-span-3 !min-h-12 sm:col-span-2 sm:!min-h-16">
              Un&apos;altra marca
            </button>
          </div>
          <label className="mt-6 block">
            <span className={label}>Modello o referenza (se lo sai)</span>
            <input value={model} onChange={(e) => setModel(e.target.value)} placeholder="Es. Submariner 16610" className={field} />
          </label>
          {brand ? (
            <button type="button" onClick={() => setStep(1)} className="btn-solid mt-8">
              Avanti{brand !== "Altra marca" ? ` con ${brand}` : ""} <span aria-hidden>→</span>
            </button>
          ) : (
            <p className="mt-8 inline-flex min-h-12 items-center rounded-full border border-dashed border-paper-3 px-5 text-sm text-mute">Scegli una marca per andare avanti</p>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="mt-8">
          <Tocca>Tocca il lavoro che ti serve</Tocca>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3" role="group" aria-label="Intervento">
            {NEEDS.map((n) => (
              <button key={n} type="button" aria-pressed={need === n} onClick={() => { setNeed(n); setStep(2); }} className="scelta !min-h-14 !justify-start text-left">
                {n}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className="mt-8 space-y-5">
          <label className="block">
            <span className={label}>Raccontami il problema (facoltativo)</span>
            <textarea rows={3} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Es. si ferma dopo un giorno, vetro graffiato…" className={`${field} resize-none`} />
          </label>
          <input name="website" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className={label}>Nome</span>
              <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className={label}>Email</span>
              <input type="email" inputMode="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" className={field} />
            </label>
            <label className="block">
              <span className={label}>Telefono</span>
              <input type="tel" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" className={field} />
            </label>
          </div>
          <p className="text-xs text-mute">
            Email o telefono: basta uno dei due. Uso i tuoi dati solo per risponderti, come spiegato nell&apos;
            <Link href="/privacy" className="underline hover:text-gold">informativa sulla privacy</Link>.
          </p>
          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={state === "sending"} className="btn btn-solid disabled:opacity-60">
              {state === "sending" ? "Invio…" : "Invia la richiesta"}
            </button>
            <a href={whatsappLink(`Buongiorno Roberto. ${summary} Ti mando le foto.`)} target="_blank" rel="noopener noreferrer" className="btn">
              <WhatsAppIcon className="h-4 w-4" /> Oppure su WhatsApp, con le foto
            </a>
          </div>
        </form>
      )}
    </div>
    <Busta righe={[["Marca", brand === "Altra marca" ? "altra marca" : brand], ["Modello", model.trim()], ["Lavoro", need], ["Problema", f.message.trim()], ["Cliente", f.name.trim()]]} />
    </div>
  );
}

/**
 * La busta di lavorazione che gli orologiai legano a ogni orologio: si compila a penna mentre rispondi.
 * Alla fine è il riassunto di quello che arriva a Roberto.
 */
function Busta({ righe }: { righe: [string, string][] }) {
  return (
    <aside className="busta lg:sticky lg:top-28" aria-label="Riepilogo della richiesta">
      <div className="flex justify-between border-b border-[#8a6a2a]/40 pb-2 text-[0.6875rem] uppercase tracking-[0.2em] text-[#7a5d22]">
        <span>Busta di lavorazione</span>
        <span>RL · Pistoia</span>
      </div>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3">
        {righe.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="py-2 text-xs text-[#7a5d22]">{k}</dt>
            <dd className="min-h-9 border-b border-dashed border-[#8a6a2a]/45 py-1.5 font-display text-lg italic leading-snug text-[#2a3a6b] [overflow-wrap:anywhere]">
              {v ? <span className="penna">{v}</span> : <span className="text-[#2a3a6b]/25">…</span>}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
