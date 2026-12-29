"use client";

import Link from "next/link";
import { useState } from "react";
import Ico from "@/components/Ico";
import SearchBox from "@/components/SearchBox";
import { QUESTIONS } from "@/data/questions";
import { HELPLINES } from "@/data/helplines";
import { SECTIONS, IPC_TO_NEW, LAWS } from "@/data/sections";
import { GLOSSARY } from "@/data/glossary";
import { SITE } from "@/config";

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
    pts: ["डाईंग डिक्लेरेशन → 24", "ई-साक्ष्य → 61-63", "विशेषज्ञ-राय → 39", "पुलिस-कबूल → 23"],
  },
];

const FEATURES = [
  { href: "/prashn", icon: "quiz", t: "30 विस्तृत प्रश्नोत्तर", d: "FIR से ट्रायल तक — हर पड़ाव का व्यावहारिक उत्तर", n: `${QUESTIONS.length} प्रश्न` },
  { href: "/dhara", icon: "scale", t: "धाराएँ", d: "BNS·BNSS·BSA व विशेष कानून — सज़ा व पुराना मैपिंग सहित", n: `${SECTIONS.length}+ नोट्स` },
  { href: "/dhara?map=convert", icon: "layers", t: "IPC → BNS कन्वर्टर", d: "पुरानी धारा लिखें, नया रूप तुरंत देखें", n: "तुरंत" },
  { href: "/shabdkosh", icon: "book", t: "शब्दकोश", d: "पुलिस-कानून के आवश्यक शब्द, सरल अर्थ सहित", n: `${GLOSSARY.length}+ शब्द` },
  { href: "/praroop", icon: "fileText", t: "नमूना प्रारूप", d: "FIR, एरेस्ट-मेमो, पंचनामा… भरने-योग्य व प्रिंट-योग्य", n: "10 प्रारूप" },
  { href: "/quiz", icon: "bulb", t: "अभ्यास क्विज़", d: "तुरंत व्याख्या सहित — परीक्षा-तैयारी हेतु", n: "40 प्रश्न" },
  { href: "/sahayak", icon: "chat", t: "ऑफ़लाइन चैट", d: "बिना इंटरनेट धाराएँ व प्रक्रिया पूछें", n: "निःशुल्क" },
  { href: "/helpline", icon: "phone", t: "हेल्पलाइन", d: "112, 1930, 1091… एक क्लिक में कॉल", n: "आपातकाल" },
  { href: "/adhikar", icon: "userCheck", t: "नागरिक अधिकार", d: "गिरफ़्तारी में अधिकार, न्यायदंश व संविधान", n: "जानें" },
];

