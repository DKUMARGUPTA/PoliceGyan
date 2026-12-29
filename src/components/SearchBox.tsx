"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import Ico from "./Ico";
import { SECTIONS } from "@/data/sections";
import { QUESTIONS } from "@/data/questions";
import { GLOSSARY } from "@/data/glossary";
import { tokens } from "@/lib/search";

type Hit = { label: string; sub: string; href: string; kind: string };

export default function SearchBox({ big = false }: { big?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const hits: Hit[] = useMemo(() => {
    const ts = tokens(q);
    if (!ts.length) return [];
    const out: Hit[] = [];

    for (const s of SECTIONS) {
      const hay = `${s.law} ${s.sec} ${s.title} ${s.gist} ${s.old ?? ""}`.toLowerCase();
      if (ts.every((t) => hay.includes(t)))
        out.push({ label: `${s.law} ${s.sec} — ${s.title}`, sub: s.gist.slice(0, 70), href: `/dhara?q=${encodeURIComponent(`${s.law} ${s.sec}`)}`, kind: "धारा" });
    }
    for (const x of QUESTIONS) {
      const hay = `${x.q} ${x.short} ${x.tags.join(" ")}`.toLowerCase();
      if (ts.every((t) => hay.includes(t)))
        out.push({ label: x.q, sub: x.short.slice(0, 70), href: `/prashn?q=${encodeURIComponent(x.q)}`, kind: "प्रश्न" });
    }
    for (const g of GLOSSARY) {
      const hay = `${g.t} ${g.en ?? ""} ${g.d}`.toLowerCase();
      if (ts.every((t) => hay.includes(t)))
        out.push({ label: g.t, sub: g.d.slice(0, 70), href: `/shabdkosh?q=${encodeURIComponent(g.t)}`, kind: "शब्द" });
    }
    return out.slice(0, 7);
  }, [q]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => setHi(0), [q]);

  const go = (h?: Hit) => {
    const target = h ?? hits[hi];
    if (target) window.location.href = target.href;
    else if (q.trim()) window.location.href = `/dhara?q=${encodeURIComponent(q.trim())}`;
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <div className="relative">
        <span className={`absolute top-1/2 -translate-y-1/2 ${big ? "left-4" : "left-3"} text-muted`}>
          <Ico n="search" s={big ? 20 : 16} />
        </span>
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setHi((h) => Math.min(h + 1, hits.length - 1));
            if (e.key === "ArrowUp") setHi((h) => Math.max(h - 1, 0));
            if (e.key === "Enter") go();
          }}
          placeholder="क्या खोजें? धारा 302, FIR, ज़मानत, पंचनामा…"
          className={`input ${big ? "!pl-12 !py-3.5 !text-[1rem] !rounded-xl" : "!pl-9"}`}
          aria-label="ज्ञानकोश खोजें"
        />
        {big && (
          <button onClick={() => go()} className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-primary !py-2 !px-4 text-sm">
            खोजें
          </button>
        )}
      </div>

      {open && hits.length > 0 && (
        <div className="absolute z-40 mt-1.5 w-full card !rounded-xl overflow-hidden shadow-lg">
          {hits.map((h, i) => (
            <Link
              key={h.href + i}
              href={h.href}
              className={`flex items-start gap-3 px-3.5 py-2.5 ${i === hi ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--surface-2)]"}`}
              onMouseEnter={() => setHi(i)}
            >
              <span className="law law-old shrink-0 mt-0.5">{h.kind}</span>
              <span className="min-w-0">
                <span className="block text-[0.85rem] font-semibold truncate">{h.label}</span>
                <span className="block text-[0.73rem] text-muted truncate">{h.sub}…</span>
              </span>
            </Link>
          ))}
          <div className="px-3.5 py-2 text-[0.68rem] text-muted border-t border-[var(--line)] flex items-center gap-2">
            <span className="kbd">Enter</span> खोलें · <span className="kbd">↑↓</span> चुनें
          </div>
        </div>
      )}
    </div>
  );
}
