import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config";
import { PageHead } from "@/components/Blocks";
import Ico from "@/components/Ico";
import { SECTIONS, IPC_TO_NEW } from "@/data/sections";
import { QUESTIONS } from "@/data/questions";
import { GLOSSARY } from "@/data/glossary";
import { AMENDMENTS } from "@/data/samvidhan";

export const metadata: Metadata = {
  title: "हमारे बारे में — समाज-सेवा परियोजना",
  description:
    "PoliceGyan क्यों बना, किसके लिए है और डेटा कहाँ से आता है — भारत के नए फ़ौजदारी कानूनों पर निःशुल्क हिंदी ज्ञानकोश की पूरी जानकारी, विश्वसनीयता और स्रोत।",
  keywords: "PoliceGyan about, पुलिस ज्ञान के बारे में, समाज सेवा कानून शिक्षा, free legal education hindi",
  alternates: { canonical: "/parichay" },
  openGraph: {
    title: "हमारे बारे में — समाज-सेवा परियोजना",
    description: "भारत के नए फ़ौजदारी कानूनों पर निःशुल्क हिंदी ज्ञानकोश — मिशन, स्रोत और विश्वसनीयता।",
    url: "/parichay",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
};

const SOURCES = [
  { t: "India Code (विधि एवं न्याय मंत्रालय)", d: "BNS · BNSS · BSA व संविधान के आधिकारिक पाठ — dharaon ki मूल भाषा यहीं से मिलाई गई।", href: "https://www.indiacode.nic.in" },
  { t: "BPRD (गृह मंत्रालय) हैंडबुक", d: "अन्वेषण-प्रक्रिया (Investigation) के मानक संदर्भ — पुलिस-प्रशिक्षण की आधिकारिक सामग्री।", href: "https://bprd.nic.in" },
  { t: "PRS India", d: "विधेयकों के विश्लेषण व संसदीय प्रक्रिया के संदर्भ।", href: "https://prsindia.org" },
  { t: "Leanvidhan", d: "संविधान के 106 संशोधनों का कोड-स्तरीय विश्लेषण (Apache 2.0) — संशोधन-सार व रोचक तथ्य इसी से अनुकूलित।", href: "https://leanvidhan.kuber.studio" },
  { t: "सर्वोच्च न्यायालय के निर्णय", d: "डी.के. बसु, ललिता कुमारी, अर्नेश कुमार, प्रकाश सिंह आदि न्यायदंश सार्वजनिक रिपोर्टों से।", href: "https://www.indiacode.nic.in" },
];

const AUDIENCE = [
  { icon: "userCheck", t: "आम नागरिक", d: "FIR कैसे दर्ज होती है, गिरफ़्तारी में क्या अधिकार हैं, हेल्पलाइन कौन-सी — सब कुछ सरल हिंदी में।" },
  { icon: "quiz", t: "परीक्षार्थी", d: "पुलिस भर्ती, UP-SSC, GK व विधि-प्रतियोगिताओं हेतु धाराएँ, क्विज़ व संशोधन एक जगह।" },
  { icon: "shieldCheck", t: "पुलिस कर्मी व ट्रेनी", d: "अन्वेषण-प्रक्रिया, प्रारूप (forms) व नए कानूनों का तुरंत संदर्भ — थाने में काम आने वाला ढाँचा।" },
  { icon: "scale", t: "विधि-छात्र व शिक्षक", d: "IPC→BNS मैपिंग, धाराओं का मूल पाठ व न्यायदंश — पढ़ाने-समझाने के लिए संदर्भ सामग्री।" },
];

export default function ParichayPage() {
  return (
    <div>
      <PageHead
        icon="heart"
        title="हमारे बारे में"
        sub="PoliceGyan — पुलिस व क़ानून की जानकारी को हर भारतीय तक सरल हिंदी में पहुँचाने का एक निःशुल्क प्रयास।"
      />

      <div className="wrap py-10 max-w-4xl">
        {/* मिशन */}
        <section className="card p-6 md:p-8">
          <h2 className="display text-2xl mb-3">हमारा मिशन</h2>
          <p className="text-[0.95rem] leading-[1.8] text-[var(--ink-soft)]">
            1 जुलाई 2024 से भारत के फ़ौजदारी कानून पूरी तरह बदल गए — 163 साल पुरानी IPC की जगह <b>भारतीय न्याय संहिता (BNS)</b>,
            CrPC की जगह <b>BNSS</b> और साक्ष्य अधिनियम की जगह <b>BSA</b> आ गए। लेकिन दिक़्क़त यह रही कि सही, सरल और सत्यापित हिंदी
            जानकारी एक जगह नहीं मिलती — इंटरनेट पर अधूरे, ग़लत धारा-नंबर व पुरानी जानकारी भरी पड़ी है।
          </p>
          <p className="text-[0.95rem] leading-[1.8] text-[var(--ink-soft)] mt-3">
            PoliceGyan इसी कमी को भरने के लिए बना — एक <b>समाज-सेवा परियोजना</b>, जिसमें हर धारा-नंबर आधिकारिक स्रोतों से
            सत्यापित करके ही लिखा गया है। न कोई फ़ीस, न विज्ञापन-प्रथम अटकलें — बस शुद्ध जानकारी।
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              [`${SECTIONS.length}+`, "धारा-नोट्स"],
              [`${Object.keys(IPC_TO_NEW).length}+`, "IPC→नया मैपिंग"],
              [`${QUESTIONS.length}`, "विस्तृत प्रश्नोत्तर"],
              [`${AMENDMENTS.length}`, "संविधान संशोधन"],
            ].map(([v, k]) => (
              <div key={k} className="rounded-xl bg-[var(--surface-2)] p-3 text-center">
                <p className="serif text-2xl text-[var(--accent)]">{v}</p>
                <p className="text-[0.7rem] text-muted mt-0.5">{k}</p>
              </div>
            ))}
          </div>
        </section>

        {/* किसके लिए */}
        <section className="mt-8">
          <h2 className="display text-2xl mb-4">यह किसके लिए है?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {AUDIENCE.map((a) => (
              <article key={a.t} className="card card-lift p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Ico n={a.icon} s={20} />
                </span>
                <h3 className="font-extrabold text-[0.98rem] mt-3">{a.t}</h3>
                <p className="text-[0.84rem] text-muted mt-1.5 leading-relaxed">{a.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* स्रोत व विश्वसनीयता */}
        <section className="mt-8">
          <h2 className="display text-2xl mb-2">हमारे स्रोत — जानकारी कहाँ से आती है</h2>
          <p className="text-sm text-muted mb-4">
            हर धारा, तथ्य व न्यायदंश आधिकारिक/प्राथमिक स्रोतों से मिलाकर लिखा गया है। पाया गया कोई भी विसंगति सुधार की जाती है।
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {SOURCES.map((s) => (
              <article key={s.t} className="card p-4">
                <h3 className="font-bold text-[0.9rem]">{s.t}</h3>
                <p className="text-[0.8rem] text-muted mt-1.5 leading-relaxed">{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* स्वतंत्रता व अखंडता */}
        <section className="mt-8">
          <h2 className="display text-2xl mb-4">हमारे सिद्धांत</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: "shieldCheck", t: "100% निःशुल्क", d: "कोई फ़ीस, लॉगिन या पैसा नहीं — ज्ञान मुफ़्त है और रहेगा।" },
              { icon: "heart", t: "समाज-सेवा", d: "यह व्यावसायिक उपक्रम नहीं — जन-कल्याण हेतु बनाई गई वेबसाइट है।" },
              { icon: "scale", t: "ग़लत सूचना के विरुद्ध", d: "ग़लत धारा-नंबर पर भी हम स्रोत से सत्यापन करते हैं — अटकल नहीं।" },
            ].map((p) => (
              <article key={p.t} className="card p-5 text-center">
                <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-[var(--ok-soft)] text-[var(--ok)]">
                  <Ico n={p.icon} s={20} />
                </span>
                <h3 className="font-extrabold text-[0.95rem] mt-2.5">{p.t}</h3>
                <p className="text-[0.8rem] text-muted mt-1.5 leading-relaxed">{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 card p-6 bg-gradient-to-br from-[var(--accent-soft)] to-transparent">
          <h2 className="display text-xl">आगे का रास्ता</h2>
          <p className="text-[0.9rem] text-muted mt-2 leading-relaxed">
            हम लगातार सामग्री बढ़ा रहे हैं — और क़ानून, BNSS-BNS के नए नियम व राज्य-विशेष जानकारी जोड़ने की योजना पर काम चल रहा है।
            कोई सुझाव हो या त्रुटि दिखे तो <Link href="/sampark" className="text-[var(--accent)] font-bold hover:underline">संपर्क पृष्ठ</Link> से बताइए।
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/prashn" className="btn">प्रश्नोत्तर देखें <Ico n="arrowRight" s={15} /></Link>
            <Link href="/sampark" className="btn !bg-[var(--surface-2)] !text-[var(--ink)]">संपर्क करें</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