export default function Home() {
  const [conv, setConv] = useState("");
  const [convOut, setConvOut] = useState<string | null>(null);

  const convert = (v: string) => {
    setConv(v);
    const num = v.replace(/[^0-9A-Za-z()]/g, "").toUpperCase();
    if (!num) return setConvOut(null);
    const hit = IPC_TO_NEW[num];
    if (!hit) return setConvOut("notfound");
    const s = SECTIONS.find((x) => x.law === hit.law && x.sec === hit.sec);
    setConvOut(s ? `${s.law} ${s.sec} — ${s.title}` : `${hit.law} ${hit.sec}`);
  };

  return (
    <div>
      {/* ───────── हीरो ───────── */}
      <section className="hero">
        <div className="wrap hero-inner py-12 md:py-20 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-[0.78rem] font-semibold text-white/90">
              <Ico n="heart" s={13} filled className="text-[#e0b64a]" />
              समाज सेवा · निःशुल्क · सभी के लिए
            </p>
            <h1 className="mt-4 text-4xl md:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight">
              पुलिस-क़ानून का
              <br />
              <span className="bg-gradient-to-r from-[#8fc3dd] to-[#3290bf] bg-clip-text text-transparent">सम्पूर्ण ज्ञानकोश</span>
            </h1>
            <p className="mt-4 text-white/75 text-[0.98rem] leading-relaxed max-w-xl">
              भारत के नए फ़ौजदारी कानून — <b className="text-white">BNS · BNSS · BSA</b> — पर आधारित अध्ययन-सामग्री:{" "}
              {SECTIONS.length}+ धारा-नोट्स, {QUESTIONS.length} विस्तृत प्रश्नोत्तर, {GLOSSARY.length}+ शब्दों का कोश, नमूना
              प्रारूप, क्विज़ और ऑफ़लाइन सहायक चैट।
            </p>

            <div className="mt-6 max-w-xl">
              <SearchBox big />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {["धारा 302", "ज़मानत", "FIR", "साइबर ठगी", "पंचनामा"].map((t) => (
                <a key={t} href={`/dhara?q=${encodeURIComponent(t)}`} className="btn-ghost-light btn !py-1.5 !px-3.5 !text-[0.8rem] !rounded-full">
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* ढाल कार्ड */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-[#3290bf]/20 blur-3xl" />
              <div className="relative w-72 h-72 rounded-3xl bg-white/8 border border-white/15 backdrop-blur-xl p-8 flex flex-col items-center justify-center gap-4">
                <span className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-[#3290bf] to-[#1c5a7d] text-white shadow-2xl shadow-[#3290bf]/40">
                  <Ico n="shieldCheck" s={52} strokeWidth={1.6} />
                </span>
                <p className="text-white font-extrabold text-lg tracking-tight">{SITE.name}</p>
                <p className="text-white/60 text-xs text-center leading-relaxed">
                  1 जुलाई 2024 से
                  <br />
                  भारत के नए फ़ौजदारी कानून
                </p>
                <div className="grid grid-cols-3 gap-2 w-full mt-1">
                  {NEWLAWS.map((n) => (
                    <div key={n.tag} className="rounded-xl bg-white/10 border border-white/10 py-2 text-center">
                      <p className="text-white font-extrabold text-sm">{n.tag}</p>
                      <p className="text-white/50 text-[0.6rem] mt-0.5">धाराएँ</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* आँकड़े */}
        <div className="border-t border-white/10 bg-black/15">
          <div className="wrap py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ["1059", "तीनों संहिताओं में कुल धाराएँ"],
              [`${SECTIONS.length}+`, "इस ज्ञानकोश में धारा-नोट्स"],
              [`${QUESTIONS.length}`, "विस्तृत प्रश्नोत्तर"],
              ["100%", "निःशुल्क · ऑफ़लाइन PWA"],
            ].map(([v, k]) => (
              <div key={k} className="text-center md:text-start">
                <p className="text-2xl md:text-3xl font-extrabold text-white">{v}</p>
                <p className="text-white/55 text-[0.72rem] mt-0.5">{k}</p>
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
              <h2 className="text-2xl font-extrabold tracking-tight">नए फ़ौजदारी कानून — एक नज़र में</h2>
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
                <h3 className="font-extrabold text-[1.05rem] mt-3 leading-snug">{n.name}</h3>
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
                <h2 className="text-xl md:text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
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
          <h2 className="text-2xl font-extrabold tracking-tight text-center">ज्ञानकोश के ख़ाने</h2>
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

        {/* ───────── हेल्पलाइन पट्टी ───────── */}
        <section className="pb-12">
          <div className="card p-6" style={{ background: "linear-gradient(135deg, #2c3f49, #1d2f39)" }}>
            <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Ico n="phone" s={19} className="text-[#e0b64a]" /> आपातकाल में — एक क्लिक, एक कॉल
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
              <h2 className="text-2xl font-extrabold tracking-tight">प्रश्नोत्तर से</h2>
              <p className="text-sm text-muted mt-1">सबसे पूछे जाने वाले विषय</p>
            </div>
            <Link href="/prashn" className="btn hidden sm:inline-flex">
              सभी {QUESTIONS.length} प्रश्न <Ico n="arrowRight" s={15} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["q01", "q02", "q09", "q14", "q22", "q30"].map((id) => {
              const x = QUESTIONS.find((q) => q.id === id)!;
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
                40 प्रश्नों के भंडार से हर बार नया सेट — तुरंत उत्तर-व्याख्या और स्कोर के साथ।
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
