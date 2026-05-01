import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function LandingShell({ children }) {
  const reduceMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const pointerFrame = useRef(0);

  useEffect(() => {
    return () => window.cancelAnimationFrame(pointerFrame.current);
  }, []);

  const cosmicStyle = useMemo(() => ({ "--mx": pointer.x + "px", "--my": pointer.y + "px" }), [pointer]);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    window.cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = window.requestAnimationFrame(() => {
      setPointer({
        x: Math.round(event.clientX - rect.left),
        y: Math.round(event.clientY - rect.top),
      });
    });
  };

  return (
    <main
      className="sincro-landing sincro-field relative min-h-screen w-full overflow-x-hidden bg-[var(--paper)]"
      style={cosmicStyle}
      onPointerMove={handlePointerMove}
    >
      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:text-white">
        Pular para o conteúdo
      </a>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-[0.28] [background:radial-gradient(420px_circle_at_var(--mx)_var(--my),rgba(141,163,153,.12),transparent_64%)]" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--paper)] pb-24 shadow-[0_18px_90px_rgba(30,36,33,0.06)] md:pb-0">
        {children}
      </div>
    </main>
  );
}
