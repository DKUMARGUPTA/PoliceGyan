"use client";

import { useState } from "react";
import Ico from "@/components/Ico";
import { PageHead, Alert } from "@/components/Blocks";
import { HELPLINES, HELPLINE_CATS, ONLINE_LINKS } from "@/data/helplines";

export default function HelplineClient() {
  const [cat, setCat] = useState("सभी");
  const list = cat === "सभी" ? HELPLINES : HELPLINES.filter((h) => h.cat === cat);

  return (
    <>
      <PageHead
        icon="phone"
        title="हेल्पलाइन व आपातकालीन संपर्क"
        sub="संकट के समय सही नंबर — एक क्लिक में कॉल। सभी नंबर भारत सरकार/अधिसूचित स्रोतों से।"
      >
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {["सभी", ...HELPLINE_CATS].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : ""}`}>
              {c}
            </button>
          ))}
        </div>
      </PageHead>

      <div className="wrap py-8">
        <Alert tone="danger" title="जान-माल के ख़तरे में पहले 112">
          पुलिस · अग्निशमन · एम्बुलेंस — तीनों के लिए एक ही नंबर <b>112</b> (मुफ़्त, 24×7)। यदि आप बोल नहीं सकते तो भी कॉल छोड़ दें — लोकेशन का पता लगाने की कोशिश की जाती है।
        </Alert>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((h) => (
            <article
              key={h.num}
              className="card card-lift p-5 flex flex-col gap-2 relative overflow-hidden"
            >
              {h.urgent && (
                <span className="absolute right-0 top-0 bg-[var(--danger)] text-white text-[0.62rem] font-bold px-2 py-1 rounded-bl-lg">
                  24×7 आपात
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Ico n={h.cat === "साइबर" ? "banknote" : h.cat === "महिला व बाल" ? "heart" : "phone"} s={22} />
                </span>
                <p className="text-2xl font-extrabold tracking-tight text-[var(--accent)]">{h.num}</p>
              </div>
              <h2 className="font-bold text-[0.95rem] leading-snug">{h.name}</h2>
              <p className="text-[0.83rem] leading-relaxed text-muted flex-1">{h.desc}</p>
              <div className="flex gap-2 mt-1">
                <a href={`tel:${h.num.replace(/\D/g, "")}`} className="btn btn-primary !py-2 !px-4 text-sm flex-1">
                  <Ico n="phone" s={15} /> अभी कॉल करें
                </a>
                {h.link && (
                  <a href={h.link} target="_blank" rel="noopener noreferrer" className="btn !py-2 !px-4 text-sm">
                    <Ico n="external" s={15} /> {h.linkLabel?.split(" ")[0] ?? "पोर्टल"}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-12 text-lg font-extrabold flex items-center gap-2">
          <Ico n="external" s={19} className="text-[var(--accent)]" /> ऑनलाइन शिकायत व सेवा पोर्टल
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ONLINE_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-lift p-4 flex items-start gap-3 group"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Ico n="external" s={18} />
              </span>
              <span>
                <span className="font-bold text-[0.92rem] group-hover:text-[var(--accent)]">{l.label}</span>
                <span className="block text-[0.8rem] text-muted mt-1 leading-relaxed">{l.desc}</span>
              </span>
            </a>
          ))}
        </div>

        <Alert tone="info" title="सूचना">
          हेल्पलाइन नंबर समय-समय पर बदल/जोड़े जाते हैं। किसी नंबर पर सुधार अपेक्षित हो तो संबंधित विभाग की आधिकारिक वेबसाइट से पुष्टि करें।
        </Alert>
      </div>
    </>
  );
}
