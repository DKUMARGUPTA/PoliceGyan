import type { Metadata } from "next";
import { SITE } from "@/config";
import { PageHead } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "गोपनीयता नीति — कोई ट्रैकिंग नहीं",
  description:
    "PoliceGyan की गोपनीयता नीति — कोई ट्रैकिंग नहीं, कोई विज्ञापन नहीं, कोई डेटा संग्रह नहीं। चैट आपके ब्राउज़र में ही चलती है। पूरी नीति सरल हिंदी में पढ़ें।",
  keywords: "privacy policy hindi, गोपनीयता नीति, PoliceGyan privacy, no tracking",
  alternates: { canonical: "/gopniyata" },
  openGraph: {
    title: "गोपनीयता नीति — कोई ट्रैकिंग नहीं",
    description: "कोई ट्रैकिंग नहीं, कोई डेटा संग्रह नहीं — पूरी गोपनीयता नीति सरल हिंदी में।",
    url: "/gopniyata",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
};

const SECTIONS = [
  {
    t: "हम क्या संग्रह नहीं करते (सबसे पहले)",
    d: [
      "हम कोई व्यक्तिगत जानकारी (नाम, ईमेल, फ़ोन, पता) नहीं माँगते और नहीं रखते — साइट पर कोई खाता/लॉगिन नहीं है।",
      "कोई विज्ञापन नेटवर्क, ट्रैकर या एनालिटिक्स स्क्रिप्ट नहीं चलती — आप कौन हैं, कहाँ से आए, क्या पढ़ते हैं, यह हम नहीं जानते।",
      "कोई फ़ॉर्म भरने को नहीं है जो डेटा किसी सर्वर पर भेजे।",
    ],
  },
  {
    t: "ऑफ़लाइन चैट — आपकी बातचीत आपके ब्राउज़र में",
    d: [
      "सहायक चैट पूरी तरह आपके ब्राउज़र में चलती है — आपके प्रश्न कहीं भेजे नहीं जाते (कोई सर्वर, कोई AI-क्लाउड नहीं)।",
      "चैट की सामग्री बंद करने पर मिट जाती है — हम उसे देख भी नहीं सकते।",
    ],
  },
  {
    t: "आपके डिवाइस पर स्थानीय रूप से रखी जाने वाली चीज़ें",
    d: [
      "डार्क/लाइट मोड की पसंद 'localStorage' में सिर्फ़ आपके डिवाइस पर सहेजी जाती है।",
      "ऐप (PWA) के लिए वेबसाइट-फ़ाइलें आपके डिवाइस में कैश होती हैं ताकि इंटरनेट के बिना भी साइट खुले — यह डेटा आपके कंट्रोल में है, ब्राउज़र सेटिंग से मिटाया जा सकता है।",
    ],
  },
  {
    t: "बाहरी सेवाएँ",
    d: [
      "शीर्षकों के लिए फ़ॉन्ट Google Fonts से लोड होते हैं — इस दौरान आपका IP Google को सामान्य रूप से दिख सकता है (बाक़ी साइट उसके बिना भी चलती है)।",
      "भारत सरकार के India Code व अन्य सरकारी/सार्वजनिक पोर्टलों के लिंक पर जाने पर उनकी अपनी नीतियाँ लागू होती हैं।",
    ],
  },
  {
    t: "बच्चों की गोपनीयता",
    d: ["यह साइट सामान्य शैक्षिक जानकारी देती है और बच्चों से जानबूझकर कोई जानकारी नहीं लेती; खाता ही नहीं है।"],
  },
  {
    t: "नीति में बदलाव",
    d: [
      "भविष्य में यह नीति बदले जाने पर इस पृष्ठ पर नई तिथि के साथ अद्यतन संस्करण प्रकाशित किया जाएगा।",
      "प्रश्न हों तो संपर्क पृष्ठ से लिखें।",
    ],
  },
];

export default function GopniyataPage() {
  return (
    <div>
      <PageHead
        icon="shieldCheck"
        title="गोपनीयता नीति"
        sub="सीधी बात: यह वेबसाइट आपका कोई डेटा नहीं लेती। पूरी नीति नीचे सरल हिंदी में।"
      />

      <div className="wrap py-10 max-w-3xl">
        <p className="text-[0.78rem] text-muted mb-6">अंतिम अद्यतन: दिसंबर 2026</p>

        <div className="card p-6 md:p-8 mb-4 bg-gradient-to-br from-[var(--ok-soft)] to-transparent">
          <p className="text-[1rem] font-bold text-[var(--ok)] leading-relaxed">
            ✅ PoliceGyan पर न कोई ट्रैकिंग है, न विज्ञापन, न डेटा-संग्रह — आप बिना नाम दर्ज किए, बेनामी की तरह पढ़ सकते हैं।
          </p>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((s, i) => (
            <section key={s.t} className="card p-5 md:p-6">
              <h2 className="font-extrabold text-[1rem] flex items-center gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] text-[0.8rem] font-bold">
                  {i + 1}
                </span>
                {s.t}
              </h2>
              <ul className="mt-3 space-y-2">
                {s.d.map((p) => (
                  <li key={p} className="text-[0.87rem] text-muted leading-relaxed flex gap-2">
                    <span className="text-[var(--accent)] mt-0.5">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
