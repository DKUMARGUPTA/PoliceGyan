"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MAPPING_TABLE, findByOld, findByNew, LAW_LABEL, LAW_BADGE_COLOR, type LawCode } from "@/data/sections";

const EXAMPLES = ["IPC 302", "IPC 304A", "IPC 420", "CrPC 154", "CrPC 436", "IEA 65B", "BNS 103(1)", "BNSS 173"];

function norm(s: string): string {
  return s.toUpperCase().replace(/[^A-Z0-9()]/g, "");
}

function ConverterInner() {
  const params = useSearchParams();
  const initial = params.get("q") || "";
  const [q, setQ] = useState(initial);
  const [tableFilter, setTableFilter] = useState("");

  // मुख्य कनवर्टर: दोनों दिशाओं में खोज
  const results = useMemo(() => {
    const s = q.trim();
    if (!s) return { old: [], new: [] };
    const codeMatch = s.match(/\b(ipc|crpc|iea|bns|bnss|bsa)\b[\s.\-]*(\d{1,4}[a-zA-Z]{0,2}(\s*\(\s*\d{1,2}[a-zA-Z]?\s*\))?)/i);
    if (codeMatch) {
      const code = codeMatch[1].toUpperCase();
      const num = codeMatch[2].replace(/\s+/g, "");
      if (code === "IPC" || code === "CRPC" || code === "IEA") {
        return { old: findByOld(`${code} ${num}`), new: [] };
      }
      return { old: [], new: findByNew(code, num) };
    }
    // सिर्फ नंबर दिया है — दोनों दिशाएँ
    const oldHits = findByOld(s);
    const newHits = MAPPING_TABLE.filter((m) => norm(m.number) === norm(s));
    return { old: oldHits, new: newHits };
  }, [q]);

  const rows = useMemo(() => {
    const f = tableFilter.trim().toLowerCase();
    if (!f) return MAPPING_TABLE;
    return MAPPING_TABLE.filter((m) =>
      `${m.old} ${m.law} ${m.number} ${m.title}`.toLowerCase().includes(f)
    );
  }, [tableFilter]);

  const ResultCard = ({ m, dir }: { m: (typeof MAPPING_TABLE)[number]; dir: "old" | "new" }) => (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`badge-law ${LAW_BADGE_COLOR[m.law as LawCode]}`}>{m.law}</span>
        <span className="text-[15px] font-extrabold text-brand">धारा {m.number}</span>
        <span className="text-brand-muted">←</span>
        <span className="rounded-md bg-brand-card px-2 py-0.5 text-[12px] font-bold text-brand-muted">{m.old}</span>
      </div>
      <h3 className="mt-2 text-[14.5px] font-bold text-brand-ink">{m.title}</h3>
      {m.hasCard ? (
        <Link href={`/sections?q=${encodeURIComponent(m.law + " " + m.number)}`} className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-brand-accent hover:underline">
          विस्तृत कार्ड देखें →
        </Link>
      ) : (
        <p className="mt-2 text-[11.5px] text-brand-muted">त्वरित मैपिंग — विस्तृत कार्ड ज्ञानकोश में नहीं है</p>
      )}
    </div>
  );

  return (
    <div className="container-page py-10">
      <h1 className="section-title">पुराना ↔ नया कानून कनवर्टर</h1>
      <div className="divider mt-3" />
      <p className="mt-3 max-w-3xl text-sm text-brand-muted">
        IPC / CrPC / IEA की धारा लिखें — सत्यापित तालिका से तुरंत नया समकक्ष (BNS / BNSS / BSA) देखें।
        नया नंबर लिखकर पुराना भी पता कर सकते हैं। ⚠️ 1 जुलाई 2024 से पूर्व के अपराध पुराने कानून से ही चलते हैं।
      </p>

      <div className="mt-6 max-w-xl">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="जैसे: IPC 302, IPC 304A, CrPC 154, IEA 65B, BNS 103(1)…"
          className="input"
          aria-label="धारा कनवर्ट खोज"
        />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {EXAMPLES.map((e) => (
            <button key={e} onClick={() => setQ(e)} className="chip">{e}</button>
          ))}
        </div>
      </div>

      {/* परिणाम */}
      {q.trim() && (
        <div className="mt-6 space-y-4">
          {results.old.length === 0 && results.new.length === 0 && (
            <div className="card p-6 text-sm text-brand-muted">
              “{q}” के लिए कोई मैपिंग नहीं मिली। ऊपर उदाहरण-चिप्स से प्रारूप देखें।
            </div>
          )}
          {results.old.length > 0 && (
            <div>
              <h2 className="text-[13px] font-extrabold tracking-wide text-brand-muted uppercase">
                पुराना → नया ({results.old.length})
              </h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {results.old.map((m, i) => <ResultCard key={"o" + i} m={m} dir="old" />)}
              </div>
            </div>
          )}
          {results.new.length > 0 && (
            <div>
              <h2 className="text-[13px] font-extrabold tracking-wide text-brand-muted uppercase">
                नया → पुराना ({results.new.length})
              </h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {results.new.map((m, i) => <ResultCard key={"n" + i} m={m} dir="new" />)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* पूरी तालिका */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-brand">पूरी सत्यापित मैपिंग तालिका</h2>
          <input
            value={tableFilter}
            onChange={(e) => setTableFilter(e.target.value)}
            placeholder="तालिका में खोजें…"
            className="input sm:max-w-xs"
          />
        </div>
        <p className="mt-1 text-[11.5px] text-brand-muted">
          {rows.length} मैपिंग • स्रोत: India Code + खुले तुलना-सारणी (PRS/eCourts/crpc2bnss) — महत्वपूर्ण कार्रवाई से पहले आधिकारिक ग्रंथ से सत्यापित करें
        </p>
        <div className="card mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <th className="bg-brand px-3 py-2.5 text-left font-bold text-white">पुराना (IPC/CrPC/IEA)</th>
                <th className="bg-brand px-3 py-2.5 text-left font-bold text-white">नया</th>
                <th className="bg-brand px-3 py-2.5 text-left font-bold text-white">विषय</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m, i) => (
                <tr key={m.old + m.number} className={i % 2 === 0 ? "bg-brand-stripe" : "bg-white"}>
                  <td className="border-t border-brand-line px-3 py-2 font-bold text-brand-mid whitespace-nowrap">{m.old}</td>
                  <td className="border-t border-brand-line px-3 py-2 whitespace-nowrap">
                    <span className={`badge-law ${LAW_BADGE_COLOR[m.law]} mr-1.5`}>{m.law}</span>
                    <span className="font-bold">{m.number}</span>
                  </td>
                  <td className="border-t border-brand-line px-3 py-2 text-brand-ink">
                    {m.title}
                    {m.hasCard && (
                      <Link href={`/sections?q=${encodeURIComponent(m.law + " " + m.number)}`} className="ml-1.5 text-[11px] font-bold text-brand-accent hover:underline">
                        [कार्ड]
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function ConverterPage() {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-brand-muted">लोड हो रहा है…</div>}>
      <ConverterInner />
    </Suspense>
  );
}
