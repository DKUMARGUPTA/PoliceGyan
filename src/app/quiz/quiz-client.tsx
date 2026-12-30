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
  const ALL = QUIZ as Q[];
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

  useEffect(() => {
    try {
      const b = localStorage.getItem("pg-quiz-best");
      if (b) setBest(Number(b));
    } catch {}
  }, []);

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const startSet = (i: number) => {
    setSetSel(i);
    setRound(SETS[i].questions as unknown as Q[]);
    setIdx(0);
    setScore(0);
    setPicked(null);
    setShowWhy(false);
    setSeconds(0);
    setPhase("play");
  };

  const start = () => {
    const pool = cat === "मिश्रित" ? ALL : ALL.filter((x) => x.cat === cat);
    setRound(shuffle(pool).slice(0, ROUND));
    setIdx(0);
    setScore(0);
    setPicked(null);
    setShowWhy(false);
    setSeconds(0);
    setPhase("play");
  };

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setShowWhy(true);
    if (i === round[idx].a) setScore((s) => s + 1);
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
      setBest(newBest);
      setPhase("end");
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setShowWhy(false);
  };

  const cur = round[idx];
  const pct = round.length ? Math.round(((idx + (showWhy ? 1 : 0)) / round.length) * 100) : 0;

  const grade = useMemo(() => {
    const p = round.length ? Math.round((score / round.length) * 100) : 0;
    if (p >= 90) return { t: "शानदार! 🏆 आप उत्कृष्ट हैं", c: "var(--ok)" };
    if (p >= 70) return { t: "बहुत बढ़िया! 👏 थोड़ा और अभ्यास", c: "var(--accent)" };
    if (p >= 50) return { t: "ठीक-ठाक — धाराएँ दोहराएँ 📘", c: "var(--warn)" };
    return { t: "अभ्यास जारी रखें — हार कोई नहीं 💪", c: "var(--danger)" };
  }, [score, round]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <>
      <PageHead
        icon="bulb"
        title="अभ्यास क्विज़"
        sub={`${ALL.length} रैंडम-पूल + ${SETS.reduce((n, s) => n + s.count, 0)} सेट-प्रश्न — 25 थीम-सेट, 100+ शब्द व्याख्या व संदर्भ-लिंक सहित। परीक्षा-प्रशिक्षुओं के लिए उपयुक्त।`}
      />

      <div className="wrap py-8 max-w-3xl">
        {phase === "start" && (
          <div className="card p-8 text-center fade-up">
            <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] mb-4">
              <Ico n="bulb" s={30} />
            </span>
            <h2 className="text-2xl font-extrabold">क्विज़ शुरू करें</h2>
            <p className="text-sm text-muted mt-2 max-w-md mx-auto leading-relaxed">
              {mode === "random"
                ? `${ROUND} यादृच्छिक प्रश्न · तुरंत उत्तर + व्याख्या · कोई नकारात्मक अंकन नहीं।`
                : `${SETS.length} थीम-सेट — ${SETS.reduce((n, s) => n + s.count, 0)} सत्यापित प्रश्न, 100+ शब्द व्याख्या व संदर्भ-लिंक सहित।`}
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
                {SETS.map((s) => (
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

            {best !== null && (
              <p className="mt-4 text-sm text-muted">
                आपका सर्वश्रेष्ठ स्कोर: <b className="text-[var(--accent)]">{best}%</b>
              </p>
            )}

            {mode === "random" && (
              <button onClick={start} className="btn btn-primary mt-6 !px-8 !py-3 text-base">
                <Ico n="sparkles" s={17} /> प्रारंभ करें
              </button>
            )}
          </div>
        )}

        {phase === "play" && cur && (
          <div className="fade-up">
            {/* प्रगति */}
            <div className="card p-3 mb-4 flex items-center gap-3">
              <div className="flex-1 h-2.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[#22709e] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs font-bold text-muted whitespace-nowrap">
                {idx + 1} / {round.length}
              </span>
              <span className="text-xs font-bold text-muted flex items-center gap-1">
                <Ico n="clock" s={13} /> {mm}:{ss}
              </span>
              <span className="text-xs font-extrabold text-[var(--accent)]">✓ {score}</span>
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

        {phase === "end" && (
          <div className="card p-8 text-center fade-up">
            <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] mb-3">
              <Ico n="award" s={30} />
            </span>
            <h2 className="text-xl font-extrabold">{grade.t}</h2>
            <p className="text-4xl font-extrabold mt-3 text-[var(--accent)]">
              {score}<span className="text-lg text-muted">/{round.length}</span>
            </p>
            <p className="text-xs text-muted mt-1">
              समय: {mm}:{ss} · सर्वश्रेष्ठ: {best}%
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              <button
                onClick={() => (setSel !== null ? startSet(setSel) : start())}
                className="btn btn-primary"
              >
                <Ico n="refresh" s={15} /> फिर से खेलें
              </button>
              <Link href="/dhara" className="btn">
                <Ico n="scale" s={15} /> धाराएँ दोहराएँ
              </Link>
              <Link href="/prashn" className="btn">
                <Ico n="quiz" s={15} /> प्रश्नोत्तर पढ़ें
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
