"use client";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import useOnScreen from "@/lib/useOnScreen";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import RestorationStage from "./restauro/RestorationStage";
import IntakeStage, { defectAt } from "./restauro/IntakeStage";
import VerbBackdrop from "./restauro/VerbBackdrop";
import { CHAPTERS, CH_LEN, CH_START, DEFECTS, DIAL_WORN, FINAL_START, INTAKE_END } from "./restauro/chapters";
import FinalWatch, { DIAL, PHOTO } from "./restauro/FinalWatch";
import { useWarm } from "@/lib/warm";


// i passaggi seguono i tempi di restauro/chapters.ts (con un piccolo stacco tra uno e l'altro)
const steps = [
  { range: [0, INTAKE_END - 0.006], title: "Com'è arrivato", text: "Fermo da anni. Prima di toccarlo lo guardo sotto la lente e segno ogni difetto." },
  ...CHAPTERS.map((c, i) => ({ range: [CH_START + i * CH_LEN + 0.004, CH_START + (i + 1) * CH_LEN - 0.006], title: c.title, text: c.text })),
  { range: [FINAL_START, 1], title: "Torna a battere", text: "Rimontato, regolato e collaudato: pronto per altre generazioni." },
];
const pad = (n: number) => String(n).padStart(2, "0");

function Defect({ i, progress }: { i: number; progress: MotionValue<number> }) {
  // prima di essere "trovato" il difetto è grigio (mute, 5,9:1 sull'avorio), poi si accende: numero rosso, testo nero.
  // Si cambia il colore, non l'opacità: un testo al 20% non si legge (1,4:1) e Lighthouse lo segnala.
  const at = [defectAt(i) - 0.002, defectAt(i) + 0.004];
  const num = useTransform(progress, at, ["#5f5a52", "#b8321f"]);
  const txt = useTransform(progress, at, ["#5f5a52", "#141311"]);
  return (
    <li className="grid grid-cols-[1.4rem_1fr] items-baseline gap-1 sm:grid-cols-[2rem_1fr] sm:gap-2">
      <motion.span style={{ color: num }} className="font-mono text-xs font-semibold">{pad(i + 1)}</motion.span>
      <motion.span style={{ color: txt }}>{DEFECTS[i].text}</motion.span>
    </li>
  );
}

