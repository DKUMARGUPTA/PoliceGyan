"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Ico from "@/components/Ico";
import Md from "@/components/Md";
import SearchBox from "@/components/SearchBox";
import { QUESTIONS } from "@/data/questions";
import { HELPLINES } from "@/data/helplines";
import { SECTIONS, IPC_TO_NEW } from "@/data/sections";
import { GLOSSARY } from "@/data/glossary";
import { AMENDMENTS, LAW_FACTS } from "@/data/samvidhan";
import { ask, ensureGranth } from "@/lib/chat-engine";
import type { ChatReply } from "@/lib/chat-engine";

const NEWLAWS = [
  {
    tag: "BNS",
    name: "भारतीय न्याय संहिता",
    old: "IPC 1860 से",
    count: "358 धाराएँ",
    icon: "gavel",
    pts: ["हत्या → धारा 103(1)", "संगठित अपराध → 111", "मॉब लिंचिंग → 103(2)", "झूठा विवाह-वादा → 69"],
  },
  {
    tag: "BNSS",
    name: "भारतीय नागरिक सुरक्षा संहिता",
    old: "CrPC 1973 से",
    count: "531 धाराएँ",
    icon: "shieldCheck",
    pts: ["FIR/ज़ीरो FIR → 173", "अग्रिम ज़मानत → 482", "फॉरेंसिक-अनिवार्यता → 176(3)", "फ़रार-ट्रायल → 356"],
  },
  {
    tag: "BSA",
    name: "भारतीय साक्ष्य अधिनियम",
    old: "Evidence Act 1872 से",
    count: "170 धाराएँ",
    icon: "eye",
    pts: ["मरते समय का कथन → 26", "ई-साक्ष्य → 61-63", "विशेषज्ञ-राय → 39", "पुलिस-कबूल → 23"],
  },
];

const FEATURES = [
  { href: "/prashn", icon: "quiz", t: "विस्तृत प्रश्नोत्तर", d: "FIR से ट्रायल तक — हर पड़ाव का व्यावहारिक उत्तर", n: `${QUESTIONS.length} प्रश्न` },
  { href: "/dhara", icon: "scale", t: "धाराएँ", d: "BNS·BNSS·BSA व विशेष कानून — सज़ा व पुराना मैपिंग सहित", n: `${SECTIONS.length}+ नोट्स` },
  { href: "/dhara?map=convert", icon: "layers", t: "IPC → BNS कन्वर्टर", d: "पुरानी धारा लिखें, नया रूप तुरंत देखें", n: "तुरंत" },
  { href: "/samvidhan", icon: "landmark", t: "संविधान — 106 संशोधन", d: "1951 से 2023 तक हर संशोधन एक पंक्ति में + रोचक तथ्य", n: "नया" },
  { href: "/granth", icon: "book", t: "संविधान ग्रंथ — पूरा पाठ", d: "प्रस्तावना, 26 भाग, 460 अनुच्छेद, 12 अनुसूची — हिंदी शीर्षक + पूर्ण-पाठ खोज", n: "नया" },
  { href: "/shabdkosh", icon: "book", t: "शब्दकोश", d: "पुलिस-कानून के आवश्यक शब्द, सरल अर्थ सहित", n: `${GLOSSARY.length}+ शब्द` },
  { href: "/praroop", icon: "fileText", t: "नमूना प्रारूप", d: "FIR, एरेस्ट-मेमो, पंचनामा… भरने-योग्य व प्रिंट-योग्य", n: "10 प्रारूप" },
  { href: "/quiz", icon: "bulb", t: "अभ्यास क्विज़", d: "तुरंत व्याख्या सहित — परीक्षा-तैयारी हेतु", n: "560 प्रश्न" },
  { href: "/pariksha", icon: "award", t: "परीक्षा केंद्र — 264 सेट", d: "22 विषय × 12 सेट, छोटे+दीर्घ प्रश्न, पास पर प्रमाणपत्र", n: "नया" },
  { href: "/helpline", icon: "phone", t: "हेल्पलाइन", d: "112, 1930, 1091… एक क्लिक में कॉल", n: "आपातकाल" },
  { href: "/adhikar", icon: "userCheck", t: "नागरिक अधिकार", d: "गिरफ़्तारी में अधिकार, न्यायदंश व संविधान", n: "जानें" },
];

