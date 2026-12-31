"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Ico from "@/components/Ico";
import { PageHead, Empty } from "@/components/Blocks";
import granth from "@/data/granth.json";
import { HI_TITLES } from "@/data/granth-hi";
import BookmarkBtn from "@/components/BookmarkBtn";
import { CONSTITUTION_BITS } from "@/data/rights";
import { useLang, UI_STRINGS } from "@/lib/lang";
import { tokens } from "@/lib/search";

interface Article {
  no: string;
  title: string;
  text: string;
}
interface Part {
  part: string;
  label: string;
  hi: string;
  articles: Article[];
}
interface Sched {
  n: number;
  titleEn: string;
  hi: string;
  text: string;
}

const PARTS = granth.parts as Part[];
const SCHEDS = granth.schedules as Sched[];
const PREAMBLE = granth.preamble as string;

const TABS = [
  { key: "bhag", hi: "भाग व अनुच्छेद", en: "Parts & Articles", ico: "book" },
  { key: "sched", hi: "अनुसूचियाँ", en: "Schedules", ico: "fileText" },
  { key: "pre", hi: "प्रस्तावना", en: "Preamble", ico: "star" },
];

/** रोमन ↔ संख्या — संख्या 1..22 मूल भागों को मापती है; IVA/IXA/IXB/XIVA जैसे उप-भाग केवल नाम से मिलते हैं */
const PLAIN_ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
  "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII"];

/** अधिकार-पृष्ठ पर व्याख्या वाले अनुच्छेद — CONSTITUTION_BITS से, hardcode नहीं */
const hasVyakhya = (no: string) => CONSTITUTION_BITS.some((b) => b.t.replace("अनुच्छेद ", "").startsWith(no));
function partKey(input: string): Part | undefined {
  const s = input.trim().toUpperCase();
  if (/^\d+$/.test(s)) {
    const i = parseInt(s, 10);
    if (i === 4) return PARTS.find((p) => ["IV", "IVA"].includes(p.part));
    if (i === 9) return PARTS.find((p) => ["IX", "IXA", "IXB"].includes(p.part));
    if (i === 14) return PARTS.find((p) => ["XIV", "XIVA"].includes(p.part));
    return PARTS.find((p) => p.part === PLAIN_ROMAN[i - 1]);
  }
  return PARTS.find((p) => p.part === s);
}

