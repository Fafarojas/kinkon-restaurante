import { useEffect, useRef } from "react";

/**
 * Signature moment: spotlight suave que segue o ponteiro.
 * Respeita dispositivos touch e reduz movimento (best-effort).
 */
export function useSpotlight() {
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
    if (prefersReduced || isCoarse) return;

    const onMove = (e: PointerEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        root.style.setProperty("--spot-x", `${x.toFixed(2)}%`);
        root.style.setProperty("--spot-y", `${y.toFixed(2)}%`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);
}
