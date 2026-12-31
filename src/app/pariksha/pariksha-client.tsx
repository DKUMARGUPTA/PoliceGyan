"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Ico from "@/components/Ico";
import {
  TOPICS,
  SET_COUNT,
  PASS_MARK,
  getSet,
  setLevelLabel,
  setLevelOf,
  setNoInTopic,
  setTopicIndex,
  getAttempts,
  saveAttempt,
  resetAttempts,
  progressSummary,
} from "@/lib/exam-sets";
import type { Attempt, ExamSet } from "@/lib/exam-sets";

const HI_MONTHS = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
const hiDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()} ${HI_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

type Status = "all" | "pending" | "passed" | "failed";

function Stat({ icon, n, label, tone }: { icon: string; n: number; label: string; tone: string }) {
  return (
    <div className="card px-4 py-3 flex items-center gap-3">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}>
        <Ico n={icon} s={20} />
      </span>
      <span>
        <span className="block text-xl font-extrabold leading-none">{n}</span>
        <span className="block text-xs text-muted mt-1">{label}</span>
      </span>
    </div>
  );
}

export default function ParikshaClient() {
  const [mounted, setMounted] = useState(false);
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const [topicF, setTopicF] = useState("all");
  const [statusF, setStatusF] = useState<Status>("all");
  const [levelF, setLevelF] = useState("all");
  const [active, setActive] = useState<ExamSet | null>(null);

  useEffect(() => {
    setAttempts(getAttempts());
    setMounted(true);
  }, []);

  const refresh = () => setAttempts(getAttempts());
  const summary = useMemo(
    () => (mounted ? progressSummary() : { attempted: 0, passed: 0, failed: 0, pending: SET_COUNT, total: SET_COUNT }),
    [mounted, attempts]
  );

  /* ── प्रयास-मोड ── */
  if (active) return <AttemptView set={active} onExit={() => { setActive(null); refresh(); }} />;

  const statusOf = (id: number): "pending" | "passed" | "failed" => {
    const a = attempts[id];
    if (!a) return "pending";
    return a.passed ? "passed" : "failed";
  };
  const visibleTopics = TOPICS.filter((t) => topicF === "all" || t.code === topicF);
  const match = (id: number) => {
    if (levelF !== "all" && String(setLevelOf(id)) !== levelF) return false;
    if (statusF === "all") return true;
    return statusOf(id) === statusF;
  };

  return (
    <div className="wrap py-10 max-w-6xl">
      {/* शीर्षक */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#3290bf] mb-2 flex items-center gap-1.5">
          <Ico n="award" s={15} /> परीक्षा केंद्र · टेस्ट सीरीज़
        </p>
        <h1 className="display text-3xl sm:text-4xl font-bold">
          264 परीक्षा-सेट — अपनी टैलेंट निखारिए
        </h1>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          22 विषय × 12 सेट। हर सेट में <b>8 बहुविकल्पीय प्रश्न</b> (स्वतः अंकन) और{" "}
          <b>2 दीर्घ उत्तरीय प्रश्न</b> (आदर्श उत्तर सहित)। 8 में से {PASS_MARK} सही = उत्तीर्ण
          — और <b>यूनिक-आईडी प्रमाणपत्र</b> निःशुल्क। न खाता, न साइनअप — आपकी प्रगति इसी
          डिवाइस पर सुरक्षित रहती है।
        </p>
      </div>

      {/* आँकड़े */}
      {mounted && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <Stat icon="list" n={summary.total} label="कुल सेट" tone="bg-[#3290bf]/10 text-[#3290bf]" />
            <Stat icon="checkCircle" n={summary.passed} label="पास (✓)" tone="bg-[#2e7d4f]/10 text-[#2e7d4f]" />
            <Stat icon="x" n={summary.failed} label="फेल (✗)" tone="bg-[#b3372f]/10 text-[#b3372f]" />
            <Stat icon="clock" n={summary.pending} label="बाकी" tone="bg-[#c07f2b]/10 text-[#c07f2b]" />
          </div>
          <div className="card px-4 py-3 mb-8">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold">समग्र प्रगति — {summary.attempted}/{summary.total} सेट दिए</span>
              <span className="text-muted">{Math.round((summary.attempted / summary.total) * 100)}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3290bf] to-[#2e7d4f] transition-all"
                style={{ width: `${(summary.attempted / summary.total) * 100}%` }}
              />
            </div>
            {summary.attempted > 0 && (
              <button
                onClick={() => {
                  if (confirm("सारा प्रगति-रिकॉर्ड मिटाकर नई शुरुआत करें? यह वापस नहीं आएगा।")) {
                    resetAttempts();
                    refresh();
                  }
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#b3372f] hover:underline"
              >
                <Ico n="refresh" s={13} /> प्रगति रीसेट करें
              </button>
            )}
          </div>
        </>
      )}

      {/* फ़िल्टर */}
      <div className="card p-4 mb-8 flex flex-col md:flex-row md:items-end gap-3">
        <label className="flex-1">
          <span className="block text-xs font-semibold mb-1.5">विषय चुनें</span>
          <select
            value={topicF}
            onChange={(e) => setTopicF(e.target.value)}
            className="input !py-2.5 w-full"
          >
            <option value="all">सभी 22 विषय</option>
            {TOPICS.map((t) => (
              <option key={t.code} value={t.code}>{t.name}</option>
            ))}
          </select>
        </label>
        <div>
          <span className="block text-xs font-semibold mb-1.5">स्थिति</span>
          <div className="flex flex-wrap gap-1.5">
            {([["all", "सभी"], ["pending", "बाकी"], ["passed", "पास ✓"], ["failed", "फेल ✗"]] as [Status, string][]).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setStatusF(v)}
                className={`chip ${statusF === v ? "chip-on" : ""}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="block text-xs font-semibold mb-1.5">कठिनाई</span>
          <div className="flex flex-wrap gap-1.5">
            {[["all", "सभी"], ["1", "सरल"], ["2", "मध्यम"], ["3", "कठिन"]].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setLevelF(v)}
                className={`chip ${levelF === v ? "chip-on" : ""}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* विषय-वार सेट-सूची */}
      {mounted ? (
        <div className="space-y-8">
          {visibleTopics.map((t) => {
            const ti = TOPICS.indexOf(t);
            const ids = Array.from({ length: 12 }, (_, i) => ti * 12 + i + 1);
            return (
              <section key={t.code}>
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <h2 className="display text-lg font-bold">{t.name}</h2>
                  <p className="text-xs text-muted hidden sm:block">{t.desc}</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {ids.filter(match).map((id) => {
                    const a = attempts[id];
                    const st = statusOf(id);
                    return (
                      <button
                        key={id}
                        onClick={() => setActive(getSet(id))}
                        className={`card card-lift !p-0 overflow-hidden text-left ${
                          st === "passed" ? "ring-1 ring-[#2e7d4f]/40" : st === "failed" ? "ring-1 ring-[#b3372f]/40" : ""
                        }`}
                      >
                        <div className="px-3 pt-3 flex items-center justify-between">
                          <span className="text-sm font-extrabold">सेट {setNoInTopic(id)}</span>
                          <span
                            className={`grid h-6 w-6 place-items-center rounded-full text-white ${
                              st === "passed" ? "bg-[#2e7d4f]" : st === "failed" ? "bg-[#b3372f]" : "bg-black/15 dark:bg-white/15"
                            }`}
                            title={st === "passed" ? "उत्तीर्ण" : st === "failed" ? "अनुत्तीर्ण" : "प्रयास बाकी"}
                          >
                            <Ico n={st === "passed" ? "check" : st === "failed" ? "x" : "clock"} s={13} strokeWidth={2.6} />
                          </span>
                        </div>
                        <p className="px-3 pb-3 pt-1.5 text-[0.7rem] text-muted">
                          {setLevelLabel(setLevelOf(id))} · {st === "pending" ? "बाकी" : `${a!.score}/8 · ${hiDate(a!.date)}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {ids.filter(match).length === 0 && (
                  <p className="text-sm text-muted card px-4 py-5 text-center">इस फ़िल्टर में कोई सेट नहीं — ऊपर फ़िल्टर बदलें।</p>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <p className="text-muted text-center py-16">लोड हो रहा…</p>
      )}

      {/* नोट */}
      <div className="card p-5 mt-10 flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#3290bf]/10 text-[#3290bf]">
          <Ico n="info" s={18} />
        </span>
        <div className="text-sm leading-relaxed">
          <b>प्रमाणपत्र कैसे मिलेगा?</b> कोई भी सेट पास करें ({PASS_MARK}/8 स्कोर) → परिणाम-स्क्रीन पर{" "}
          <b>प्रमाणपत्र बनाएँ</b> दबाएँ → नाम डालकर प्रोफ़ेशनल प्रमाणपत्र पाएँ, जिसका यूनिक आईडी कोई भी{" "}
          <Link href="/praman" className="text-[#3290bf] font-semibold hover:underline">सत्यापन पेज</Link> पर जाँच सकता है।
        </div>
      </div>
    </div>
  );
}

/* ── प्रयास-दृश्य: परिचय → प्रश्न → परिणाम ── */
function AttemptView({ set, onExit }: { set: ExamSet; onExit: () => void }) {
  const [phase, setPhase] = useState<"intro" | "run" | "done">("intro");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(8).fill(null));
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<Attempt | null>(null);
  const [showLong, setShowLong] = useState([false, false]);

  useEffect(() => {
    if (phase !== "run") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const score = answers.reduce<number>((s, a, i) => s + (a === set.mcqs[i].a ? 1 : 0), 0);
  const elapsed = Math.floor((now - startedAt) / 1000);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  const start = () => {
    setPhase("run");
    setStartedAt(Date.now());
    setNow(Date.now());
  };
  const retry = () => {
    setAnswers(Array(8).fill(null));
    setIdx(0);
    setShowLong([false, false]);
    setResult(null);
    setPhase("intro");
  };
  const submit = () => {
    const att = saveAttempt(set.id, score, 8);
    setResult(att);
    setPhase("done");
    window.scrollTo({ top: 0 });
  };

  /* परिचय */
  if (phase === "intro")
    return (
      <div className="wrap py-10 max-w-3xl">
        <button onClick={onExit} className="text-sm text-muted hover:text-foreground font-semibold inline-flex items-center gap-1.5 mb-6">
          <Ico n="arrowRight" s={15} className="rotate-180" /> सभी सेट्स पर लौटें
        </button>
        <div className="card p-6 sm:p-8">
          <p className="text-sm font-semibold text-[#3290bf] mb-2 flex items-center gap-1.5">
            <Ico n="award" s={15} /> {set.title}
          </p>
          <h1 className="display text-2xl sm:text-3xl font-bold mb-1">सेट {setNoInTopic(set.id)} — {setLevelLabel(set.level)}</h1>
          <p className="text-muted text-sm mb-6">सेट-आईडी #{set.id} · कठिनाई: {setLevelLabel(set.level)}</p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="rounded-xl bg-black/5 dark:bg-white/5 p-3.5 text-center">
              <p className="text-2xl font-extrabold">8</p>
              <p className="text-xs text-muted mt-1">बहुविकल्पीय प्रश्न</p>
            </div>
            <div className="rounded-xl bg-black/5 dark:bg-white/5 p-3.5 text-center">
              <p className="text-2xl font-extrabold">2</p>
              <p className="text-xs text-muted mt-1">दीर्घ उत्तरीय</p>
            </div>
            <div className="rounded-xl bg-black/5 dark:bg-white/5 p-3.5 text-center">
              <p className="text-2xl font-extrabold">{PASS_MARK}</p>
              <p className="text-xs text-muted mt-1">उत्तीर्णांक (8 में से)</p>
            </div>
          </div>

          <ul className="text-sm space-y-2 mb-7 text-muted leading-relaxed">
            <li className="flex gap-2"><Ico n="check" s={15} className="text-[#2e7d4f] shrink-0 mt-0.5" /> 8 बहुविकल्पीय प्रश्न — एक-एक करके, उत्तर चुनकर आगे बढ़ें।</li>
            <li className="flex gap-2"><Ico n="check" s={15} className="text-[#2e7d4f] shrink-0 mt-0.5" /> सभी प्रश्न हल करने के बाद जमा करें — तभी अंकन होगा।</li>
            <li className="flex gap-2"><Ico n="check" s={15} className="text-[#2e7d4f] shrink-0 mt-0.5" /> उत्तीर्ण ({PASS_MARK}/8) होने पर यूनिक-आईडी प्रमाणपत्र का अवसर मिलेगा।</li>
            <li className="flex gap-2"><Ico n="check" s={15} className="text-[#2e7d4f] shrink-0 mt-0.5" /> परिणाम के बाद दीर्घ प्रश्नों के आदर्श उत्तर देखकर स्व-मूल्यांकन करें।</li>
          </ul>

          <button onClick={start} className="btn btn-primary w-full sm:w-auto">
            परीक्षा शुरू करें <Ico n="arrowRight" s={16} />
          </button>
        </div>
      </div>
    );

  /* प्रश्न-दौर */
  if (phase === "run") {
    const q = set.mcqs[idx];
    const picked = answers[idx];
    return (
      <div className="wrap py-10 max-w-3xl">
        <div className="flex items-center justify-between mb-5">
          <button onClick={onExit} className="text-sm text-muted hover:text-foreground font-semibold inline-flex items-center gap-1.5">
            <Ico n="x" s={15} /> छोड़ें
          </button>
          <span className="chip !bg-[#3290bf]/10 !text-[#3290bf] font-semibold">
            <Ico n="clock" s={13} /> {mm}:{ss}
          </span>
        </div>

        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-1.5 mb-6">
            {set.mcqs.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i < idx ? "bg-[#3290bf]" : i === idx ? "bg-[#3290bf]/40" : "bg-black/10 dark:bg-white/10"
                }`}
              />
            ))}
          </div>

          <p className="text-xs font-semibold text-muted mb-3">प्रश्न {idx + 1} / 8 · {set.title}</p>
          <h2 className="text-lg font-bold leading-relaxed mb-6">{q.q}</h2>

          <div className="space-y-2.5">
            {q.o.map((opt, oi) => (
              <button
                key={oi}
                onClick={() => {
                  const next = [...answers];
                  next[idx] = oi;
                  setAnswers(next);
                }}
                className={`q-opt w-full text-left ${picked === oi ? "q-opt-pick" : ""}`}
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold ${
                  picked === oi ? "border-[#3290bf] bg-[#3290bf] text-white" : "border-black/20 dark:border-white/25"
                }`}>
                  {["क", "ख", "ग", "घ"][oi]}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 mt-7">
            <button
              onClick={() => setIdx(idx - 1)}
              disabled={idx === 0}
              className="btn btn-ghost-light !px-4 disabled:opacity-40"
            >
              <Ico n="arrowRight" s={15} className="rotate-180" /> पिछला
            </button>
            {idx < 7 ? (
              <button onClick={() => setIdx(idx + 1)} className="btn btn-primary">
                अगला <Ico n="arrowRight" s={15} />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={answers.includes(null)}
                className="btn btn-primary disabled:opacity-50"
              >
                <Ico n="check" s={16} /> जमा करें ({answers.filter((a) => a !== null).length}/8)
              </button>
            )}
          </div>
          {idx === 7 && answers.includes(null) && (
            <p className="text-xs text-[#c07f2b] mt-3 flex items-center gap-1.5">
              <Ico n="alert" s={13} /> जमा करने से पहले सभी 8 प्रश्नों के उत्तर चुनें।
            </p>
          )}
        </div>
      </div>
    );
  }

  /* परिणाम — इस प्रयास का परिणाम दिखे, प्रमाणपत्र-योग्यता सर्वश्रेष्ठ से */
  const passed = score >= PASS_MARK;
  const certEligible = passed || !!result?.passed;
  return (
    <div className="wrap py-10 max-w-3xl">
      <div className={`card p-6 sm:p-8 mb-6 text-center ${passed ? "ring-1 ring-[#2e7d4f]/40" : "ring-1 ring-[#b3372f]/40"}`}>
        <span className={`grid h-14 w-14 mx-auto place-items-center rounded-full text-white mb-4 ${passed ? "bg-[#2e7d4f]" : "bg-[#b3372f]"}`}>
          <Ico n={passed ? "check" : "x"} s={28} strokeWidth={2.6} />
        </span>
        <h1 className="display text-2xl sm:text-3xl font-bold mb-2">
          {passed ? "बधाई हो — उत्तीर्ण!" : "अनुत्तीर्ण — फिर कोशिश करें"}
        </h1>
        <p className="text-muted text-sm mb-5">
          {set.title} · सेट {setNoInTopic(set.id)} ({setLevelLabel(set.level)}) · {passed ? hiDate(result!.date) : ""}
          {!passed && result!.attempts > 1 && ` · प्रयास #${result!.attempts}`}
        </p>
        <p className="text-4xl font-extrabold">
          {score}<span className="text-xl text-muted">/8</span>
        </p>
        <p className="text-xs text-muted mt-1.5">
          उत्तीर्णांक {PASS_MARK}/8 · समय {mm}:{ss}
          {result!.attempts > 1 && ` · यहाँ तक का सर्वश्रेष्ठ ${result!.score}/8`}
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 mt-7">
          {certEligible && (
            <Link
              href={`/praman?set=${set.id}&score=${result!.score}&date=${result!.date}`}
              className="btn btn-primary"
            >
              <Ico n="award" s={16} /> प्रमाणपत्र बनाएँ
            </Link>
          )}
          {!passed && (
            <button onClick={retry} className={`btn ${certEligible ? "btn-ghost-light" : "btn-primary"}`}>
              <Ico n="refresh" s={15} /> दोबारा प्रयास करें
            </button>
          )}
          <button onClick={onExit} className="btn btn-ghost-light">
            सभी सेट्स <Ico n="arrowRight" s={15} />
          </button>
        </div>
        {!passed && (
          <p className="text-xs text-muted mt-4">
            नीचे हर प्रश्न की व्याख्या पढ़ें — फिर दोबारा प्रयास करके महारत हासिल करें।
          </p>
        )}
      </div>

      {/* उत्तर-समीक्षा */}
      <h2 className="display text-lg font-bold mb-3 flex items-center gap-2">
        <Ico n="list" s={17} className="text-[#3290bf]" /> उत्तर-समीक्षा व व्याख्या
      </h2>
      <div className="space-y-3 mb-8">
        {set.mcqs.map((q, i) => {
          const ua = answers[i];
          const right = ua === q.a;
          return (
            <div key={i} className={`card p-4 ${right ? "" : "ring-1 ring-[#b3372f]/30"}`}>
              <p className="text-sm font-bold leading-relaxed mb-2.5">
                {i + 1}. {q.q}
              </p>
              <div className="text-sm space-y-1 mb-2.5">
                {q.o.map((opt, oi) => (
                  <p
                    key={oi}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                      oi === q.a
                        ? "bg-[#2e7d4f]/10 text-[#2e7d4f] font-semibold"
                        : oi === ua
                        ? "bg-[#b3372f]/10 text-[#b3372f]"
                        : "text-muted"
                    }`}
                  >
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.65rem] font-bold ${
                      oi === q.a ? "border-[#2e7d4f]" : oi === ua ? "border-[#b3372f]" : "border-black/20 dark:border-white/20"
                    }`}>
                      {oi === q.a ? <Ico n="check" s={11} strokeWidth={3} /> : oi === ua ? <Ico n="x" s={11} strokeWidth={3} /> : ["क","ख","ग","घ"][oi]}
                    </span>
                    {opt}
                    {oi === ua && oi !== q.a && <span className="text-[0.65rem] font-semibold">(आपका उत्तर)</span>}
                  </p>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-muted border-t border-black/5 dark:border-white/10 pt-2.5">
                <b className="text-foreground">व्याख्या:</b> {q.w}
              </p>
            </div>
          );
        })}
      </div>

      {/* दीर्घ प्रश्न */}
      <h2 className="display text-lg font-bold mb-3 flex items-center gap-2">
        <Ico n="fileText" s={17} className="text-[#3290bf]" /> दीर्घ उत्तरीय प्रश्न — स्व-मूल्यांकन
      </h2>
      <p className="text-sm text-muted mb-3">पहले काग़ज़ पर उत्तर लिखें, फिर आदर्श उत्तर से मिलाइए।</p>
      <div className="space-y-3 mb-10">
        {set.longs.map((l, i) => (
          <div key={i} className="card p-4">
            <p className="text-sm font-bold leading-relaxed">{i + 9}. {l.q}</p>
            {showLong[i] ? (
              <div className="mt-3 rounded-xl bg-black/5 dark:bg-white/5 p-3.5 text-sm leading-relaxed whitespace-pre-line">
                <b className="text-[#2e7d4f]">आदर्श उत्तर:</b> {l.m}
              </div>
            ) : (
              <button
                onClick={() => setShowLong(showLong.map((v, j) => (j === i ? true : v)))}
                className="mt-3 text-sm font-semibold text-[#3290bf] hover:underline inline-flex items-center gap-1.5"
              >
                <Ico n="eye" s={15} /> आदर्श उत्तर देखें
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button onClick={retry} className="btn btn-ghost-light">
          <Ico n="refresh" s={15} /> दोबारा प्रयास करें
        </button>
        <button onClick={onExit} className="btn btn-primary">
          सभी सेट्स <Ico n="arrowRight" s={15} />
        </button>
      </div>
    </div>
  );
}
