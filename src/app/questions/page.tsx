"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Blocks from "@/components/Blocks";
import { searchFilter } from "@/lib/search";
import { QUESTIONS } from "@/data/questions";
import type { Question } from "@/lib/chat-engine";

const QS = QUESTIONS as unknown as Question[];

const TABS = [
  { key: "all", label: "सभी 30 प्रश्न" },
  { key: "short", label: "लघु उत्तरीय (15)" },
  { key: "long", label: "दीर्घ उत्तरीय (15)" },
];

function QuestionsInner() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const focus = params.get("focus") || "";
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState(q);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => setQuery(q), [q]);

  // focus=id हो तो उस प्रश्न को खोलकर स्क्रॉल करें
  useEffect(() => {
    if (focus) {
      setOpen((o) => ({ ...o, [focus]: true }));
      setTimeout(() => focusRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }, [focus]);

  const list = useMemo(() => {
    let l = QS.filter((x) => tab === "all" || x.part === tab);
    if (query.trim()) l = searchFilter(l, query.trim(), (x) => [x.title, x.en, JSON.stringify(x.blocks)]);
    return l;
  }, [tab, query]);

  const partLabel = (p: string) => (p === "short" ? "लघु उत्तरीय" : "दीर्घ उत्तरीय");

  return (
    <div className="container-page py-10">
      <h1 className="section-title">विस्तृत प्रश्नोत्तरी</h1>
      <div className="divider mt-3" />
      <p className="mt-3 text-sm text-brand-muted">
        अनुसंधान परीक्षा की सम्पूर्ण अध्ययन सामग्री — प्रत्येक उत्तर में परिभाषा, कानूनी प्रावधान, प्रक्रिया, उदाहरण एवं निष्कर्ष।
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex gap-1.5 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-lg px-3.5 py-2 text-[13px] font-bold transition ${
                tab === t.key ? "bg-brand text-white" : "border border-brand-line bg-white text-brand-mid hover:border-brand-accent"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="प्रश्नों में खोजें…"
          className="input sm:ml-auto sm:max-w-xs"
        />
      </div>

      <div className="mt-6 space-y-4">
        {list.map((x) => {
          const isOpen = open[x.id] ?? false;
          return (
            <div key={x.id} ref={x.id === focus ? focusRef : undefined} className="card scroll-mt-20 overflow-hidden">
              <button
                onClick={() => setOpen((o) => ({ ...o, [x.id]: !isOpen }))}
                className="flex w-full items-start gap-3 px-5 py-4 text-left"
              >
                <span className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-extrabold tracking-wide ${
                  x.part === "short" ? "bg-brand-mid text-white" : "bg-brand text-white"
                }`}>
                  {x.badge}
                </span>
                <span className="flex-1">
                  <span className="block text-[16px] font-bold text-brand">{x.title}</span>
                  {x.en && <span className="mt-0.5 block text-[12.5px] font-semibold text-brand-muted">{x.en}</span>}
                </span>
                <svg
                  className={`mt-1.5 shrink-0 text-brand-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {isOpen && (
                <div className="border-t border-brand-line bg-white px-5 py-5">
                  <Blocks blocks={x.blocks} />
                </div>
              )}
              {!isOpen && (
                <div className="border-t border-brand-line bg-brand-stripe px-5 py-2 text-[12px] font-semibold text-brand-muted">
                  {partLabel(x.part)} • {x.blocks.length} खंड — विस्तार हेतु क्लिक करें
                </div>
              )}
            </div>
          );
        })}
        {list.length === 0 && (
          <div className="card p-8 text-center text-sm text-brand-muted">
            कोई प्रश्न नहीं मिला — दूसरे शब्दों से खोजें (जैसे “FIR”, “जब्ती”, “बैलिस्टिक”)।
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuestionsPage() {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-brand-muted">लोड हो रहा है…</div>}>
      <QuestionsInner />
    </Suspense>
  );
}
