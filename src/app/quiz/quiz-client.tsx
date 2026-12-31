"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Ico from "@/components/Ico";
import { PageHead } from "@/components/Blocks";
import QUIZ from "@/data/quiz.json";
import SETS from "@/data/quiz-sets.json";

interface Q {
  id: number;
  cat: string;
  q: string;
  opts: string[];
  a: number;
  why: string;
  ref?: { l: string; u: string };
}

interface Attempt {
  pct: number;
  score: number;
  total: number;
  ts: number;
}

const ROUND = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizClient() {
  const ALL = QUIZ as unknown as Q[];
  const SETS_D = SETS as unknown as { id: number; title: string; count: number; questions: Q[] }[];
  const CATS = ["मिश्रित", ...Array.from(new Set(ALL.map((x) => x.cat)))];

  const [phase, setPhase] = useState<"start" | "play" | "end">("start");
  const [cat, setCat] = useState("मिश्रित");
  const [mode, setMode] = useState<"random" | "sets">("random");
  const [setSel, setSetSel] = useState<number | null>(null);
  const [round, setRound] = useState<Q[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showWhy, setShowWhy] = useState(false);
  const [best, setBest] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [wrongs, setWrongs] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [showAllWrong, setShowAllWrong] = useState(false);
  const [history, setHistory] = useState<Attempt[]>([]);

  useEffect(() => {
    try {
      const b = localStorage.getItem("pg-quiz-best");
      if (b) setBest(Number(b));
      const h = localStorage.getItem("pg-quiz-attempts");
      if (h) setHistory(JSON.parse(h));
    } catch {}
  }, []);

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const resetRun = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setShowWhy(false);
    setSeconds(0);
    setStreak(0);
    setBestStreak(0);
    setWrongs([]);
    setShowAllWrong(false);
  };

  const start = () => {
    const pool = cat === "मिश्रित" ? ALL : ALL.filter((x) => x.cat === cat);
    setRound(shuffle(pool).slice(0, ROUND));
    resetRun();
    setPhase("play");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startSet = (i: number) => {
    setSetSel(i);
    setRound(SETS_D[i].questions);
    resetRun();
    setPhase("play");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setShowWhy(true);
    if (i === round[idx].a) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setWrongs((w) => [...w, idx]);
      setStreak(0);
    }
  };

  const next = () => {
    if (idx + 1 >= round.length) {
      const pct = Math.round((score / round.length) * 100);
      let newBest = best;
      if (best === null || pct > best) {
        newBest = pct;
        try {
          localStorage.setItem("pg-quiz-best", String(pct));
        } catch {}
      }
      const attempt: Attempt = { pct, score, total: round.length, ts: Date.now() };
      let hist: Attempt[] = [];
      try {
        hist = JSON.parse(localStorage.getItem("pg-quiz-attempts") || "[]");
      } catch {}
      hist.unshift(attempt);
      hist = hist.slice(0, 5);
      try {
        localStorage.setItem("pg-quiz-attempts", JSON.stringify(hist));
      } catch {}
      setHistory(hist);
      setBest(newBest);
      setPhase("end");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setShowWhy(false);
  };

  // ── end-screen ──
  const endPct = round.length ? Math.round((score / round.length) * 100) : 0;
  const wrongQs = wrongs.map((i) => ({ i, q: round[i] })).filter((x) => x.q);
  const weakCat = useMemo(() => {
    const c: Record<string, number> = {};
    wrongQs.forEach((x) => (c[x.q.cat] = (c[x.q.cat] || 0) + 1));
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
    return top ? top[0] : "";
  }, [wrongQs]);
  const reviewHref = wrongQs[0]?.q.ref?.u ?? "/dhara";
  const prashnHref = wrongQs[0]
    ? `/prashn?q=${encodeURIComponent(wrongQs[0].q.q.slice(0, 40))}`
    : "/prashn";

  const shareText = `मैंने PoliceGyan क्विज़ में ${score}/${round.length} (${endPct}%) स्कोर किया! 🎯 क्या आप कर सकते हैं?`;
  const shareUrl = typeof window !== "undefined" ? window.location.origin + "/quiz" : "https://policegyan.vercel.app/quiz";

  async function doShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "PoliceGyan क्विज़", text: shareText, url: shareUrl });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareText + "\n" + shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  const grade = useMemo(() => {
    if (endPct >= 90) return { t: "शानदार! 🏆 आप उत्कृष्ट हैं", c: "var(--ok)" };
    if (endPct >= 70) return { t: "बहुत बढ़िया! 👏 थोड़ा और अभ्यास", c: "var(--accent)" };
    if (endPct >= 50) return { t: "ठीक-ठाक — कमज़ोर क्षेत्र दोहराएँ 📘", c: "var(--warn)" };
    return { t: "अभ्यास जारी रखें — हार कोई नहीं 💪", c: "var(--danger)" };
  }, [endPct]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const pctBar = round.length ? Math.round(((idx + (showWhy ? 1 : 0)) / round.length) * 100) : 0;
  const cur = round[idx];
  const CIRC = 2 * Math.PI * 52;

  return (
    <>
      <PageHead
        icon="bulb"
        title="अभ्यास क्विज़"
        sub={`${ALL.length} रैंडम-पूल + ${SETS_D.reduce((n, s) => n + s.count, 0)} सेट-प्रश्न — 25 थीम-सेट, 100+ शब्द व्याख्या व संदर्भ-लिंक सहित। परीक्षा-प्रशिक्षुओं के लिए उपयुक्त।`}
      />

      <div className="wrap py-8 max-w-3xl">
        {/* ═══ START ═══ */}
        {phase === "start" && (
          <div className="card p-8 text-center fade-up">
            <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] mb-4">
              <Ico n="bulb" s={30} />
            </span>
            <h2 className="text-2xl font-extrabold">क्विज़ शुरू करें</h2>
            <p className="text-sm text-muted mt-2 max-w-md mx-auto leading-relaxed">
              {mode === "random"
                ? `${ROUND} यादृच्छिक प्रश्न · तुरंत उत्तर + व्याख्या · कोई नकारात्मक अंकन नहीं।`
                : `${SETS_D.length} थीम-सेट — ${SETS_D.reduce((n, s) => n + s.count, 0)} सत्यापित प्रश्न, 100+ शब्द व्याख्या व संदर्भ-लिंक सहित।`}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-1.5">
              <button onClick={() => setMode("random")} className={`chip ${mode === "random" ? "chip-on" : ""}`}>
                रैंडम राउंड
              </button>
              <button onClick={() => setMode("sets")} className={`chip ${mode === "sets" ? "chip-on" : ""}`}>
                25 थीम-सेट
              </button>
            </div>

            {mode === "random" && (
              <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                {CATS.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : ""}`}>
                    {c}
                  </button>
                ))}
              </div>
            )}

            {mode === "sets" && (
              <div className="mt-5 grid gap-2 text-left max-h-[380px] overflow-y-auto pr-1">
                {SETS_D.map((s) => (
                  <button key={s.id} onClick={() => startSet(s.id - 1)} className="card card-lift p-3.5 flex items-center gap-3 text-left">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] font-extrabold text-[0.85rem]">
                      {String(s.id).padStart(2, "0")}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-[0.9rem] leading-snug">{s.title.replace(/^सेट \d+ — /, "")}</span>
                      <span className="block text-[0.72rem] text-muted mt-0.5">{s.count} प्रश्न · व्याख्या + संदर्भ-लिंक</span>
                    </span>
                    <Ico n="arrowRight" s={15} />
                  </button>
                ))}
              </div>
            )}

            {history.length > 0 && (
              <div className="mt-6 pt-4 border-t border-[var(--line)]">
                <p className="text-[0.72rem] font-bold text-muted mb-2">आपके पिछले प्रयास</p>
                <div className="flex justify-center gap-2 flex-wrap">
                  {history.map((a, i) => (
                    <span key={i} className="chip !text-[0.68rem]">
                      {a.score}/{a.total} · {a.pct}%
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mode === "random" && (
              <button onClick={start} className="btn btn-primary mt-6 !px-8 !py-3 text-base">
                <Ico n="sparkles" s={17} /> प्रारंभ करें
              </button>
            )}
          </div>
        )}

        {/* ═══ PLAY ═══ */}
        {phase === "play" && cur && (
          <div className="fade-up">
            <div className="card p-3 mb-4 flex items-center gap-3 flex-wrap">
              <div className="flex-1 min-w-[120px] h-2.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[#22709e] transition-all duration-300"
                  style={{ width: `${pctBar}%` }}
                />
              </div>
              <span className="text-xs font-bold text-muted whitespace-nowrap">
                {idx + 1} / {round.length}
              </span>
              <span className="text-xs font-bold text-muted flex items-center gap-1">
                <Ico n="clock" s={13} /> {mm}:{ss}
              </span>
              <span className="text-xs font-extrabold text-[var(--accent)]">✓ {score}</span>
              {streak >= 2 && (
                <span className="text-xs font-extrabold text-[#e0b64a] animate-pulse">🔥 {streak}</span>
              )}
            </div>

            <div className="card p-5 md:p-6">
              <span className="law law-old">{cur.cat}</span>
              <h2 className="font-extrabold text-[1.08rem] leading-snug mt-2.5">{cur.q}</h2>

              <div className="mt-4 grid gap-2.5">
                {cur.opts.map((o, i) => {
                  let cls = "";
                  if (picked !== null) {
                    if (i === cur.a) cls = "q-opt-right";
                    else if (i === picked) cls = "q-opt-wrong";
                  }
                  return (
                    <button key={i} onClick={() => pick(i)} disabled={picked !== null} className={`q-opt ${cls}`}>
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-[var(--line)] text-[0.7rem] font-bold mt-0.5">
                        {["क", "ख", "ग", "घ"][i]}
                      </span>
                      <span className="flex-1">{o}</span>
                      {picked !== null && i === cur.a && (
                        <span className="text-[var(--ok)]">
                          <Ico n="check" s={17} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {showWhy && (
                <div className="mt-4 rounded-xl bg-[var(--accent-soft)] p-3.5 text-[0.86rem] leading-relaxed fade-up">
                  <b>{picked === cur.a ? "सही! " : "सही उत्तर: [" + ["क", "ख", "ग", "घ"][cur.a] + "] — "}</b>
                  {cur.why}
                  {cur.ref && (
                    <div className="mt-2.5 pt-2.5 border-t border-[var(--line)]">
                      <Link href={cur.ref.u} className="inline-flex items-center gap-1.5 text-[0.76rem] font-bold text-[var(--accent)] hover:underline">
                        <Ico n="external" s={13} /> संदर्भ: {cur.ref.l}
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {picked !== null && (
                <button onClick={next} className="btn btn-primary mt-4 w-full">
                  {idx + 1 >= round.length ? "परिणाम देखें" : "अगला प्रश्न"} <Ico n="arrowRight" s={15} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* ═══ END ═══ */}
        {phase === "end" && (
          <div className="fade-up space-y-4">
            {/* स्कोर-कार्ड */}
            <div className="card p-8 text-center relative overflow-hidden">
              <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] mb-2">
                <Ico n="award" s={26} />
              </span>
              <h2 className="text-xl font-extrabold">{grade.t}</h2>

              <div className="relative inline-grid place-items-center mt-5">
                <svg width="130" height="130" className="-rotate-90">
                  <circle cx="65" cy="65" r="52" fill="none" stroke="var(--surface-2)" strokeWidth="10" />
                  <circle
                    cx="65" cy="65" r="52" fill="none" stroke="var(--accent)" strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(endPct / 100) * CIRC} ${CIRC}`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-black text-[var(--accent)]">{endPct}%</span>
                  <p className="text-[0.7rem] text-muted">
                    {score}/{round.length} सही
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-center gap-4 flex-wrap text-xs">
                <span className="chip !text-[0.7rem]"><Ico n="clock" s={12} /> समय {mm}:{ss}</span>
                <span className="chip !text-[0.7rem]">🔥 सर्वश्रेष्ठ स्ट्रीक {bestStreak}</span>
                {best !== null && <span className="chip !text-[0.7rem]">सर्वश्रेष्ठ {best}%</span>}
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--line)]">
                <p className="text-[0.75rem] font-bold text-muted mb-2.5">परिणाम शेयर करें</p>
                <div className="flex justify-center gap-2 flex-wrap">
                  <button onClick={doShare} className="btn btn-primary !py-2 !px-4 text-sm">
                    <Ico n="external" s={15} /> शेयर करें
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText + "\n" + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn !py-2 !px-4 text-sm"
                  >
                    WhatsApp
                  </a>
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(shareText + "\n" + shareUrl);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                      } catch {}
                    }}
                    className="btn !py-2 !px-4 text-sm"
                  >
                    {copied ? "कॉपी हुआ ✓" : "लिंक कॉपी"}
                  </button>
                </div>
              </div>
            </div>

            {/* ग़लतियों की समीक्षा */}
            <div className="card p-5 md:p-6">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-lg font-extrabold flex items-center gap-2">
                  <Ico n="alert" s={18} className="text-[#e0b64a]" /> ग़लतियों की समीक्षा
                </h2>
                <span className="text-xs font-bold text-muted">
                  {wrongQs.length === 0 ? "शत-प्रतिशत सही! 🎉" : `${wrongQs.length} ग़लत`}
                </span>
              </div>

              {wrongQs.length === 0 && (
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  वाह — इस राउंड में कोई ग़लती नहीं! अगला स्तर: थीम-सेट खेलें और 20-प्रश्न गहराई आज़माएँ।
                </p>
              )}

              {wrongQs.length > 0 && (
                <>
                  <p className="mt-1.5 text-[0.78rem] text-muted">
                    {weakCat && <>सबसे कमज़ोर क्षेत्र: <b>{weakCat.slice(0, 40)}</b> — नीचे दिए पेज पर इसे दोहराएँ।</>}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {(showAllWrong ? wrongQs : wrongQs.slice(0, 4)).map(({ i, q }) => (
                      <div key={i} className="rounded-xl border border-[var(--line)] p-3.5 text-left bg-[var(--surface-2)]">
                        <p className="text-[0.86rem] font-semibold leading-snug">
                          <span className="law law-old mr-1.5">{q.cat.slice(0, 18)}</span>
                          {q.q}
                        </p>
                        <p className="mt-1.5 text-[0.82rem] leading-relaxed">
                          <b className="text-[var(--ok)]">✓ सही उत्तर:</b> {q.opts[q.a]}
                        </p>
                        <p className="mt-1 text-[0.78rem] text-muted leading-relaxed line-clamp-2">{q.why}</p>
                        {q.ref && (
                          <Link href={q.ref.u} className="mt-1.5 inline-flex items-center gap-1 text-[0.72rem] font-bold text-[var(--accent)] hover:underline">
                            <Ico n="external" s={12} /> संदर्भ: {q.ref.l}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                  {wrongQs.length > 4 && (
                    <button onClick={() => setShowAllWrong(!showAllWrong)} className="mt-3 text-[0.78rem] font-bold text-[var(--accent)] hover:underline">
                      {showAllWrong ? "छिपाएँ" : `सभी ${wrongQs.length} दिखाएँ`}
                    </button>
                  )}
                </>
              )}
            </div>

            {/* क्रिया-बटन */}
            <div className="card p-5">
              <p className="text-[0.75rem] font-bold text-muted mb-3">अगला क़दम — आपके प्रदर्शन के अनुसार</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  onClick={() => (setSel !== null ? startSet(setSel) : start())}
                  className="btn btn-primary !py-2.5"
                >
                  <Ico n="refresh" s={15} /> फिर से खेलें
                </button>
                <a href={reviewHref} className="btn btn-dark !py-2.5">
                  <Ico n="scale" s={15} /> ग़लत धाराएँ दोहराएँ
                </a>
                <a href={prashnHref} className="btn !py-2.5">
                  <Ico n="quiz" s={15} /> समान प्रश्नोत्तर पढ़ें
                </a>
                <Link href="/granth" className="btn !py-2.5">
                  <Ico n="book" s={15} /> संविधान पाठ
                </Link>
              </div>
            </div>

            {/* इतिहास */}
            {history.length > 1 && (
              <div className="card p-5">
                <p className="text-[0.75rem] font-bold text-muted mb-2.5">आपके पिछले प्रयास</p>
                <div className="space-y-2">
                  {history.map((a, i) => (
                    <div key={i} className="flex items-center justify-between text-[0.8rem] border-b border-[var(--line)] pb-2 last:border-0 last:pb-0">
                      <span className="text-muted">
                        {new Date(a.ts).toLocaleDateString("hi-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </span>
                      <span className="font-bold">{a.score}/{a.total}</span>
                      <span className={`font-extrabold ${a.pct >= 70 ? "text-[var(--ok)]" : a.pct >= 50 ? "text-[var(--warn)]" : "text-[var(--danger)]"}`}>
                        {a.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
