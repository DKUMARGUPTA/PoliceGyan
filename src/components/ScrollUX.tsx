"use client";

import { useEffect, useState } from "react";
import Ico from "./Ico";

/** पढ़ाई-प्रगति पट्टी (ऊपर) + वापस-ऊपर बटन (नीचे) — लंबे पेजों के लिए */
export default function ScrollUX() {
  const [pct, setPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const p = max > 0 ? Math.min(100, Math.round((h.scrollTop / max) * 100)) : 0;
        setPct(p);
        setShowTop(h.scrollTop > 700);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* प्रगति-पट्टी — सबसे ऊपर */}
      <div className="fixed top-0 left-0 h-[3px] z-[60] bg-gradient-to-r from-[var(--accent)] to-[#22709e] transition-[width] duration-150"
           style={{ width: `${pct}%` }} aria-hidden="true" />

      {/* वापस-ऊपर */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="वापस ऊपर जाएँ"
          title="वापस ऊपर"
          className="fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/30 hover:bg-[#2579a3] transition-all fade-up"
        >
          <Ico n="arrowRight" s={18} className="-rotate-90" />
        </button>
      )}
    </>
  );
}
