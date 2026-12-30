"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Ico from "@/components/Ico";
import Md from "@/components/Md";
import { PageHead, Empty } from "@/components/Blocks";
import { QUESTIONS, QUESTION_CATS } from "@/data/questions";
import { tokens } from "@/lib/search";

function PrashnInner() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("सभी");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const initial = params.get("q");
    if (initial) setQ(initial);
  }, [params]);

  const filtered = useMemo(() => {
    let list = QUESTIONS;
    if (cat !== "सभी") list = list.filter((x) => x.cat === cat);
    const ts = tokens(q);
    if (ts.length) {
      list = list.filter((x) => {
        const hay = `${x.q} ${x.short} ${x.body} ${x.tags.join(" ")} ${x.secs.join(" ")}`.toLowerCase();
        return ts.every((t) => hay.includes(t));
      });
    }
    return list;
  }, [q, cat]);

  return (
    <div className="wrap py-8">
      <div className="card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center sticky top-[4.2rem] z-20">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Ico n="search" s={17} />
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="प्रश्न खोजें — FIR, ज़मानत, धारा 302…"
            className="input !pl-10"
            aria-label="प्रश्न खोजें"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {["सभी", ...QUESTION_CATS].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : ""}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        {filtered.length} / {QUESTIONS.length} प्रश्न {q && <>— "{q}" के लिए</>}
      </p>

      {!filtered.length && (
        <div className="mt-4">
          <Empty text="कोई प्रश्न नहीं मिला — 'FIR', 'ज़मानत', 'धारा' जैसे शब्द आज़माएँ।" />
        </div>
      )}

      <div className="mt-4 space-y-3">
        {filtered.map((x, i) => {
          const open = openId === x.id;
          return (
            <article key={x.id} className="card overflow-hidden" id={x.id}>
              <button
                onClick={() => setOpenId(open ? null : x.id)}
                className="w-full text-start p-4 md:p-5 flex items-start gap-3.5 hover:bg-[var(--surface-2)] transition-colors"
                aria-expanded={open}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] text-[0.78rem] font-extrabold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-bold text-[0.98rem] leading-snug">{x.q}</span>
                  <span className="block text-[0.8rem] text-muted mt-1">{x.short}</span>
                  <span className="flex flex-wrap gap-1.5 mt-2.5">
                    <span className="law law-old">{x.cat}</span>
                    {x.secs.slice(0, 3).map((s) => (
                      <span key={s} className={`law ${s.startsWith("BNS") ? "law-BNS" : s.startsWith("BNSS") ? "law-BNSS" : s.startsWith("BSA") ? "law-BSA" : "law-old"}`}>
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
                <Ico n="chevronDown" s={18} className={`text-muted shrink-0 mt-1 transition-transform ${open ? "rotate-180" : ""}`} />
              </button>

              {open && (
                <div className="px-4 md:px-5 pb-5 pt-1 fade-up">
                  <hr className="divider mb-3" />
                  <Md text={x.body} />
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {x.secs.map((s) => (
                      <Link key={s} href={`/dhara?q=${encodeURIComponent(s)}`} className="chip !text-[0.75rem]">
                        <Ico n="scale" s={13} /> {s}
                      </Link>
                    ))}
                    <Link href={`/sahayak?q=${encodeURIComponent(x.q)}`} className="chip !text-[0.75rem]">
                      <Ico n="chat" s={13} /> सहायक से और पूछें
                    </Link>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function PrashnClient() {
  return (
    <>
      <PageHead
        icon="quiz"
        title="30 विस्तृत प्रश्नोत्तर"
        sub="अनुसंधान के हर पड़ाव पर एक सीधा सवाल और उसका व्यावहारिक उत्तर — पुलिस प्रशिक्षु, परीक्षार्थी और जानकारी चाहने वाले हर नागरिक के लिए।"
      />
      <Suspense fallback={<div className="wrap py-10 text-muted">लोड हो रहा है…</div>}>
        <PrashnInner />
      </Suspense>
    </>
  );
}
