import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { SITE } from "@/config";

const FEATURES = [
  {
    href: "/questions",
    icon: "M8 10h8M8 14h5M21 12a9 9 0 1 1-4-7.5",
    title: "30 विस्तृत प्रश्नोत्तरी",
    desc: "15 लघु + 15 दीर्घ उत्तरीय — परिभाषा, कानूनी प्रावधान, Step-by-Step प्रक्रिया, उदाहरण एवं निष्कर्ष सहित",
  },
  {
    href: "/sections",
    icon: "M4 4h16v16H4zM8 8h8M8 12h8M8 16h4",
    title: "70+ कानूनी धाराएँ",
    desc: "BNSS, BNS, BSA, MV Act एवं IT Act की प्रमुख धाराएँ — पुराने IPC/CrPC से मैपिंग सहित",
  },
  {
    href: "/chat",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    title: "ऑफ़लाइन सहायक चैट",
    desc: "बिना इंटरनेट काम करने वाली चैट — पूछिए धारा, प्रक्रिया या कोई भी अनुसंधान-प्रश्न, तुरंत उत्तर पाएँ",
  },
  {
    href: "/formats",
    icon: "M6 2h9l5 5v15H6zM15 2v5h5",
    title: "नमूना प्रारूप",
    desc: "FIR (BNSS 173), जब्ती सूची एवं निरोधात्मक कार्रवाई (BNSS 126) के वास्तविक दस्तावेज-शैली प्रारूप",
  },
  {
    href: "/quiz",
    icon: "M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 7.7l5.4-.8z",
    title: "अभ्यास क्विज़",
    desc: "तैयारी जाँचने हेतु बहुविकल्पीय प्रश्न — स्कोर एवं उत्तर का कानूनी आधार तुरंत देखें",
  },
  {
    href: "/glossary",
    icon: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM9 7h6M9 11h6",
    title: "शब्दावली",
    desc: "FIR से Modus Operandi तक — पुलिस कार्यप्रणाली के महत्वपूर्ण पारिभाषिक शब्दों का सरल हिंदी अर्थ",
  },
];

const STATS = [
  { n: "30", l: "विस्तृत प्रश्नोत्तर" },
  { n: "70+", l: "कानूनी धाराएँ" },
  { n: "34", l: "शब्दावली शब्द" },
  { n: "100%", l: "ऑफ़लाइन सहायक" },
];

export default function Home() {
  return (
    <>
      {/* हीरो */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-brand to-brand-mid text-white">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute top-16 -right-10 h-52 w-52 rounded-full border border-white/10" />
        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-brand-accent to-transparent" />
        <div className="container-page relative py-16 sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-accentl/40 bg-white/5 px-4 py-1.5 text-[12px] font-bold tracking-widest text-brand-accentl">
            <span className="h-2 w-2 rounded-full bg-brand-accentl animate-pulse" />
            अध्ययन सामग्री • STUDY MATERIAL
          </div>
          <h1 className="mt-5 text-4xl sm:text-6xl font-black leading-tight">
            {SITE.nameHi} <span className="text-brand-accentl">— {SITE.tagline}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed text-white/80">
            {SITE.description}
          </p>
          <div className="mt-7 max-w-xl">
            <SearchBox dark />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/questions" className="btn-primary">प्रश्नोत्तरी पढ़ें →</Link>
            <Link href="/chat" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20">
              ऑफ़लाइन सहायक खोलें
            </Link>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3.5">
                <div className="text-2xl font-black text-brand-accentl">{s.n}</div>
                <div className="mt-1 text-[12px] font-semibold text-white/75">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* विशेषताएँ */}
      <section className="container-page py-14">
        <h2 className="section-title">सब कुछ एक ही जगह</h2>
        <div className="divider mt-3" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.href} href={f.href} className="card group p-5 transition hover:border-brand-accent hover:shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-accent/10 text-brand-accent transition group-hover:bg-brand-accent group-hover:text-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-[16px] font-extrabold text-brand">{f.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-brand-muted">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ऑफ़लाइन स्ट्रिप */}
      <section className="container-page pb-14">
        <div className="rounded-2xl bg-brand px-6 py-8 sm:px-10 text-white">
          <div className="flex flex-wrap items-center gap-6 justify-between">
            <div className="max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-accentl">इंटरनेट नहीं? कोई बात नहीं।</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                एक बार वेबसाइट खोलने के बाद सहायक चैट, प्रश्नोत्तर एवं धारा-ज्ञानकोश आपके डिवाइस पर ही
                चलते हैं — मैदान, बॉर्डर या नेटवर्क-रहित थाने में भी। कोई डेटा सर्वर पर नहीं जाता।
              </p>
            </div>
            <Link href="/chat" className="btn-primary shrink-0">अभी आज़माएँ →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