function Step({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const [a, b] = steps[i].range;
  const first = i === 0, last = i === steps.length - 1;
  // dissolvenze brevi: un passaggio esce prima che entri il successivo
  const input = [Math.max(0, a - 0.005), a + 0.012, b - 0.012, Math.min(1, b + 0.005)];
  const opacity = useTransform(progress, input, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, input, [first ? 0 : 24, 0, 0, last ? 0 : -24]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-0 lg:top-1/2 lg:-translate-y-1/2">
      <p className="font-display text-lg text-gold">
        {pad(i + 1)} / {pad(steps.length)}
      </p>
      <h3 className={`mt-1 font-display text-4xl font-light sm:text-5xl lg:text-6xl ${first ? "lg:text-7xl" : ""}`}>
        {first ? (
          <>
            Com&apos;è <em className="text-[#b8321f]">arrivato</em>
          </>
        ) : (
          steps[i].title
        )}
      </h3>
      <p className={`mt-2 max-w-sm text-base leading-snug text-mute sm:text-base sm:leading-relaxed lg:mt-4 ${first ? "hidden sm:block" : ""}`}>{steps[i].text}</p>
      {first && (
        <ol className="mt-3 grid max-w-md grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:mt-5 sm:text-sm lg:grid-cols-1 lg:gap-2">
          {DEFECTS.map((_, k) => (
            <Defect key={k} i={k} progress={progress} />
          ))}
        </ol>
      )}
    </motion.div>
  );
}


type Lenis = { scrollTo: (t: number, o?: object) => void; resize: () => void };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;
/** porta la pagina subito a y, senza scorrimento morbido */
function jump(y: number) {
  const l = lenis();
  if (l) {
    l.resize();
    l.scrollTo(y, { immediate: true, force: true });
  } else window.scrollTo({ top: y, behavior: "instant" }); // istantaneo anche con scroll-behavior: smooth
}

export default function RestorationSection() {
  const ref = useRef<HTMLElement>(null);
  /**
   * Il restauro avanza con lo scorrimento. Quando l'hai visto fino in fondo (o hai toccato "Salta") la
   * sezione si chiude sull'orologio finito con "Rivedi il restauro": tornando su non va riscorso tutto.
   * Vale solo finché resti sulla pagina: ricaricandola (o tornandoci) il restauro riparte da capo.
   * Si chiude solo quando è fuori dallo schermo, e se era sopra la pagina viene compensata: niente salti.
   */
  const [collapsed, setCollapsed] = useState(false);
  const seen = useRef(false);
  const pending = useRef<null | { mode: "keep" | "skip"; top: number; above: boolean; anchor: number }>(null);
  const markSeen = () => {
    seen.current = true;
  };
  const collapse = (mode: "keep" | "skip") => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // la sezione dopo fa da riferimento: dopo la chiusura deve restare dov'era sullo schermo
    const anchor = el.nextElementSibling?.getBoundingClientRect().top ?? r.bottom;
    pending.current = { mode, top: r.top + window.scrollY, above: r.bottom <= 0, anchor };
    setCollapsed(true);
  };
  useLayoutEffect(() => {
    const p = pending.current;
    const el = ref.current;
    if (!collapsed || !p || !el) return;
    pending.current = null;
    const h = el.offsetHeight;
    if (p.mode === "skip") {
      // dall'inizio della sezione chiusa alla sezione successiva, con un breve scorrimento
      jump(p.top);
      const next = p.top + h;
      const l = lenis();
      if (l) l.scrollTo(next, { duration: 0.9 });
      else window.scrollTo({ top: next, behavior: "smooth" });
    } else if (p.above) {
      // alcuni browser compensano da soli (scroll anchoring), altri no: misuro e correggo solo la differenza
      const now = el.nextElementSibling?.getBoundingClientRect().top ?? el.getBoundingClientRect().bottom;
      if (Math.abs(now - p.anchor) > 1) jump(window.scrollY + (now - p.anchor));
    }
  }, [collapsed]);
  // chiusa appena esce dallo schermo, dopo che è stata vista
  useEffect(() => {
    if (collapsed) return;
    const onScroll = () => {
      const el = ref.current;
      if (!seen.current || !el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= window.innerHeight) collapse("keep");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [collapsed]);
  const replay = () => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    seen.current = false;
    setCollapsed(false);
    requestAnimationFrame(() => jump(top));
  };
  const skip = () => {
    markSeen();
    collapse("skip");
  };
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // alla fine compare l'orologio restaurato
  const showDone = useTransform(scrollYProgress, [FINAL_START - 0.012, FINAL_START + 0.008], [0, 1]);
  const doneScale = useTransform(scrollYProgress, [FINAL_START - 0.012, 1], [0.92, 1.04]);
  // le lancette girano solo quando l'orologio finale è visibile
  const [finalOn, setFinalOn] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setFinalOn(v > FINAL_START - 0.015);
    if (v > 0.985 && !seen.current && !collapsed) markSeen();
  });

  // si carica quando la sezione è vicina e si ferma quando esce dallo schermo
  const near = useOnScreen(ref, "800px 0px");
  // il quadrante d'ingresso e l'orologio finale: pronti in cache prima che la sezione arrivi (lib/warm),
  // uno alla volta nell'ordine della scena, così il quadrante usurato (il primo che si vede) arriva per primo
  // solo quando la sezione si avvicina (2,5 schermate): con idle=true i ~700 KB partivano appena finito il caricamento
  useWarm([DIAL_WORN, DIAL, PHOTO], ref, { serial: true, idle: false, margin: "250% 0px" });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (near) setLoaded(true);
  }, [near]);

  if (collapsed) {
    const last = steps[steps.length - 1];
    return (
      <section ref={ref} className="relative border-y border-line bg-paper-2" aria-label="Un restauro tipo, passo dopo passo (ricostruzione illustrativa)">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pb-16 pt-14 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Un restauro tipo, passo dopo passo</p>
            <h3 className="mt-3 font-display text-4xl font-light sm:text-5xl lg:text-6xl">{last.title}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-mute">
              {last.text} Sei lavori al banco, dal movimento alla cassa. Ricostruzione illustrativa delle fasi che seguo davvero.
            </p>
            <button type="button" onClick={replay} className="btn btn-solid mt-7 inline-flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
              Rivedi il restauro
            </button>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-[min(78vw,30rem)] lg:order-2">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(250,238,212,0.5),transparent_70%)]" />
            <div className="watch-done relative h-full w-full">
              <FinalWatch active={near} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[720vh] border-y border-line bg-paper-2 lg:h-[980vh]" aria-label="Un restauro tipo, passo dopo passo (ricostruzione illustrativa)">
      <div data-no-veil className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pt-24 sm:px-8 sm:pt-28">
          <p className="eyebrow">Un restauro tipo, passo dopo passo</p>
          <button
            type="button"
            onClick={skip}
            className="shrink-0 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-mute backdrop-blur transition-colors hover:border-fg hover:text-fg"
          >
            Salta <span aria-hidden>↓</span>
          </button>
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-rows-[1fr_auto] px-4 pt-3 lg:pt-0 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:px-8 lg:pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-1">
          <div className="relative order-2 h-48 lg:order-1 lg:h-auto">
            {steps.map((_, i) => (
              <Step key={i} i={i} progress={scrollYProgress} />
            ))}
          </div>
          <div className="relative order-1 min-h-0 lg:order-2">
            {/* lampada sul banco */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(250,238,212,0.5),transparent_70%)]" />
            {/* quadrante d'arrivo e orologio finito montati solo con la sezione vicina (loaded, 800 px): le loro foto non
                partono più durante il caricamento della home (il lazy del browser non basta sulle reti lente) e all'avvio
                c'è meno da idratare. useWarm le ha già in cache quando compaiono */}
            {loaded && (
              <>
                <IntakeStage progress={scrollYProgress} />
                <motion.div style={{ opacity: showDone }} className="pointer-events-none absolute inset-0 p-2 sm:p-6">
                  <div className="flex h-full w-full items-center justify-center" style={{ containerType: "size" }}>
                    <motion.div style={{ scale: doneScale, width: "min(100cqw, 100cqh)" }} className="watch-done relative aspect-square">
                      <FinalWatch active={finalOn && near} />
                    </motion.div>
                  </div>
                </motion.div>
              </>
            )}
            {/* il verbo ha la sua riga in alto; il pezzo usa solo lo spazio che resta sotto, su qualsiasi schermo */}
            <div className="pointer-events-none absolute inset-0 flex flex-col">
              <VerbBackdrop progress={scrollYProgress} />
              <div className="min-h-0 flex-1 px-2 py-5 sm:px-6 sm:py-6">
                <div className="flex h-full w-full items-center justify-center" style={{ containerType: "size" }}>
                  <RestorationStage progress={scrollYProgress} active={loaded && near} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-line">
          <motion.div style={{ width: bar }} className="h-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
