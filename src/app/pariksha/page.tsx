import type { Metadata } from "next";
import { SITE } from "@/config";
import ParikshaClient from "@/app/pariksha/pariksha-client";

export const metadata: Metadata = {
  title: "परीक्षा केंद्र — 264 सेट (बीएनएस-बीएनएसएस-बीएसए टेस्ट सीरीज़)",
  description:
    "22 विषयों × 12 सेट = 264 परीक्षा-सेट — हर सेट में 8 बहुविकल्पीय + 2 दीर्घ प्रश्न। फ़िल्टर, तिथि/पास-फेल चिह्न, प्रगति-रिकॉर्ड और उत्तीर्ण होने पर यूनिक-आईडी प्रमाणपत्र — बिना साइनअप, निःशुल्क।",
  keywords:
    "police exam mock test hindi, BNS test series, पुलिस परीक्षा सेट, constable mock test, SI exam preparation hindi, फौजदारी कानून प्रश्नपत्र",
  alternates: { canonical: "/pariksha" },
  openGraph: {
    title: "परीक्षा केंद्र — 264 सेट (बीएनएस-बीएनएसएस-बीएसए टेस्ट सीरीज़)",
    description:
      "22 विषयों × 12 सेट = 264 परीक्षा-सेट — हर सेट में 8 बहुविकल्पीय + 2 दीर्घ प्रश्न। फ़िल्टर, तिथि/पास-फेल चिह्न और यूनिक-आईडी प्रमाणपत्र — बिना साइनअप, निःशुल्क।",
    url: "/pariksha",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "परीक्षा केंद्र — 264 सेट (बीएनएस-बीएनएसएस-बीएसए टेस्ट सीरीज़)",
    description:
      "22 विषयों × 12 सेट = 264 परीक्षा-सेट — 8 बहुविकल्पीय + 2 दीर्घ प्रश्न, फ़िल्टर व प्रमाणपत्र सहित — बिना साइनअप, निःशुल्क।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <ParikshaClient />;
}
