"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Ico from "@/components/Ico";
import { PageHead } from "@/components/Blocks";
import { AMENDMENTS, SAMVIDHAN_STATS, LAW_FACTS } from "@/data/samvidhan";
import AMEND_GIT from "@/data/amendments-git.json";
import { tokens } from "@/lib/search";

const DECADES = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

const HI = new Intl.NumberFormat("hi-IN");

function SamvidhanInner() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [dec, setDec] = useState<string>("सभी");
  const [openN, setOpenN] = useState<number | null>(null);
  const GIT: Record<number, { date: string; minister: string; desc: string; parts: string[] }> = Object.fromEntries(
    (AMEND_GIT.amendments as { n: number; date: string; minister: string; desc: string; parts: string[] }[]).map((x) => [x.n, x])
  );

  useEffect(() => {
    const initial = params.get("q");
    if (initial) setQ(initial);
  }, [params]);

  const filtered = useMemo(() => {
    let list = AMENDMENTS;
    if (dec !== "सभी") list = list.filter((a) => a.year.slice(0, 3) === dec.slice(0, 3));
    const ts = tokens(q);
    if (ts.length) {
      list = list.filter((a) => {
        const hay = `${a.n} ${a.year} ${a.name} ${a.line}`.toLowerCase();
        return ts.every((t) => hay.includes(t));
      });
    }
    return list;
  }, [q, dec]);

  const byDecade = useMemo(() => {
    const groups: { dec: string; items: typeof AMENDMENTS }[] = [];
    for (const d of DECADES) {
      const items = filtered.filter((a) => a.year.slice(0, 3) === d.slice(0, 3));
      if (items.length) groups.push({ dec: d, items });
    }
    return groups;
  }, [filtered]);

  const major = useMemo(() => [1, 24, 42, 44, 52, 61, 73, 74, 86, 101, 103, 106], []);

  return (
    <div>
      <PageHead
        icon="landmark"
        title="संविधान — 106 संशोधनों की सरल कथा"
        sub="1951 के पहले संशोधन से 2023 के नारी शक्ति वंदन तक — हर संविधान संशोधन एक पंक्ति में। पुलिस व प्रतियोगी परीक्षाओं हेतु निर्णायक तथ्य।"
      />

      {/* आँकड़े */}
      <div className="wrap pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {SAMVIDHAN_STATS.map((s) => (
            <div key={s.k} className="card p-4 text-center md:text-start">
              <p className="serif text-3xl font-semibold text-[var(--accent)]">{s.v}</p>
              <p className="text-[0.72rem] text-muted mt-1 leading-snug">{s.k}</p>
            </div>
          ))}
        </div>
      </div>

      {/* खोज + दशक-फ़िल्टर */}
      <div className="wrap pt-6 sticky top-[4.2rem] z-20">
        <div className="card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center backdrop-blur">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <Ico n="search" s={17} />
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="संशोधन खोजें — 42, ज़मीन, पंचायत, महिला…"
              className="input !pl-10"
              aria-label="संशोधन खोजें"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {["सभी", ...DECADES].map((c) => (
              <button key={c} onClick={() => setDec(c)} className={`chip ${dec === c ? "chip-on" : ""}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* टाइमलाइन */}
      <div className="wrap py-8">
        <p className="text-xs text-muted mb-6">
          {filtered.length} संशोधन {q && <>— "{q}" के लिए</>}
          <span className="mx-1.5">·</span>
          <span className="text-[var(--accent)]">नीला बिंदु</span> = परीक्षा-दृष्टि से सर्वाधिक महत्वपूर्ण
          <span className="mx-1.5">·</span>
          <span className="text-[var(--accent)]">कार्ड टैप करें</span> = मंत्री, तिथि व बदले गए भाग
        </p>

        {byDecade.length === 0 && (
          <p className="text-sm text-muted py-8 text-center">कोई संशोधन नहीं मिला — शब्द बदल कर देखें।</p>
        )}

        <div className="space-y-10">
          {byDecade.map(({ dec, items }) => (
            <section key={dec}>
              <div className="flex items-center gap-3 mb-4">
                <span className="serif text-xl font-semibold text-[var(--accent)]">{dec}</span>
                <span className="text-[0.7rem] text-muted">{items.length} संशोधन</span>
                <span className="flex-1 h-px bg-[var(--line)]" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((a) => {
                  const isMajor = major.includes(a.n);
                  const g = GIT[a.n];
                  const open = openN === a.n;
                  return (
                    <article
                      key={a.n}
                      onClick={() => setOpenN(open ? null : a.n)}
                      className={`card card-lift p-4 cursor-pointer ${open ? "border-[var(--accent)]" : ""}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-bold text-sm ${isMajor ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--line)]"}`}>
                          {a.n}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-[0.92rem] leading-snug">{a.name}</h3>
                          <p className="text-[0.68rem] text-muted">{a.n}वाँ संशोधन · {a.year}</p>
                        </div>
                        <Ico n="arrowRight" s={14} className={`text-muted transition-transform ${open ? "rotate-90" : ""}`} />
                      </div>
                      <p className="text-[0.82rem] text-muted mt-2.5 leading-relaxed">{a.line}</p>
                      {open && (
                        <div className="mt-3 pt-3 border-t border-[var(--line)] space-y-2.5 fade-up">
                          {g?.minister && (
                            <p className="text-[0.78rem] leading-relaxed">
                              <b>🏛️ बिल पारित:</b> {g.minister}
                              {g.date ? <span className="text-muted"> · {g.date}</span> : null}
                            </p>
                          )}
                          {g?.desc && (
                            <p className="text-[0.82rem] leading-[1.85] text-justify text-[var(--ink-soft)]">
                              {g.desc}
                              <span className="block mt-1 text-[0.65rem] text-muted">— स्रोत: TheConstitutionOfIndia git-संग्रह (प्रत्येक संशोधन के बाद का आधिकारिक पाठ)</span>
                            </p>
                          )}
                          {g?.parts?.length > 0 && (
                            <div>
                              <p className="text-[0.7rem] font-bold text-muted mb-1.5">बदले गए अनुभाग</p>
                              <div className="flex flex-wrap gap-1.5">
                                {g.parts.map((p) => (
                                  <span key={p} className="chip !text-[0.65rem]">{p}</span>
                                ))}
                              </div>
                            </div>
                          )}
                          <p className="text-[0.65rem] text-muted">
                            {a.n <= 99
                              ? "मूल पाठ बदलाव: संग्रह के टैग-डिफ़ से — केवल परिवर्तित फ़ाइलें (भाग/अनुसूची)।"
                              : "इस संशोधन का विस्तृत विवरण गिट-संग्रह में उपलब्ध नहीं है (संग्रह 99वें संशोधन तक का है)।"}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* रोचक तथ्य */}
      <div className="wrap pb-10">
        <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--warn-soft)] text-[var(--warn)]">
            <Ico n="bulb" s={19} />
          </span>
          क्या आप जानते हैं?
        </h2>
        <p className="text-sm text-muted mt-1.5 mb-5">
          संविधान व क़ानूनों का कोड-स्तर पर विश्लेषण करने वाली Leanvidhan परियोजना से प्राप्त चौंकाने वाले तथ्य
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAW_FACTS.map((f) => (
            <article key={f.t} className="card p-5">
              <h3 className="font-bold text-[0.95rem] leading-snug">{f.t}</h3>
              <p className="text-[0.84rem] text-muted mt-2 leading-relaxed">{f.d}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[0.72rem] text-muted leading-relaxed border-t border-[var(--line)] pt-4">
          आभार —{" "}
          <a href="https://leanvidhan.kuber.studio" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--accent)]">
            Leanvidhan
          </a>{" "}
          (लीनविधान): भारत का संविधान और सभी 106 संशोधनों को Lean 4 कोड के रूप में औपचारिक रूप से प्रमाणित करने वाली मूल्यवान परियोजना — उसके खुले डेटा (Apache 2.0) से संशोधन-सार एवं तथ्यों को हिंदी में अनुकूलित किया गया है। संशोधन-वर्ष India Code के आधिकारिक अधिनियम-वर्ष हैं।
        </p>
      </div>
    </div>
  );
}

export default function SamvidhanClient() {
  return (
    <Suspense>
      <SamvidhanInner />
    </Suspense>
  );
}
