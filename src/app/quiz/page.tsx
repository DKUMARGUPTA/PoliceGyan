"use client";

import { useMemo, useState } from "react";
import quizData from "@/data/quiz.json";

interface QuizItem {
  q: string;
  opts: string[];
  ansIdx: number;
  ansText: string;
  why: string;
}

const QUIZ = quizData as unknown as QuizItem[];
const KEYS = ["a", "b", "c", "d"];

/** Fisher-Yates शफ़ल — विकल्पों का पैटर्न (लंबा/अंतिम विकल्प) टूटे नहीं */
function shuffled(item: QuizItem, seed: number) {
  const opts = item.opts.map((text, i) => ({ text, correct: i === item.ansIdx }));
  let s = (seed * 9301 + 49297) % 233280; // deterministic per attempt-load
  for (let i = opts.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

export default function QuizPage() {
  // हर नए अभ्यास पर विकल्पों का क्रम बदले
  const attempt = useMemo(
    () => QUIZ.map((item, i) => ({ item, opts: shuffled(item, i + Date.now() % 997) })),
    []
  );
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = attempt.reduce(
    (n, a, i) => (a.opts[picked[i]]?.correct ? n + 1 : n),
    0
  );
  const answered = Object.keys(picked).length;

  return (
    <div className="container-page py-10">
      <h1 className="section-title">अभ्यास क्विज़ (Mock Test)</h1>
      <div className="divider mt-3" />
      <p className="mt-3 text-sm text-brand-muted">
        30 प्रश्नों की अध्ययन सामग्री एवं सत्यापित धारा-मैपिंग पर आधारित {QUIZ.length} प्रश्न —
        विकल्पों का क्रम हर बार बदलता है, उत्तर का कानूनी आधार भी देखें।
      </p>

      {submitted && (
        <div className="card mt-6 flex flex-wrap items-center gap-5 p-5">
          <div className={`grid h-20 w-20 place-items-center rounded-2xl text-3xl font-black text-white ${
            score / QUIZ.length >= 0.6 ? "bg-green-600" : score / QUIZ.length >= 0.4 ? "bg-amber-500" : "bg-red-500"
          }`}>
            {score}/{QUIZ.length}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-extrabold text-brand">
              {score / QUIZ.length >= 0.6 ? "बहुत बढ़िया! 🎉" : score / QUIZ.length >= 0.4 ? "अच्छा प्रयास! 👍" : "अभ्यास जारी रखें 💪"}
            </h3>
            <p className="mt-1 text-sm text-brand-muted">
              {score / QUIZ.length >= 0.6
                ? "तैयारी मजबूत है — प्रारूप लेखन का अभ्यास भी करें।"
                : "गलत उत्तरों के आधार नीचे देखें और संबंधित प्रश्न दोबारा पढ़ें।"}
            </p>
          </div>
          <button
            onClick={() => { setPicked({}); setSubmitted(false); window.scrollTo({ top: 0 }); }}
            className="btn-primary"
          >
            दोबारा अभ्यास
          </button>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {attempt.map(({ item, opts }, i) => {
          const sel = picked[i];
          return (
            <div key={i} className="card p-5">
              <div className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-[12px] font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="text-[14.5px] font-bold leading-relaxed text-brand-ink">{item.q}</h3>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {opts.map((opt, j) => {
                  const isSel = sel === j;
                  const correct = submitted && opt.correct;
                  const wrong = submitted && isSel && !opt.correct;
                  return (
                    <button
                      key={j}
                      disabled={submitted}
                      onClick={() => setPicked((p) => ({ ...p, [i]: j }))}
                      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-[13.5px] leading-relaxed transition ${
                        correct
                          ? "border-green-500 bg-green-50 font-bold text-green-800"
                          : wrong
                          ? "border-red-400 bg-red-50 text-red-700"
                          : isSel
                          ? "border-brand-accent bg-brand-accent/10 font-semibold text-brand"
                          : "border-brand-line bg-white text-brand-ink hover:border-brand-accent"
                      } ${submitted ? "cursor-default" : ""}`}
                    >
                      <span className={`font-extrabold ${correct ? "text-green-600" : wrong ? "text-red-500" : "text-brand-icon"}`}>
                        ({KEYS[j]})
                      </span>
                      {opt.text}
                      {correct && <span className="ml-auto shrink-0">✓</span>}
                      {wrong && <span className="ml-auto shrink-0">✗</span>}
                    </button>
                  );
                })}
              </div>
              {submitted && opts[sel] && !opts[sel].correct && (
                <div className="mt-3 rounded-r-lg border-l-4 border-brand-accent bg-brand-card px-4 py-2.5 text-[13px] leading-relaxed text-brand-ink">
                  <b>सही उत्तर:</b> {opts.find((o) => o.correct)?.text.replace(/^\([a-d]\)\s*/, "")}{" "}
                  {item.why && <span className="text-brand-muted">— {item.why}</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={() => setSubmitted(true)}
            disabled={answered < QUIZ.length}
            className="btn-primary disabled:opacity-40"
          >
            परिणाम देखें ({answered}/{QUIZ.length} उत्तर दिए)
          </button>
          <span className="text-[12px] font-semibold text-brand-muted">सभी प्रश्नों के उत्तर चुनने के बाद परिणाम दिखेगा</span>
        </div>
      )}
    </div>
  );
}
