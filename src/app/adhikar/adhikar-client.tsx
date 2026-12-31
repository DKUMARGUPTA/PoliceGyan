"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Ico from "@/components/Ico";
import { PageHead, Alert } from "@/components/Blocks";
import { RIGHT_GROUPS, CASES, CONSTITUTION_BITS } from "@/data/rights";
import { ARTICLE_TEXTS } from "@/data/articles";

function AdhikarInner() {
  const [tab, setTab] = useState<"rights" | "cases" | "constitution">("rights");
  const [openQ, setOpenQ] = useState<string | null>(null);
  const params = useSearchParams();

  // ग्रंथ पृष्ठ से आने वाले ?q=अनुच्छेद N — संविधान-टैब खोलकर उसी अनुच्छेद पर पहुँचाएँ
  useEffect(() => {
    const q = params.get("q");
    if (!q) return;
    const m = q.match(/(?:अनुच्छेद|Article)\s*[:\-]?\s*(\d{1,2}A?)/i);
    if (!m) return;
    const no = m[1].toUpperCase();
    const hit = CONSTITUTION_BITS.find((b) => b.t.replace("अनुच्छेद ", "").split("(")[0].startsWith(no));
    if (hit) {
      const fullNo = hit.t.replace("अनुच्छेद ", "");
      setOpenQ(fullNo);
      setTab("constitution");
      setTimeout(() => {
        document.getElementById(`anc-${fullNo}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 250);
    }
  }, [params]);

  return (
    <>
      <PageHead
        icon="userCheck"
        title="नागरिक अधिकार व न्याय-रक्षा"
        sub="गिरफ़्तारी के समय से लेकर अदालत तक — क़ानून आपको क्या अधिकार देता है, सरल भाषा में।"
      >
        <div className="flex gap-1.5 flex-wrap">
          {[
            { id: "rights", label: "अधिकार", icon: "shieldCheck" },
            { id: "cases", label: "महत्वपूर्ण न्यायदंश", icon: "gavel" },
            { id: "constitution", label: "संविधान के अनुच्छेद", icon: "scale" },
          ].map((t) => (
            <button
              key={t.id}
              id={t.id === "cases" ? "mukadama" : undefined}
              onClick={() => setTab(t.id as typeof tab)}
              className={`chip ${tab === t.id ? "chip-on" : ""}`}
            >
              <Ico n={t.icon} s={14} /> {t.label}
            </button>
          ))}
        </div>
      </PageHead>

      <div className="wrap py-8">
        {tab === "rights" && (
          <div className="space-y-8">
            <Alert tone="info" title="याद रखें">
              ये अधिकार आपको क़ानून (अनुच्छेद 20, 21, 22 + BNSS) से मिले हैं — माँगने पर नहीं, स्वतः मिलते हैं। अनजाने में भी अपना यह ज्ञान किसी पर चढ़ाने की बजाय सहयोग व सहमति से अनुपालन करें।
            </Alert>
            {RIGHT_GROUPS.map((g) => (
              <section key={g.id}>
                <h2 className="text-lg font-extrabold flex items-center gap-2.5 mb-1">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Ico n={g.icon} s={18} />
                  </span>
                  {g.title}
                </h2>
                <p className="text-sm text-muted mb-4 ml-12">{g.intro}</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {g.items.map((r, i) => (
                    <article key={r.t} className="card card-lift p-4">
                      <div className="flex items-start gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white text-xs font-bold">
                          {i + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-bold text-[0.93rem] leading-snug">{r.t}</h3>
                          <p className="text-[0.83rem] leading-relaxed text-muted mt-1">{r.d}</p>
                          {r.ref && (
                            <p className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-bold text-[var(--accent)]">
                              <Ico n="scale" s={12} /> {r.ref}
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {tab === "cases" && (
          <div className="grid gap-3 md:grid-cols-2">
            {CASES.map((c) => (
              <article key={c.name} className="card card-lift p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="law law-old">{c.tag}</span>
                  <span className="text-[0.7rem] text-muted flex items-center gap-1">
                    <Ico n="calendar" s={12} /> {c.year}
                  </span>
                </div>
                <h2 className="font-extrabold text-[0.95rem] leading-snug">{c.name}</h2>
                <p className="text-[0.7rem] text-muted mt-0.5">{c.court}</p>
                <p className="text-[0.84rem] leading-relaxed mt-2.5 text-[var(--ink-soft)]">{c.held}</p>
              </article>
            ))}
          </div>
        )}

        {tab === "constitution" && (
          <div className="space-y-6">
            <Alert tone="ok" title="संविधान सबसे बड़ा क़ानून है">
              किसी भी विधि/प्रक्रिया की वैधता अंततः संविधान की कसौटी पर जाँची जाती है।
            </Alert>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CONSTITUTION_BITS.map((b) => {
                const no = b.t.replace("अनुच्छेद ", "").split("(")[0].replace(/[^0-9A-Za-z]/g, "");
                const full = ARTICLE_TEXTS.find((a) => a.no.toLowerCase() === no.toLowerCase());
                return (
                  <article key={b.t} id={`anc-${b.t.replace("अनुच्छेद ", "")}`} className={`card card-lift p-4 ${openQ === b.t.replace("अनुच्छेद ", "") ? "ring-1 ring-[var(--accent)]" : ""}`}>
                    <h2 className="font-extrabold text-[var(--accent)]">{b.t}</h2>
                    <p className="text-[0.84rem] leading-relaxed text-[var(--ink-soft)] mt-1.5">{b.d}</p>
                    {full && (
                      <details className="mt-3 group" open={openQ === b.t.replace("अनुच्छेद ", "") ? true : undefined}>
                        <summary className="cursor-pointer text-[0.76rem] font-bold text-[var(--accent)] select-none">
                          मूल पाठ (आधिकारिक) ▾
                        </summary>
                        <p className="mt-2 text-[0.78rem] italic leading-relaxed text-muted border-s-2 border-[var(--line)] ps-3">
                          {full.text}
                        </p>
                      </details>
                    )}
                  </article>
                );
              })}
            </div>
            <div className="card p-5">
              <h2 className="font-bold text-sm flex items-center gap-2 mb-3">
                <Ico n="scale" s={17} className="text-[var(--accent)]" /> मौलिक अधिकारों की सीमा
              </h2>
              <p className="text-[0.85rem] leading-relaxed text-muted">
                मौलिक अधिकार व्यक्ति को राज्य के विरुद्ध सुरक्षा देते हैं (अनुच्छेद 12)। सशस्त्र सेनाओं/पुलिस के सदस्यों पर अनुशासन-संबंधी सीमित बंधन (अनुच्छेद 33) लागू होते हैं — पर दोष-सिद्धि तक निर्दोषता की उद्घोषणा (अनुच्छेद 21 का अंग) सबको मिलती है।
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 card p-6 bg-gradient-to-br from-[var(--accent-soft)] to-transparent flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-lg">अपने अधिकारों की परीक्षा लें</h2>
            <p className="text-sm text-muted mt-1">क्विज़ खेलकर देखें — आपको कितना याद रहा?</p>
          </div>
          <div className="flex gap-2">
            <Link href="/quiz" className="btn btn-primary">
              <Ico n="bulb" s={16} /> क्विज़ खेलें
            </Link>
            <Link href="/sahayak" className="btn">
              <Ico n="chat" s={16} /> चैट से पूछें
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default function AdhikarClient() {
  return (
    <Suspense fallback={<div className="wrap py-10 text-sm text-muted">लोड हो रहा है…</div>}>
      <AdhikarInner />
    </Suspense>
  );
}
