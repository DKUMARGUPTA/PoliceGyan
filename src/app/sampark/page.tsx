import type { Metadata } from "next";
import { SITE } from "@/config";
import { PageHead, Alert } from "@/components/Blocks";
import Ico from "@/components/Ico";

export const metadata: Metadata = {
  title: "संपर्क करें — सुझाव व त्रुटि-सूचना",
  description:
    "PoliceGyan से संपर्क — सुझाव, सामग्री-सुधार या ग़लती बताने के लिए। (आपातकाल में ईमेल नहीं — 112 डायल करें।)",
  keywords: "PoliceGyan contact, policegyan sampark, कानून वेबसाइट संपर्क",
  alternates: { canonical: "/sampark" },
  openGraph: {
    title: "संपर्क करें — सुझाव व त्रुटि-सूचना",
    description: "सुझाव, सुधार या सहयोग के लिए PoliceGyan से संपर्क करें।",
    url: "/sampark",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
};

export default function SamparkPage() {
  return (
    <div>
      <PageHead
        icon="phone"
        title="संपर्क करें"
        sub="सुझाव, सामग्री-सुधार, त्रुटि-सूचना या सहयोग — आपकी बात हमारे लिए मायने रखती है।"
      />

      <div className="wrap py-10 max-w-3xl">
        <div className="card p-6 md:p-8">
          <h2 className="display text-xl mb-4">किन विषयों पर लिखें</h2>
          <ul className="space-y-3">
            {[
              { icon: "bulb", t: "सुझाव व नई सामग्री", d: "कोई विषय, धारा या प्रारूप जो जोड़ा जाना चाहिए — बताइए।" },
              { icon: "scale", t: "त्रुटि-सूचना", d: "कोई धारा-नंबर/तथ्य ग़लत लगे तो स्रोत सहित बताइए — हम तुरंत सत्यापित कर सुधारेंगे।" },
              { icon: "heart", t: "सहयोग व साझेदारी", d: "इस समाज-सेवा परियोजना में योगदान देना चाहते हैं — स्वागत है।" },
            ].map((x) => (
              <li key={x.t} className="flex gap-3.5 items-start">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Ico n={x.icon} s={19} />
                </span>
                <div>
                  <h3 className="font-bold text-[0.93rem]">{x.t}</h3>
                  <p className="text-[0.83rem] text-muted mt-0.5 leading-relaxed">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-6 border-t border-[var(--line)]">
            <h2 className="display text-xl mb-3">संपर्क माध्यम</h2>
            {SITE.contactEmail ? (
              <a href={`mailto:${SITE.contactEmail}`} className="card card-lift p-4 flex items-center gap-3 group no-underline">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)] text-white">
                  <Ico n="send" s={18} />
                </span>
                <div>
                  <p className="font-bold text-[0.93rem] text-[var(--accent)] group-hover:underline">ईमेल करें</p>
                  <p className="text-[0.84rem] text-muted">{SITE.contactEmail}</p>
                </div>
              </a>
            ) : (
              <a
                href="https://github.com/DKUMARGUPTA/PoliceGyan/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="card card-lift p-4 flex items-center gap-3 group no-underline"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)] text-white">
                  <Ico n="chat" s={18} />
                </span>
                <div>
                  <p className="font-bold text-[0.93rem] text-[var(--accent)] group-hover:underline">GitHub Issues</p>
                  <p className="text-[0.84rem] text-muted">
                    github.com/DKUMARGUPTA/PoliceGyan/issues — सुझाव/त्रुटि यहीं लिखें
                  </p>
                </div>
              </a>
            )}
            <p className="text-[0.76rem] text-muted mt-3 leading-relaxed">
              सामान्यतः 2-3 दिन में उत्तर मिल जाता है। सामग्री-सुधार आम तौर पर उसी सप्ताह वेबसाइट पर दिख जाते हैं।
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Alert tone="warn" title="⚠️ आपातकाल में ईमेल नहीं — कॉल करें">
            पुलिस/सुरक्षा/चिकित्सा की तुरंत ज़रूरत हो तो <b>112</b> डायल करें। साइबर ठगी हेतु <b>1930</b>, महिला सहायता हेतु <b>1091</b> — पूरी सूची{" "}
            <a href="/helpline" className="underline font-bold">हेल्पलाइन पृष्ठ</a> पर है। यह वेबसाइट आपातकालीन सेवा नहीं है।
          </Alert>
        </div>
      </div>
    </div>
  );
}
