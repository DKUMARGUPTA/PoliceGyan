"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SECTIONS, LAW_LABEL, LAW_BADGE_COLOR, type LawCode } from "@/data/sections";
import { DIFFERENCES } from "@/data/glossary";
import { searchFilter } from "@/lib/search";

const LAWS: { key: LawCode | "all"; label: string }[] = [
  { key: "all", label: "सभी" },
  { key: "BNSS", label: "BNSS (प्रक्रिया)" },
  { key: "BNS", label: "BNS (अपराध)" },
  { key: "BSA", label: "BSA (साक्ष्य)" },
  { key: "MV", label: "MV Act" },
  { key: "IT", label: "IT Act" },
];

function SectionsInner() {
  const params = useSearchParams();
  const initial = params.get("q") || "";
  const [law, setLaw] = useState<LawCode | "all">("all");
  const [query, setQuery] = useState(initial);
  const [copied, setCopied] = useState("");
  const [showDiff, setShowDiff] = useState(false);

  const list = useMemo(() => {
    let l = SECTIONS.filter((s) => law === "all" || s.law === law);
    if (query.trim()) {
      l = searchFilter(l, query.trim(), (s) => [
        `${s.law} ${s.number} ${s.title} ${s.desc} ${s.old || ""} ${s.tags.join(" ")}`,
      ]);
    }
    return l;
  }, [law, query]);

  function copy(s: { law: string; number: string; title: string; desc: string }) {
    navigator.clipboard?.writeText(
      `${s.law} धारा ${s.number} — ${s.title}\n${s.desc}`
    );
    setCopied(`${s.law}-${s.number}`);
    setTimeout(() => setCopied(""), 1500);
  }

  return (
    <div className="container-page py-10">
      <h1 className="section-title">कानूनी धाराओं का ज्ञानकोश</h1>
      <div className="divider mt-3" />
      <p className="mt-3 max-w-3xl text-sm text-brand-muted">
        प्रमुख धाराएँ पुराने कानून (IPC/CrPC/IEA) से मैपिंग सहित। ⚠️ यह सामान्य संदर्भ है — सटीक भाषा, अपवाद
        एवं संशोधन हेतु India Code का आधिकारिक ग्रंथ देखें।
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex gap-1.5 flex-wrap">
          {LAWS.map((l) => (
            <button
              key={l.key}
              onClick={() => setLaw(l.key)}
              className={`rounded-lg px-3 py-2 text-[13px] font-bold transition ${
                law === l.key
                  ? "bg-brand text-white"
                  : "border border-brand-line bg-white text-brand-mid hover:border-brand-accent"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="खोजें — धारा नंबर, विषय, पुरानी धारा (जैसे IPC 302)…"
          className="input sm:ml-auto sm:max-w-sm"
        />
      </div>

      <div className="mt-4 text-[12px] font-semibold text-brand-muted">{list.length} धाराएँ दिखाई जा रही हैं</div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {list.map((s) => (
          <div key={`${s.law}-${s.number}`} className="card p-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`badge-law ${LAW_BADGE_COLOR[s.law]}`}>{s.law}</span>
              <span className="text-[15px] font-extrabold text-brand">धारा {s.number}</span>
              {s.old && (
                <span className="rounded-md bg-brand-card px-2 py-0.5 text-[11px] font-bold text-brand-muted">
                  पुराना: {s.old}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-[14.5px] font-bold text-brand-ink">{s.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-brand-muted">{s.desc}</p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-brand-icon">{LAW_LABEL[s.law]}</span>
              <button onClick={() => copy(s)} className="chip">
                {copied === `${s.law}-${s.number}` ? "कॉपी हुआ ✓" : "कॉपी"}
              </button>
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className="card p-8 text-center text-sm text-brand-muted md:col-span-2">
            कोई धारा नहीं मिली — धारा नंबर या विषय से खोजें।
          </div>
        )}
      </div>

      {/* महत्वपूर्ण अंतर */}
      <div className="mt-10">
        <button onClick={() => setShowDiff(!showDiff)} className="btn-dark">
          {showDiff ? "छिपाएँ" : "दिखाएँ"} — महत्वपूर्ण अंतर (Exam Revision)
        </button>
        {showDiff && (
          <div className="card mt-4 overflow-hidden">
            <table className="w-full border-collapse text-[13.5px]">
              <thead>
                <tr>
                  <th className="w-1/3 bg-brand px-4 py-2.5 text-left font-bold text-white">विषय</th>
                  <th className="bg-brand px-4 py-2.5 text-left font-bold text-white">अंतर</th>
                </tr>
              </thead>
              <tbody>
                {DIFFERENCES.map((d, i) => (
                  <tr key={d.topic} className={i % 2 === 0 ? "bg-brand-stripe" : "bg-white"}>
                    <td className="border-t border-brand-line px-4 py-2.5 font-bold text-brand">{d.topic}</td>
                    <td className="border-t border-brand-line px-4 py-2.5 text-brand-ink">{d.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SectionsPage() {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-brand-muted">लोड हो रहा है…</div>}>
      <SectionsInner />
    </Suspense>
  );
}
