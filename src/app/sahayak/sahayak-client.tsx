"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Ico from "@/components/Ico";
import Md from "@/components/Md";
import { PageHead } from "@/components/Blocks";
import { ask, DEFAULT_SUGGESTIONS, ensureGranth, type ChatSource } from "@/lib/chat-engine";

interface Msg {
  who: "user" | "bot";
  text: string;
  sources?: ChatSource[];
  suggestions?: string[];
}

function ChatInner() {
  const params = useSearchParams();
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      who: "bot",
      text: "नमस्ते! 🙏 मैं **PoliceGyan सहायक** हूँ — पूरी तरह ऑफ़लाइन।\n\nधाराएँ (BNS/BNSS/BSA), FIR-प्रक्रिया, ज़मानत, हेल्पलाइन नंबर या कोई भी पुलिस-कानून शब्द — जो पूछना हो, नीचे लिखिए।",
      suggestions: DEFAULT_SUGGESTIONS,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing]);

  useEffect(() => {
    const initial = params.get("q");
    if (initial) setTimeout(() => send(initial), 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ग्रंथ-सूचकांक पृष्ठ-लोड पर ही अपने-आप लोड (lazy chunk)
  useEffect(() => {
    ensureGranth().catch(() => {});
  }, []);

  const send = (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || typing) return;
    setInput("");
    setMsgs((m) => [...m, { who: "user", text: q }]);
    setTyping(true);
    setTimeout(() => {
      const r = ask(q);
      setMsgs((m) => [...m, { who: "bot", text: r.reply, sources: r.sources, suggestions: r.suggestions }]);
      setTyping(false);
    }, 420 + Math.random() * 380);
  };

  return (
    <div className="wrap py-6 max-w-3xl">
      <div className="card flex flex-col h-[70vh] overflow-hidden">
        {/* संदेश-क्षेत्र */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-2.5 ${m.who === "user" ? "justify-end" : ""}`}>
              {m.who === "bot" && (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Ico n="bot" s={17} />
                </span>
              )}
              <div className={`max-w-[85%] ${m.who === "user" ? "msg-user" : "msg-bot"} px-3.5 py-2.5`}>
                {m.who === "bot" ? <Md text={m.text} className="!text-[0.88rem]" /> : <p className="text-[0.9rem] font-medium">{m.text}</p>}

                {m.sources && m.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2.5 border-t border-[var(--line)]">
                    {m.sources.map((s) => (
                      <Link key={s.href + s.label} href={s.href} className="chip !text-[0.7rem] !py-1 !px-2.5">
                        <Ico n="arrowRight" s={11} /> {s.label}
                      </Link>
                    ))}
                  </div>
                )}
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.suggestions.map((s) => (
                      <button key={s} onClick={() => send(s)} className="chip !text-[0.72rem] !py-1 !px-2.5">
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {m.who === "user" && (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--surface-2)] text-muted">
                  <Ico n="userCheck" s={16} />
                </span>
              )}
            </div>
          ))}

          {typing && (
            <div className="flex gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Ico n="bot" s={17} />
              </span>
              <div className="msg-bot px-4 py-3 flex items-center gap-1.5">
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* इनपुट */}
        <div className="border-t border-[var(--line)] p-3 bg-[var(--surface-2)]">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="प्रश्न लिखें — जैसे 'धारा 302' या 'ज़मानत के प्रकार'…"
              className="input"
              aria-label="सहायक को प्रश्न पूछें"
            />
            <button onClick={() => send()} disabled={!input.trim() || typing} className="btn btn-primary !px-4 disabled:opacity-50" aria-label="भेजें">
              <Ico n="send" s={17} />
            </button>
          </div>
          <p className="mt-2 text-[0.68rem] text-muted text-center">
            ऑफ़लाइन खोज-सहायक · विधिक सलाह नहीं · उत्तर ज्ञानकोश के लेखों से
          </p>
        </div>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-3">
        {[
          { icon: "lock", t: "100% ऑफ़लाइन", d: "कोई डेटा कहीं नहीं जाता — सारी खोज आपके ब्राउज़र में ही" },
          { icon: "layers", t: "1059 धाराएँ", d: "BNS·BNSS·BSA व विशेष कानूनों के नोट्स से उत्तर" },
          { icon: "phone", t: "तुरंत सहायता", d: "संकट में ज़रूरत हो तो 112 व हेल्पलाइन तुरंत डायल करें" },
        ].map((f) => (
          <div key={f.t} className="card p-3.5 flex items-start gap-2.5">
            <span className="text-[var(--accent)] mt-0.5">
              <Ico n={f.icon} s={18} />
            </span>
            <div>
              <p className="font-bold text-[0.83rem]">{f.t}</p>
              <p className="text-[0.75rem] text-muted mt-0.5 leading-relaxed">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SahayakClient() {
  return (
    <>
      <PageHead
        icon="chat"
        title="ऑफ़लाइन सहायक चैट"
        sub="पूरा ज्ञानकोश आपके ब्राउज़र में — बिना इंटरनेट भी धाराएँ, प्रक्रिया व हेल्पलाइन के उत्तर पाएँ। (यह खोज-सहायक है, AI-चैट नहीं)"
      />
      <Suspense fallback={<div className="wrap py-10 text-muted">लोड हो रहा है…</div>}>
        <ChatInner />
      </Suspense>
    </>
  );
}
