"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ask, type ChatReply, type Source } from "@/lib/chat-engine";

interface Msg {
  role: "user" | "bot";
  text: string;
  sources?: Source[];
  chips?: string[];
}

const WELCOME: Msg = {
  role: "bot",
  text: "नमस्ते! 🙏 मैं **ऑफ़लाइन सहायक** हूँ — पुलिस अनुसंधान के 30 प्रश्नोत्तर, 70+ धाराएँ एवं शब्दावली मेरे ज्ञानकोश में बंडल हैं। इंटरनेट के बिना भी काम करता हूँ।\n\nकुछ भी पूछिए — नीचे सुझाव या अपना प्रश्न लिखें।",
  chips: ["FIR कैसे दर्ज करते हैं?", "महिला की गिरफ्तारी के नियम", "IPC 302 की नई धारा", "Chain of Custody क्या है?"],
};

const STORE_KEY = "ps_chat_history_v1";

/** **bold** व *italic* को HTML में बदलना */
function fmt(t: string): string {
  return t
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\*(.+?)\*/g, "<i>$1</i>")
    .replace(/\n/g, "<br/>");
}

export default function ChatPage() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      setMsgs(saved ? JSON.parse(saved) : [WELCOME]);
    } catch {
      setMsgs([WELCOME]);
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing]);

  function save(next: Msg[]) {
    setMsgs(next);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(next.slice(-30))); } catch {}
  }

  function send(text: string) {
    const q = text.trim();
    if (!q || typing) return;
    const userMsg: Msg = { role: "user", text: q };
    const next = [...msgs, userMsg];
    save(next);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      let r: ChatReply;
      try { r = ask(q); } catch { r = { text: "क्षमा करें — उत्तर तैयार नहीं हो सका। दूसरे शब्दों में पूछें।", sources: [], chips: [] }; }
      save([...next, { role: "bot", text: r.text, sources: r.sources, chips: r.chips }]);
      setTyping(false);
    }, 350);
  }

  function clearChat() {
    save([WELCOME]);
  }

  return (
    <div className="container-page py-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="section-title">ऑफ़लाइन सहायक चैट</h1>
            <div className="divider mt-3" />
            <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-brand-muted">
              <span className="inline-flex h-2 w-2 rounded-full bg-green-500" />
              डिवाइस-स्थानीय ज्ञानकोश पर चल रहा है — कोई डेटा बाहर नहीं जाता
            </p>
          </div>
          <button onClick={clearChat} className="btn-ghost shrink-0 !px-3 !py-1.5 text-[12px]">
            नई बातचीत
          </button>
        </div>

        <div className="card mt-6 flex flex-col overflow-hidden">
          {/* संदेश क्षेत्र */}
          <div className="min-h-[420px] space-y-4 bg-brand-bg px-4 py-5 sm:px-6">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] ${m.role === "user" ? "order-1" : ""}`}>
                  <div
                    className={
                      m.role === "user"
                        ? "rounded-2xl rounded-br-sm bg-brand-accent px-4 py-2.5 text-[14px] leading-relaxed text-white"
                        : "rounded-2xl rounded-bl-sm border border-brand-line bg-white px-4 py-3 text-[14px] leading-[1.75] text-brand-ink chat-text"
                    }
                    dangerouslySetInnerHTML={{ __html: fmt(m.text) }}
                  />
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-2 space-y-1.5">
                      {m.sources.map((s, j) => (
                        <Link
                          key={j}
                          href={s.href}
                          className="flex items-center gap-2 rounded-lg border border-brand-line bg-white px-3 py-2 text-[12.5px] font-semibold text-brand-mid transition hover:border-brand-accent hover:text-brand-accent"
                        >
                          <span className="rounded bg-brand-accent/10 px-1.5 py-0.5 text-[10px] font-extrabold text-brand-accent shrink-0">
                            {s.kind}
                          </span>
                          <span className="truncate">{s.title}</span>
                          <span className="ml-auto shrink-0">→</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {m.chips && m.chips.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.chips.map((c) => (
                        <button key={c} onClick={() => send(c)} className="chip">{c}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-brand-line bg-white px-4 py-3">
                  <span className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* इनपुट */}
          <div className="border-t border-brand-line bg-white px-4 py-3">
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="अपना प्रश्न लिखें… (जैसे: धारा 173, FIR प्रारूप, IPC 420)"
                className="input"
              />
              <button type="submit" disabled={!input.trim() || typing} className="btn-primary shrink-0 disabled:opacity-40">
                भेजें
              </button>
            </form>
            <p className="mt-2 text-[11px] leading-relaxed text-brand-muted">
              ⚠️ यह सहायक बंडल किए गए ज्ञानकोश से उत्तर देता है — वास्तविक कार्रवाई से पहले आधिकारिक ग्रंथ से सत्यापित करें।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
