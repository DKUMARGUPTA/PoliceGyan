"use client";

import { useMemo, useState } from "react";
import { GLOSSARY } from "@/data/glossary";
import { searchFilter } from "@/lib/search";

export default function GlossaryPage() {
  const [q, setQ] = useState("");
  const list = useMemo(
    () => (q.trim() ? searchFilter(GLOSSARY, q.trim(), (g) => [g.term, g.en, g.def]) : GLOSSARY),
    [q]
  );

  return (
    <div className="container-page py-10">
      <h1 className="section-title">पुलिस शब्दावली</h1>
      <div className="divider mt-3" />
      <p className="mt-3 text-sm text-brand-muted">
        कार्यप्रणाली के महत्वपूर्ण पारिभाषिक शब्द — सरल हिंदी व्याख्या सहित।
      </p>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="शब्द खोजें — जैसे FIR, मालखाना, Modus Operandi…"
        className="input mt-6 max-w-md"
      />

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {list.map((g) => (
          <div key={g.term} className="card p-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-[15px] font-extrabold text-brand">{g.term}</h3>
              <span className="text-[12px] font-semibold text-brand-icon">{g.en}</span>
            </div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-ink">{g.def}</p>
          </div>
        ))}
        {list.length === 0 && (
          <div className="card p-8 text-center text-sm text-brand-muted md:col-span-2">
            कोई शब्द नहीं मिला।
          </div>
        )}
      </div>
    </div>
  );
}