const CHIPS = [
  "धारा 302 अब क्या है",
  "FIR कैसे दर्ज करें",
  "ज़मानत के प्रकार",
  "महिला हेल्पलाइन नंबर",
  "साइबर ठगी में पहला क़दम",
  "पंचनामा क्या है",
];

export default function HomeClient() {
  const [conv, setConv] = useState("");
  const [convOut, setConvOut] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [thinking, setThinking] = useState(false);
  const [reply, setReply] = useState<ChatReply | null>(null);
  const [asked, setAsked] = useState("");
  const ansRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  // ग्रंथ-सूचकांक पृष्ठ-लोड पर ही अपने-आप लोड (lazy chunk — home बंडल हल्का)
  useEffect(() => {
    ensureGranth().catch(() => {});
  }, []);

  const convert = (v: string) => {
    setConv(v);
    const num = v.replace(/[^0-9A-Za-z()]/g, "").toUpperCase();
    if (!num) return setConvOut(null);
    const hit = IPC_TO_NEW[num];
    if (!hit) return setConvOut("notfound");
    const s = SECTIONS.find((x) => x.law === hit.law && x.sec === hit.sec);
    setConvOut(s ? `${s.law} ${s.sec} — ${s.title}` : `${hit.law} ${hit.sec}`);
  };

  const askIt = (text?: string) => {
    const query = (text ?? q).trim();
    if (!query || thinking) return;
    setQ(query);
    setAsked(query);
    setReply(null);
    setThinking(true);
    setTimeout(() => {
      setReply(ask(query));
      setThinking(false);
      setTimeout(() => ansRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
    }, 420 + Math.random() * 380);
  };

  const autoGrow = (el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 132) + "px";
  };

  return (
    <div>
      {/* ───────── चैट-प्रथम हीरो — Claude / ChatGPT शैली ───────── */}
      <section className="hero-chat">
        <div className="wrap max-w-[52rem] py-12 md:py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-[0.74rem] font-semibold text-muted">
            <Ico n="heart" s={13} filled className="text-[var(--gold)]" />
            समाज-सेवा · निःशुल्क · ऑफ़लाइन PWA
          </p>

          <h1 className="display mt-6 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.14]">
            क़ानून पर कोई भी सवाल,
            <br />
            <span className="text-[var(--accent)]">तुरंत जवाब पाइए</span>
          </h1>
          <p className="mt-4 text-[0.95rem] md:text-[1.02rem] text-muted max-w-2xl mx-auto leading-relaxed">
            भारत के नए फ़ौजदारी कानूनों — <b className="text-[var(--ink)]">BNS · BNSS · BSA</b> — पर आधारित सम्पूर्ण ज्ञानकोश:
            धाराएँ, प्रक्रिया, अधिकार व हेल्पलाइन। नीचे लिखकर देखिए — जवाब आपके ब्राउज़र में ही खोजा जाता है।
          </p>

          {/* संगीतकार — ChatGPT-शैली इनपुट */}
          <form
            className="composer mt-8 mx-auto max-w-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              askIt();
            }}
          >
            <textarea
              ref={taRef}
              value={q}
              rows={1}
              onChange={(e) => {
                setQ(e.target.value);
                autoGrow(e.target);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  askIt();
                }
              }}
              placeholder="पूछिए — धारा 302 अब क्या है? FIR कैसे दर्ज होती है?…"
              aria-label="पुलिस-क़ानून प्रश्न लिखें"
              className="composer-input"
            />
            <button type="submit" className="composer-send" disabled={!q.trim() || thinking} aria-label="पूछें">
              {thinking ? (
                <span className="composer-dot" aria-label="सोच रहा है">
                  <i className="typing-dot" /><i className="typing-dot" /><i className="typing-dot" />
                </span>
              ) : (
                <Ico n="arrowUp" s={18} strokeWidth={2.4} />
              )}
            </button>
          </form>

          <p className="mt-3 text-[0.72rem] text-muted flex items-center justify-center gap-1.5 flex-wrap">
            <Ico n="shieldCheck" s={13} className="text-[var(--ok)]" />
            100% ऑफ़लाइन — कोई डेटा कहीं नहीं जाता
            <span className="mx-0.5">·</span> अध्ययन-सहायक है, विधिक सलाह नहीं
          </p>

          {/* सुझाव-चिप्स */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {CHIPS.map((c) => (
              <button key={c} onClick={() => askIt(c)} className="chip">
                {c}
              </button>
            ))}
          </div>

          {/* इनलाइन उत्तर */}
          <div ref={ansRef}>
            {thinking && (
              <div className="hero-answer fade-up">
                <div className="msg-bot !bg-[var(--surface)] px-4 py-3 flex items-center gap-2 text-sm text-muted">
                  <span className="composer-dot"><i className="typing-dot" /><i className="typing-dot" /><i className="typing-dot" /></span> ज्ञानकोश में खोज रहा हूँ…
                </div>
              </div>
            )}
            {reply && !thinking && (
              <div className="hero-answer fade-up">
                <div className="flex justify-end">
                  <div className="msg-user px-3.5 py-2.5 max-w-[85%]">
                    <p className="text-[0.9rem] font-medium">{asked}</p>
                  </div>
                </div>
                <div className="msg-bot !bg-[var(--surface)] px-4 py-4 text-left">
                  <Md text={reply.reply} className="!text-[0.88rem]" />
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3">
                    {reply.sources.map((s) => (
                      <Link key={s.href + s.label} href={s.href} className="chip !text-[0.74rem]">
                        <Ico n="arrowRight" s={11} /> {s.label}
                      </Link>
                    ))}
                    <Link href="/sahayak" className="chip chip-on !text-[0.74rem]">
                      <Ico n="chat" s={11} /> सहायक में जारी रखें
                    </Link>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {reply.suggestions.map((s) => (
                    <button key={s} onClick={() => askIt(s)} className="chip">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* आँकड़े-पट्टी */}
        <div className="border-t border-[var(--line)] bg-[var(--surface)]">
          <div className="wrap py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ["1059", "तीनों संहिताओं में कुल धाराएँ"],
              [`${SECTIONS.length}+`, "इस ज्ञानकोश में धारा-नोट्स"],
              [`${AMENDMENTS.length}`, "संविधान संशोधन — सरल कथा"],
              [`${QUESTIONS.length}`, "विस्तृत प्रश्नोत्तर"],
            ].map(([v, k]) => (
              <div key={k} className="text-center md:text-start">
                <p className="serif text-2xl md:text-3xl text-[var(--accent)]">{v}</p>
                <p className="text-muted text-[0.72rem] mt-0.5">{k}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        {/* ───────── नए कानून ───────── */}
        <section className="py-12">
          <div className="flex items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="display text-2xl md:text-[1.9rem]">नए फ़ौजदारी कानून — एक नज़र में</h2>
              <p className="text-sm text-muted mt-1">1 जुलाई 2024 से पूरे भारत में लागू</p>
            </div>
            <Link href="/dhara" className="btn hidden sm:inline-flex">
              सभी धाराएँ <Ico n="arrowRight" s={15} />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {NEWLAWS.map((n) => (
              <article key={n.tag} className="card card-lift p-5">
                <div className="flex items-center justify-between">
                  <span className={`law law-${n.tag}`}>{n.tag}</span>
                  <span className="text-[0.7rem] text-muted">{n.old}</span>
                </div>
                <h3 className="serif text-[1.15rem] mt-3 leading-snug">{n.name}</h3>
                <p className="text-[0.72rem] text-muted mt-1">{n.count}</p>
                <ul className="mt-4 space-y-1.5 text-[0.84rem]">
                  {n.pts.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <Ico n="check" s={14} className="text-[var(--accent)] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={`/dhara?q=${n.tag}`} className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-[var(--accent)] hover:underline">
                  {n.tag} की धाराएँ देखें <Ico n="arrowRight" s={13} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ───────── IPC कन्वर्टर ───────── */}
        <section className="pb-12">
          <div className="card p-6 md:p-8 bg-gradient-to-br from-[var(--accent-soft)] to-transparent relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-[var(--accent)]/10 blur-2xl" />
            <div className="grid md:grid-cols-2 gap-6 items-center relative">
              <div>
                <h2 className="display text-xl md:text-2xl flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)] text-white">
                    <Ico n="layers" s={20} />
                  </span>
                  IPC → BNS कन्वर्टर
                </h2>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  पुरानी धारा भूल गए? कोई बात नहीं — संख्या लिखिए और तुरंत देखिए वह धारा अब किस नए कानून में क्या रूप ले चुकी है।
                </p>
              </div>
              <div>
                <div className="relative">
                  <input
                    value={conv}
                    onChange={(e) => convert(e.target.value)}
                    placeholder="IPC धारा संख्या — जैसे 302, 420, 376…"
                    className="input !py-3 !text-[0.95rem] !pl-12"
                    inputMode="numeric"
                    aria-label="IPC धारा संख्या"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted font-bold text-sm">IPC</span>
                </div>
                {convOut === "notfound" && (
                  <p className="mt-2.5 text-[0.82rem] text-[var(--warn)] flex items-center gap-1.5">
                    <Ico n="info" s={14} /> यह संख्या मुख्य संग्रह में नहीं है — धाराएँ पृष्ठ पर पूरी सूची देखें।
                  </p>
                )}
                {convOut && convOut !== "notfound" && (
                  <div className="mt-2.5 rounded-xl bg-[var(--surface)] border border-[var(--accent)] p-3.5 fade-up">
                    <p className="text-[0.72rem] text-muted">अब यह धारा है →</p>
                    <p className="font-extrabold text-[var(--accent)] mt-0.5">{convOut}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── सुविधाएँ ───────── */}
        <section className="pb-12">
          <h2 className="display text-2xl md:text-[1.9rem] text-center">ज्ञानकोश के ख़ाने</h2>
          <p className="text-sm text-muted text-center mt-1">सब कुछ निःशुल्क — अध्ययन से नागरिक-सहायता तक</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Link key={f.href} href={f.href} className="card card-lift p-5 group">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                    <Ico n={f.icon} s={21} />
                  </span>
                  <span className="text-[0.66rem] font-bold text-muted bg-[var(--surface-2)] rounded-md px-2 py-1">{f.n}</span>
                </div>
                <h3 className="font-extrabold text-[0.98rem] mt-3.5 group-hover:text-[var(--accent)] transition-colors">{f.t}</h3>
                <p className="text-[0.83rem] text-muted mt-1.5 leading-relaxed">{f.d}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ───────── संविधान + रोचक तथ्य ───────── */}
        <section className="pb-12">
          <div className="grid lg:grid-cols-3 gap-4">
            <Link href="/samvidhan" className="card card-lift p-6 lg:col-span-1 group bg-gradient-to-br from-[var(--accent-soft)] to-transparent">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)] text-white">
                <Ico n="landmark" s={24} />
              </span>
              <h3 className="display text-lg mt-4">संविधान — 106 संशोधनों की सरल कथा</h3>
              <p className="text-[0.86rem] text-muted mt-1.5 leading-relaxed">
                पहले संशोधन (1951) से नारी शक्ति वंदन (2023) तक — हर संशोधन एक पंक्ति में, दशक-फ़िल्टर व खोज सहित। परीक्षा-दृष्टि से महत्वपूर्ण संशोधन चिह्नित।
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 font-bold text-sm text-[var(--accent)]">
                टाइमलाइन देखें <Ico n="arrowRight" s={14} />
              </p>
            </Link>
            <div className="lg:col-span-2">
              <h3 className="display text-lg mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--warn-soft)] text-[var(--warn)]">
                  <Ico n="bulb" s={16} />
                </span>
                क्या आप जानते हैं?
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {LAW_FACTS.slice(0, 4).map((f) => (
                  <article key={f.t} className="card p-4">
                    <h4 className="font-bold text-[0.88rem] leading-snug">{f.t}</h4>
                    <p className="text-[0.78rem] text-muted mt-1.5 leading-relaxed">{f.d}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── हेल्पलाइन पट्टी ───────── */}
        <section className="pb-12">
          <div className="card p-6" style={{ background: "linear-gradient(135deg, #2c3f49, #1d2f39)" }}>
            <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Ico n="phone" s={19} className="text-[var(--gold)]" /> आपातकाल में — एक क्लिक, एक कॉल
              </h2>
              <Link href="/helpline" className="btn-ghost-light btn !py-1.5 !px-3.5 !text-[0.8rem]">
                सभी हेल्पलाइन <Ico n="arrowRight" s={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {HELPLINES.filter((h) => h.urgent)
                .slice(0, 6)
                .map((h) => (
                  <a key={h.num} href={`tel:${h.num.replace(/\D/g, "")}`} className="rounded-xl bg-white/10 border border-white/15 p-3 hover:bg-white/20 transition-colors text-center">
                    <p className="text-white font-extrabold text-lg">{h.num}</p>
                    <p className="text-white/60 text-[0.66rem] mt-0.5 leading-tight">{h.name.split("(")[0]}</p>
                  </a>
                ))}
            </div>
          </div>
        </section>

        {/* ───────── प्रश्न पूर्वावलोकन ───────── */}
        <section className="pb-12">
          <div className="flex items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="display text-2xl md:text-[1.9rem]">प्रश्नोत्तर से</h2>
              <p className="text-sm text-muted mt-1">सबसे पूछे जाने वाले विषय</p>
            </div>
            <Link href="/prashn" className="btn hidden sm:inline-flex">
              सभी {QUESTIONS.length} प्रश्न <Ico n="arrowRight" s={15} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["q01", "q02", "q09", "q14", "q22", "q30"].map((id) => {
              const x = QUESTIONS.find((qq) => qq.id === id)!;
              return (
                <Link key={id} href={`/prashn?q=${encodeURIComponent(x.q)}`} className="card card-lift p-4 group">
                  <span className="law law-old">{x.cat}</span>
                  <h3 className="font-bold text-[0.93rem] leading-snug mt-2.5 group-hover:text-[var(--accent)] transition-colors">{x.q}</h3>
                  <p className="text-[0.8rem] text-muted mt-1.5 leading-relaxed">{x.short}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ───────── अंतिम CTA ───────── */}
        <section className="pb-14">
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/sahayak" className="card card-lift p-6 group bg-gradient-to-br from-[var(--accent-soft)] to-transparent">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)] text-white">
                <Ico n="chat" s={24} />
              </span>
              <h3 className="font-extrabold text-lg mt-4">चैट से पूछिए — बिना इंटरनेट</h3>
              <p className="text-[0.86rem] text-muted mt-1.5 leading-relaxed">
                धाराएँ, प्रक्रिया व हेल्पलाइन — तुरंत उत्तर व स्रोत-लिंक सहित। आपका डेटा कहीं नहीं जाता।
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 font-bold text-sm text-[var(--accent)]">
                चैट खोलें <Ico n="arrowRight" s={14} />
              </p>
            </Link>
            <Link href="/quiz" className="card card-lift p-6 group">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--warn-soft)] text-[var(--warn)]">
                <Ico n="bulb" s={24} />
              </span>
              <h3 className="font-extrabold text-lg mt-4">क्विज़ से परखिए अपनी तैयारी</h3>
              <p className="text-[0.86rem] text-muted mt-1.5 leading-relaxed">
                60 प्रश्नों के रैंडम-भंडार व 25 थीम-सेट्स (500 प्रश्न) से हर बार नया सेट — तुरंत उत्तर-व्याख्या और स्कोर के साथ।
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 font-bold text-sm text-[var(--accent)]">
                क्विज़ खेलें <Ico n="arrowRight" s={14} />
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