function GranthInner() {
  const params = useSearchParams();
  const { lang, t } = useLang();
  const U = UI_STRINGS[lang];
  const [tab, setTab] = useState<"bhag" | "sched" | "pre">("bhag");
  const [q, setQ] = useState("");
  const [openPart, setOpenPart] = useState<string | null>(null);
  const [openArt, setOpenArt] = useState<string | null>(null);
  const [openSched, setOpenSched] = useState<number | null>(null);
  const [fontScale, setFontScale] = useState(1);

  useEffect(() => {
    try {
      const v = localStorage.getItem("pg-fontscale");
      if (v) setFontScale(Number(v));
    } catch {}
  }, []);

  const setFS = (v: number) => {
    setFontScale(v);
    try { localStorage.setItem("pg-fontscale", String(v)); } catch {}
  };
  const [copiedArt, setCopiedArt] = useState<string | null>(null);

  useEffect(() => {
    const art = params.get("art");
    const part = params.get("part");
    const sched = params.get("sched");
    if (art) {
      const hit = PARTS.find((p) => p.articles.some((a) => a.no.toLowerCase() === art.toLowerCase()));
      if (hit) {
        setTab("bhag");
        setOpenPart(hit.part);
        setOpenArt(art.toUpperCase());
        setTimeout(() => {
          document.getElementById(`art-${art.toUpperCase()}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 250);
      }
    } else if (sched) {
      setTab("sched");
      setOpenSched(parseInt(sched, 10) || null);
    } else if (part) {
      const p = partKey(part);
      if (p) {
        setTab("bhag");
        setOpenPart(p.part);
      }
    }
    if (params.get("tab") === "pre") setTab("pre");
  }, [params]);

  // पूर्ण-पाठ खोज (सभी भागों में) — खोज चालू होने पर सूची-दृश्य
  const searchMode = q.trim().length > 0;
  const searchHits = useMemo(() => {
    const ts = tokens(q);
    if (!ts.length) return [];
    const out: { part: string; hi: string; art: Article }[] = [];
    outer: for (const p of PARTS) {
      for (const a of p.articles) {
        const hay = `${a.no} ${a.title} ${a.text}`.toLowerCase();
        if (ts.every((t) => hay.includes(t))) out.push({ part: p.part, hi: p.hi, art: a });
        if (out.length >= 120) break outer;
      }
    }
    return out;
  }, [q]);

  const shownPart = PARTS.find((p) => p.part === openPart);
  const shownSched = SCHEDS.find((s) => s.n === openSched);
  const flatOrder = useMemo(() => PARTS.flatMap((p) => p.articles.map((a) => ({ part: p.part, a }))), []);
  const flatIdx = useMemo(() => {
    if (!openPart || !openArt) return -1;
    return flatOrder.findIndex((x) => x.a.no === openArt);
  }, [flatOrder, openPart, openArt]);

  function copyArt(a: Article) {
    const done = () => {
      setCopiedArt(a.no);
      setTimeout(() => setCopiedArt((c) => (c === a.no ? null : c)), 1800);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(`अनुच्छेद ${a.no} — ${a.title}\n\n${a.text}`).then(done, () => {});
    else {
      // ग़ैर-HTTPS फ़ॉलबैक — छिपे textarea से
      const ta = document.createElement("textarea");
      ta.value = `अनुच्छेद ${a.no} — ${a.title}\n\n${a.text}`;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch {}
      ta.remove();
    }
  }
  function shareArt(a: Article) {
    const title = `अनुच्छेद ${a.no} — ${a.title}`;
    if (navigator.share) navigator.share({ title, url: `${location.origin}/granth?art=${a.no}` }).catch(() => {});
    else navigator.clipboard?.writeText(`${title}\n${location.origin}/granth?art=${a.no}`);
  }

  return (
    <>
      <PageHead
        icon="book"
        title="संविधान ग्रंथ — पूरा मूल पाठ"
        sub="प्रस्तावना · 26 भाग · 460 अनुच्छेद · 12 अनुसूची — आधिकारिक ई-बुक पाठ, पूर्ण-पाठ खोज सहित"
      />

      <div className="wrap py-8">
        {/* टैब + खोज */}
        <div className="card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center sticky top-[4.2rem] z-20 backdrop-blur !bg-[var(--surface)]">
          <div className="flex gap-1.5">
            {TABS.map((t) => (
              <button key={t.key} onClick={() => { setTab(t.key as any); setQ(""); }} className={`chip ${tab === t.key ? "chip-on" : ""}`}>
                {lang === "en" ? t.en : t.hi}
              </button>
            ))}
          </div>
          {tab === "bhag" && (
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[0.65rem] font-bold text-muted hidden sm:inline">पाठ-आकार</span>
              {[["A-", 0.9], ["A", 1], ["A+", 1.15]].map(([lbl, v]) => (
                <button
                  key={lbl as string}
                  onClick={() => setFS(v as number)}
                  className={`chip !px-2.5 !text-[0.7rem] ${fontScale === v ? "chip-on" : ""}`}
                  aria-label={`पाठ-आकार ${lbl}`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
          {tab === "bhag" && (
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                <Ico n="search" s={16} />
              </span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={lang === "en" ? U.searchPh : "मूल पाठ में खोजें — समान नागरिकता, राज्य के नीति…"}
                className="input !pl-10"
                aria-label="संविधान पाठ में खोजें"
              />
            </div>
          )}
        </div>

        {/* प्रस्तावना */}
        {tab === "pre" && (
          <div className="card p-6 md:p-10 mt-5 text-center">
            <div className="mx-auto w-14 h-1 rounded-full bg-[var(--accent)] mb-5" />
            <h2 className="text-lg font-extrabold tracking-[0.3em] text-[var(--muted)] mb-6">PREAMBLE · प्रस्तावना</h2>
            <p className="max-w-2xl mx-auto text-[1.05rem] leading-[2] whitespace-pre-line text-justify md:text-center">
              {PREAMBLE.replace(/^THE CONSTITUTION OF INDIA\s*/i, "")}
            </p>
            <p className="mt-6 text-xs text-muted">— अनुच्छेद-पाठ: भारत सरकार विधि मंत्रालय की आधिकारिक ई-बुक (नवीनतम संशोधन-संस्करण) —</p>
          </div>
        )}

        {/* अनुसूचियाँ */}
        {tab === "sched" && (
          <div className="mt-5 space-y-3">
            {SCHEDS.map((s) => {
              const open = openSched === s.n;
              return (
                <div key={s.n} className="card overflow-hidden">
                  <button
                    onClick={() => setOpenSched(open ? null : s.n)}
                    className="w-full flex items-center gap-3 px-5 py-4 text-left"
                  >
                    <span className="law shrink-0">{s.n}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold">{s.hi || s.titleEn}</span>
                      <span className="block text-xs text-muted">{s.titleEn}</span>
                    </span>
                    <Ico n="arrowRight" s={15} className={`transition-transform ${open ? "rotate-90" : ""}`} />
                  </button>
                  {open && (
                    <div className="border-t border-[var(--line)] px-5 py-4 leading-[1.9] text-justify" style={{ fontSize: `${0.92 * fontScale}rem` }}>
                      {s.text}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* भाग/अनुच्छेद — चयन पर पूरा दृश्य बदलता है (मोबाइल-मैत्री) */}
        {tab === "bhag" && !searchMode && !openPart && (
          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {PARTS.map((p) => (
              <button
                key={p.label}
                onClick={() => { setOpenPart(p.part); setOpenArt(p.articles[0]?.no ?? null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="card p-3.5 text-left transition hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="law law-old shrink-0">{p.part}</span>
                  <span className="font-bold text-[0.9rem] leading-snug min-w-0">{p.hi || p.label}</span>
                </div>
                <div className="mt-1 text-[0.7rem] text-muted">{p.articles.length} अनुच्छेद</div>
              </button>
            ))}
          </div>
        )}

        {tab === "bhag" && !searchMode && openPart && shownPart && (
          <div className="mt-5">
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => { setOpenPart(null); setOpenArt(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="chip !text-[0.75rem] font-bold"
              >
                {U.backAll}
              </button>
              <h2 className="text-lg font-extrabold">भाग {shownPart.part} — {shownPart.hi || shownPart.label}</h2>
              <span className="text-xs text-muted">{shownPart.articles.length} अनुच्छेद</span>
              <Link href="/adhikar" className="chip !text-[0.7rem]">मौलिक अधिकार हिंदी व्याख्या →</Link>
            </div>
            <div className="mt-3 space-y-2.5">
                  {shownPart.articles.length === 0 && (
                    <Empty text="इस भाग के अनुच्छेद निरस्त हो चुके हैं (संविधान-पाठ में केवल टिप्पणी उपलब्ध)।" />
                  )}
                  {shownPart.articles.map((a) => {
                    const open = openArt === a.no;
                    const isFR = hasVyakhya(a.no);
                    return (
                      <div key={a.no} className="card overflow-hidden" id={`art-${a.no}`}>
                        <button
                          onClick={() => setOpenArt(open ? null : a.no)}
                          className="w-full flex items-start gap-3 px-4 py-3 text-left"
                        >
                          <span className="law law-new shrink-0 mt-0.5">{a.no}</span>
                          <span className="flex-1 min-w-0">
                            <span className="block font-semibold text-[0.92rem] leading-snug">{a.title}</span>
                            {HI_TITLES[a.no] && (
                              <span className="block text-[0.75rem] text-[var(--accent)] leading-snug mt-0.5">{HI_TITLES[a.no]}</span>
                            )}
                          </span>
                          <Ico n="arrowRight" s={14} className={`transition-transform ${open ? "rotate-90" : ""}`} />
                        </button>
                        {open && (
                          <div className="border-t border-[var(--line)] px-5 py-4 leading-[1.95] text-justify bg-[var(--surface-2)]" style={{ fontSize: `${0.93 * fontScale}rem` }}>
                            {HI_TITLES[a.no] && (
                              <p className="mb-2.5 text-[0.85rem] font-semibold text-[var(--accent)]">
                                हिंदी शीर्षक: {HI_TITLES[a.no]}
                              </p>
                            )}
                            {a.text}
                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <button onClick={() => copyArt(a)} className="chip !text-[0.68rem]">
                                <Ico n="copy" s={12} /> {copiedArt === a.no ? (U.copied || "कॉपी हुआ ✓") : U.copy}
                              </button>
                              <BookmarkBtn
                                type="article"
                                id={a.no}
                                title={`अनुच्छेद ${a.no} — ${a.title}`}
                                url={`/granth?art=${a.no}`}
                              />
                              <button onClick={() => shareArt(a)} className="chip !text-[0.68rem]">
                                <Ico n="external" s={12} /> {U.share}
                              </button>
                              {flatIdx > 0 && (
                                <button
                                  onClick={() => { setOpenPart(flatOrder[flatIdx - 1].part); setOpenArt(flatOrder[flatIdx - 1].a.no); }}
                                  className="chip !text-[0.68rem]"
                                >
                                  ← {flatOrder[flatIdx - 1].a.no}
                                </button>
                              )}
                              {flatIdx >= 0 && flatIdx < flatOrder.length - 1 && (
                                <button
                                  onClick={() => { setOpenPart(flatOrder[flatIdx + 1].part); setOpenArt(flatOrder[flatIdx + 1].a.no); }}
                                  className="chip !text-[0.68rem]"
                                >
                                  {flatOrder[flatIdx + 1].a.no} →
                                </button>
                              )}
                              {isFR && (
                                <Link href={`/adhikar?q=${encodeURIComponent("अनुच्छेद " + a.no)}`} className="text-[0.72rem] font-bold text-[var(--accent)] hover:underline ml-auto">
                                  हिंदी व्याख्या → (नागरिक अधिकार पृष्ठ)
                                </Link>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
            </div>
          </div>
        )}

        {/* खोज-परिणाम */}
        {tab === "bhag" && searchMode && (
          <div className="mt-5">
            <p className="text-xs text-muted mb-3">{searchHits.length} परिणाम — "{q}"</p>
            {searchHits.length === 0 && <Empty text="पूरे संविधान में कोई मेल नहीं मिला — दूसरे शब्द आज़माएँ।" />}
            <div className="space-y-2.5">
              {searchHits.map((h, i) => (
                <Link key={i} href={`/granth?art=${h.art.no}`} onClick={() => setQ("")} className="card px-4 py-3 block hover:border-[var(--accent)]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="law law-new">{h.art.no}</span>
                    <span className="law law-old">भाग {h.part}</span>
                    <span className="text-[0.88rem] font-semibold">{h.art.title}</span>
                  </div>
                  <p className="mt-1 text-[0.8rem] text-muted leading-relaxed line-clamp-2">{h.art.text.slice(0, 200)}…</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-[0.7rem] leading-relaxed text-muted">
          📜 पाठ-स्रोत: भारत सरकार, विधि मंत्रालय (विधायिका विभाग) की आधिकारिक ई-बुक — "The Constitution of India (as modified up to date)"।
          खुला संग्रह: ishaan2350/Constitution_of_India। विधिक उद्धरण हेतु सदैव legislative.gov.in का प्रमाणित ग्रंथ देखें।
        </p>
      </div>
    </>
  );
}

export default function GranthClient() {
  return (
    <Suspense fallback={<div className="wrap py-10 text-sm text-muted">लोड हो रहा है…</div>}>
      <GranthInner />
    </Suspense>
  );
}
