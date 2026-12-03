"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Logo from "./Logo";
import { nav, site } from "@/data/site";

// Centro del cerchio da cui si apre il menu "a iride" (la posizione dell'icona del menu, in alto a sinistra)
const ORIGIN = "2.5rem 2.75rem";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.3-1.4 1.4-1.4h1.5V5.3c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v2.8h2.4V21h2.8z" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // tono del fondo sotto l'intestazione: su fondo scuro logo chiaro, su fondo chiaro logo verde e oro
  const [dark, setDark] = useState(false);
  const [noVeil, setNoVeil] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const cache = new WeakMap<Element, number>();
    // luminosità del primo fondo pieno sotto il punto (null = trasparente)
    const lum = (el: Element) => {
      if (cache.has(el)) return cache.get(el)!;
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      let v = -1;
      if (m && (m.length < 4 || Number(m[3]) > 0.6)) v = (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255;
      cache.set(el, v);
      return v;
    };
    let raf = 0;
    const check = () => {
      raf = 0;
      const h = ref.current;
      if (!h) return;
      // si guarda subito sotto il bordo dell'intestazione: è lì che si vede il passaggio tra una parte chiara e una scura
      // (a metà altezza, al confine con il piè di pagina, restava il velo chiaro sopra il verde)
      const y = Math.min(h.getBoundingClientRect().height + 6, window.innerHeight - 1);
      let tone = -1;
      for (const el of document.elementsFromPoint(Math.min(40, window.innerWidth / 4), y)) {
        if (h.contains(el)) continue;
        for (let n: Element | null = el; n && tone < 0; n = n.parentElement) tone = lum(n);
        if (tone >= 0) break;
      }
      const d = tone >= 0 && tone < 0.35;
      setDark(d);
      // sotto l'intestazione c'è una scena ferma (es. il restauro): niente sfocatura, coprirebbe le scritte
      setNoVeil(document.elementsFromPoint(Math.min(40, window.innerWidth / 4), y).some((el) => !h.contains(el) && !!el.closest("[data-no-veil]")));
    };
    // elementsFromPoint costa: mentre scorri al massimo ogni 120 ms, più un controllo quando ti fermi
    let lastCheck = 0;
    let tail = 0;
    const run = () => {
      lastCheck = performance.now();
      if (!raf) raf = requestAnimationFrame(check);
    };
    const queue = () => {
      window.clearTimeout(tail);
      if (performance.now() - lastCheck > 120) run();
      tail = window.setTimeout(run, 140);
    };
    run();
    const late = [120, 600, 1200, 2500, 4200].map((t) => window.setTimeout(queue, t)); // dopo il cambio pagina e l'intro
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(tail);
      late.forEach(clearTimeout);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  // con il menu aperto la pagina sotto non scorre; Esc lo chiude
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // colore di menu e social: chiaro sul menu aperto e sui fondi scuri, inchiostro sui fondi chiari
  const tone = open || dark ? "text-cream" : "text-fg";

  const isActive = (href: string, also: readonly string[] = []) =>
    href === "/" ? pathname === "/" : [href, ...also].some((h) => pathname.startsWith(h));

  return (
    <>
    {/* Niente fascia dietro l'intestazione: quello che le scorre sotto si sfoca sempre di più verso l'alto, così logo e
        menu restano puliti e in evidenza. Più strati di sfocatura crescente, ognuno sfumato (vedi .veil in globals.css).
        Sta fuori dall'intestazione e senza view-transition-name: altrimenti la sfocatura non vedrebbe la pagina sotto. */}
    <div aria-hidden className={`veil ${dark ? "veil-dark" : ""} ${scrolled && !open && !noVeil ? "veil-on" : ""}`}>
      <i />
      <i />
      <i />
      <i />
    </div>
    <header
      ref={ref}
      // ferma durante lo scorrimento tra le pagine (vedi globals.css)
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* menu a sinistra, logo al centro, social a destra (su computer anche "Preventivo") */}
      <div className={`relative z-10 mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 transition-all duration-500 sm:px-8 ${scrolled ? "h-16" : "h-20 sm:h-28"}`}>
        <button
          className={`-ml-2 flex h-12 items-center gap-3 justify-self-start px-2 text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${tone}`}
          aria-label={open ? "Chiudi il menu" : "Apri il menu"}
          aria-expanded={open}
          aria-controls="menu-sito"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative flex h-3 w-6 flex-col justify-between" aria-hidden>
            <span className={`block h-px w-6 bg-current transition-all duration-500 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-500 ${open ? "w-6 -translate-y-[5.5px] -rotate-45" : "w-4"}`} />
          </span>
          <span className="hidden sm:inline">{open ? "Chiudi" : "Menu"}</span>
        </button>

        <Link href="/" aria-label="RL Lab Watches – Home" className="justify-self-center">
          {/* nero sui fondi chiari, bianco su quelli scuri (e sul menu aperto): il logo prende il colore del testo */}
          <Logo className={`transition-[height,color] duration-500 ${scrolled ? "h-9 sm:h-10" : "h-11 sm:h-14"} ${open || dark ? "text-white" : "text-fg"}`} />
        </Link>

        <div className={`flex items-center gap-1 justify-self-end transition-colors duration-500 ${tone}`}>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center hover:opacity-70">
            <InstagramIcon />
          </a>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center hover:opacity-70">
            <FacebookIcon />
          </a>
          <Link href="/preventivo" className={`btn btn-solid !ml-3 !hidden !px-4 !py-2.5 !text-xs lg:!inline-flex`}>
            Preventivo
          </Link>
        </div>
        {/* filo d'oro sotto l'intestazione, solo in cima alla pagina: separa logo e contenuto; scorrendo lo sostituisce la sfocatura */}
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-500 sm:inset-x-8 ${
            dark ? "via-cream/25" : "via-gold-2/55"
          } ${scrolled || open ? "opacity-0" : ""}`}
        />
      </div>

      {/* Menu: si apre "a iride" dall'icona in alto a sinistra, come un otturatore o un fondello che si svita */}
      <motion.nav
        id="menu-sito"
        aria-label="Menu"
        aria-hidden={!open}
        initial={false}
        animate={{ clipPath: open ? `circle(150% at ${ORIGIN})` : `circle(0% at ${ORIGIN})` }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        className={`guilloche fixed inset-0 flex flex-col bg-green-2 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-24 text-cream sm:pt-32 ${open ? "" : "pointer-events-none"}`}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 sm:px-8 lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <ul className="flex flex-1 flex-col justify-center gap-1">
            {nav.map((item, i) => (
              <motion.li
                key={item.href}
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ delay: open ? 0.25 + i * 0.05 : 0, duration: 0.45 }}
              >
                <Link href={item.href} tabIndex={open ? 0 : -1} className={`block py-1.5 font-display text-4xl sm:text-6xl ${isActive(item.href, item.also) ? "text-gold-3" : "text-cream hover:text-gold-3"}`}>
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
          <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ delay: open ? 0.5 : 0 }} className="flex flex-col justify-end gap-6 lg:justify-center">
            {/* le pagine secondarie, piccole: marche e domande frequenti */}
            <p className="flex gap-6 text-sm uppercase tracking-[0.2em] text-cream/80">
              <Link href="/marche" tabIndex={open ? 0 : -1} className="hover:text-gold-3">Marche</Link>
              <Link href="/faq" tabIndex={open ? 0 : -1} className="hover:text-gold-3">FAQ</Link>
            </p>
            <div className="space-y-4 border-t border-cream/15 pt-6">
              <Link href="/preventivo" tabIndex={open ? 0 : -1} className="btn btn-solid w-full justify-center">Richiedi un preventivo</Link>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-cream/80">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} tabIndex={open ? 0 : -1} className="inline-flex min-h-11 items-center hover:text-gold-3">{site.phone}</a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="inline-flex min-h-11 items-center hover:text-gold-3">Instagram</a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="inline-flex min-h-11 items-center hover:text-gold-3">Facebook</a>
              </div>
              <p className="tag-mono text-center text-xs text-cream/65">{site.address.street} · {site.address.city}</p>
            </div>
          </motion.div>
        </div>
      </motion.nav>
    </header>
    </>
  );
}
