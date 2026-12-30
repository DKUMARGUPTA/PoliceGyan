"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** वैश्विक खोज — धारा-नंबर समझकर सही पेज पर भेजना */
export default function SearchBox({ dark = false }: { dark?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const s = q.trim();
    if (!s) return;
    // धारा-नंबर / कानून-कोड प्रश्न → कनवर्टर (IPC/CrPC) या धारा-ज्ञानकोश
    const isLawCode = /^\s*(ipc|crpc|iea|bns|bnss|bsa)\b/i.test(s);
    const isDharaNum = /(धारा|section)\s*\d/i.test(s);
    if (/^\s*ipc|crpc|iea/i.test(s)) router.push(`/converter?q=${encodeURIComponent(s)}`);
    else if (isLawCode || isDharaNum) router.push(`/sections?q=${encodeURIComponent(s)}`);
    else router.push(`/questions?q=${encodeURIComponent(s)}`);
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <div className="relative flex-1">
        <svg
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
          width="17" height="17" viewBox="0 0 24 24" fill="none"
          stroke={dark ? "rgba(255,255,255,.6)" : "#777e81"} strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="खोजें — जैसे FIR, गिरफ्तारी, धारा 173, IPC 302…"
          className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none transition ${
            dark
              ? "border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-brand-accentl"
              : "input"
          }`}
          aria-label="खोज"
        />
      </div>
      <button type="submit" className={dark ? "btn-primary shrink-0" : "btn-dark shrink-0"}>
        खोजें
      </button>
    </form>
  );
}
