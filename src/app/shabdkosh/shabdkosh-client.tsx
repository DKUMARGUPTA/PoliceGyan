"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Ico from "@/components/Ico";
import { PageHead, Empty } from "@/components/Blocks";
import { GLOSSARY, GLOSSARY_CATS } from "@/data/glossary";
import { tokens } from "@/lib/search";

function ShabdkoshInner() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("सभी");

  useEffect(() => {
    const initial = params.get("q");
    if (initial) setQ(initial);
  }, [params]);

  const filtered = useMemo(() => {
    let list = GLOSSARY;
    if (cat !== "सभी") list = list.filter((g) => g.cat === cat);
    const ts = tokens(q);
    if (ts.length) {
      list = list.filter((g) => {
        const hay = `${g.t} ${g.en ?? ""} ${g.d}`.toLowerCase();
        return ts.every((t) => hay.includes(t));
      });
    }
    return list;
  }, [q, cat]);

  return (
    <div className="wrap py-8">
      {/* खोज + फ़िल्टर */}
      <div className="card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center sticky top-[4.2rem] z-20 backdrop-blur !bg-[var(--surface)]">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Ico n="search" s={17} />
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="शब्द खोजें — पंचनामा, ज़मानत, TIP…"
            className="input !pl-10"
            aria-label="शब्द खोजें"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {["सभी", ...GLOSSARY_CATS].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : ""}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        {filtered.length} शब्द {q && <>— "{q}" के लिए</>}
      </p>

      {!filtered.length && (
        <div className="mt-4">
          <Empty text="कोई शब्द नहीं मिला — वर्तनी बदलकर देखें या श्रेणी 'सभी' करें।" />
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((g) => (
          <article key={g.t} className="card card-lift p-4 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-[0.98rem] leading-snug">{g.t}</h2>
                {g.en && <p className="text-[0.72rem] text-muted mt-0.5">{g.en}</p>}
              </div>
              <span className="law law-old shrink-0">{g.cat}</span>
            </div>
            <p className="text-[0.84rem] leading-relaxed text-[var(--ink-soft)]">{g.d}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 card p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-muted">कोई शब्द जोड़ना चाहते हैं या अर्थ में गहराई चाहिए?</p>
        <div className="flex gap-2">
          <Link href="/sahayak" className="btn">
            <Ico n="chat" s={15} /> सहायक से पूछें
          </Link>
          <Link href="/quiz" className="btn btn-primary">
            <Ico n="bulb" s={15} /> शब्दों से क्विज़ खेलें
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ShabdkoshClient() {
  return (
    <>
      <PageHead
        icon="book"
        title="पुलिस-कानून शब्दकोश"
        sub={`${GLOSSARY.length}+ आवश्यक शब्द — FIR से लेकर इनक्वेस्ट तक, हिंदी-अंग्रेज़ी सहित सरल अर्थ।`}
      />
      <Suspense fallback={<div className="wrap py-10 text-muted">लोड हो रहा है…</div>}>
        <ShabdkoshInner />
      </Suspense>
    </>
  );
}
