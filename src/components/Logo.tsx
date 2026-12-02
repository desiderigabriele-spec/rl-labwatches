import { LOGO_SVG, LOGO_VIEWBOX } from "@/brand/rl-logo";

/**
 * Logo RL Lab Watches: il monogramma "RL" tagliato dalla scritta LAB WATCHES (file del marchio in public/brand).
 * È disegnato in linea con il colore del testo (currentColor): verde sui fondi chiari, crema sui fondi scuri,
 * così basta cambiare la classe di colore. Nessuna immagine da scaricare.
 */
export default function Logo({ className = "", title = "RL Lab Watches" }: { className?: string; title?: string }) {
  const [, , w, h] = LOGO_VIEWBOX.split(" ").map(Number);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label={title}
      className={`inline-block w-auto ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
      dangerouslySetInnerHTML={{ __html: LOGO_SVG }}
    />
  );
}
