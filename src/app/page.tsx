import type { Metadata } from "next";
import { SITE } from "@/config";
import HomeClient from "@/app/home-client";

export const metadata: Metadata = {
  title: "PoliceGyan — पुलिस-कानून ज्ञानकोश हिंदी में | BNS, BNSS, BSA धाराएँ",
  description: "भारत के नए फ़ौजदारी कानूनों (BNS-BNSS-BSA) पर सम्पूर्ण हिंदी ज्ञानकोश — 175+ धारा-नोट्स, IPC से नई धारा कन्वर्टर, 30 प्रश्नोत्तर, नमूना प्रारूप, क्विज़ और ऑफ़लाइन चैट। निःशुल्क समाज-सेवा।",
  keywords: "BNS धाराएँ हिंदी में, IPC से BNS कन्वर्टर, नया फौजदारी कानून, पुलिस कानून हिंदी, BNSS धारा, भारतीय न्याय संहिता",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PoliceGyan — पुलिस-कानून ज्ञानकोश हिंदी में | BNS, BNSS, BSA धाराएँ",
    description: "भारत के नए फ़ौजदारी कानूनों (BNS-BNSS-BSA) पर सम्पूर्ण हिंदी ज्ञानकोश — 175+ धारा-नोट्स, IPC से नई धारा कन्वर्टर, 30 प्रश्नोत्तर, नमूना प्रारूप, क्विज़ और ऑफ़लाइन चैट। निःशुल्क समाज-सेवा।",
    url: "/",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PoliceGyan — पुलिस-कानून ज्ञानकोश हिंदी में | BNS, BNSS, BSA धाराएँ",
    description: "भारत के नए फ़ौजदारी कानूनों (BNS-BNSS-BSA) पर सम्पूर्ण हिंदी ज्ञानकोश — 175+ धारा-नोट्स, IPC से नई धारा कन्वर्टर, 30 प्रश्नोत्तर, नमूना प्रारूप, क्विज़ और ऑफ़लाइन चैट। निःशुल्क समाज-सेवा।",
    images: [SITE.ogImage],
  },
};

const FAQS = [
  {
    q: "नए फ़ौजदारी कानून (BNS, BNSS, BSA) कब से लागू हुए?",
    a: "1 जुलाई 2024 से पूरे भारत में। IPC की जगह भारतीय न्याय संहिता (BNS, 358 धाराएँ), CrPC की जगह BNSS (531 धाराएँ) और साक्ष्य अधिनियम की जगह BSA (170 धाराएँ) लागू हैं।",
  },
  {
    q: "IPC 302 अब किस धारा में है?",
    a: "IPC 302 (हत्या) अब BNS धारा 103(1) में है — मृत्युदंड या आजीवन कारावास व अर्थदंड। PoliceGyan के IPC→BNS कन्वर्टर से कोई भी पुरानी धारा तुरंत खोजी जा सकती है।",
  },
  {
    q: "FIR कैसे और कहाँ दर्ज करें?",
    a: "संज्ञेय अपराध की सूचना किसी भी थाने में दी जा सकती है — क्षेत्राधिकार की चिंता किए बिना भी (ज़ीरो FIR)। ऑनलाइन ठगी के लिए 1930 पर कॉल कर cybercrime.gov.in पर शिकायत दर्ज करें।",
  },
  {
    q: "क्या PoliceGyan की चैट इंटरनेट के बिना चलती है?",
    a: "हाँ — PoliceGyan का सहायक चैट 100% ऑफ़लाइन है। सारा ज्ञानकोश वेबसाइट के साथ ही आपके ब्राउज़र में रहता है; आपका कोई सवाल किसी सर्वर पर नहीं जाता।",
  },
  {
    q: "क्या यह विधिक सलाह है?",
    a: "नहीं — यह अध्ययन व सामान्य जानकारी का निःशुल्क ज्ञानकोश है। व्यक्तिगत मामलों में वकील से परामर्श करें; निःशुल्क विधिक सहायता हेतु NALSA हेल्पलाइन 15100 पर संपर्क करें।",
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <HomeClient />
    </>
  );
}
