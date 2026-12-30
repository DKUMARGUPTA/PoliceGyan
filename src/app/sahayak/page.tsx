import type { Metadata } from "next";
import { SITE } from "@/config";
import SahayakClient from "@/app/sahayak/sahayak-client";

export const metadata: Metadata = {
  title: "ऑफ़लाइन कानून सहायक चैट — धाराएँ पूछिए, तुरंत जवाब",
  description: "100% ऑफ़लाइन चैट-सहायक — धारा-नंबर, FIR-प्रक्रिया, ज़मानत, हेल्पलाइन, संविधान संशोधन पूछिए। आपका डेटा कहीं नहीं जाता, कोई इंटरनेट भी नहीं।",
  keywords: "कानून चैटबॉट हिंदी, ऑफलाइन legal assistant, धारा 302 क्या है, फ्री कानूनी जानकारी",
  alternates: { canonical: "/sahayak" },
  openGraph: {
    title: "ऑफ़लाइन कानून सहायक चैट — धाराएँ पूछिए, तुरंत जवाब",
    description: "100% ऑफ़लाइन चैट-सहायक — धारा-नंबर, FIR-प्रक्रिया, ज़मानत, हेल्पलाइन, संविधान संशोधन पूछिए। आपका डेटा कहीं नहीं जाता, कोई इंटरनेट भी नहीं।",
    url: "/sahayak",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ऑफ़लाइन कानून सहायक चैट — धाराएँ पूछिए, तुरंत जवाब",
    description: "100% ऑफ़लाइन चैट-सहायक — धारा-नंबर, FIR-प्रक्रिया, ज़मानत, हेल्पलाइन, संविधान संशोधन पूछिए। आपका डेटा कहीं नहीं जाता, कोई इंटरनेट भी नहीं।",
    images: [SITE.ogImage],
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "IPC 302 अब कौन-सी धारा है?",
      acceptedAnswer: { "@type": "Answer", text: "IPC 302 (हत्या का दंड) अब BNS 103(1) है — Bharatiya Nyaya Sanhita, 2023।" },
    },
    {
      "@type": "Question",
      name: "CrPC 154 (FIR) का नया समकक्ष क्या है?",
      acceptedAnswer: { "@type": "Answer", text: "CrPC 154 अब BNSS 173 है — Zero FIR और e-FIR के प्रावधान सहित।" },
    },
    {
      "@type": "Question",
      name: "क्या यह सहायक बिना इंटरनेट काम करता है?",
      acceptedAnswer: { "@type": "Answer", text: "हाँ — पूरा ज्ञानकोश वेबसाइट के साथ बंडल है, इंटरनेट के बिना भी उत्तर देता है; कोई डेटा बाहर नहीं जाता।" },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <SahayakClient />
    </>
  );
}
