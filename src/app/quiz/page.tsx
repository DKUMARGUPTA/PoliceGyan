import type { Metadata } from "next";
import { SITE } from "@/config";
import QuizClient from "@/app/quiz/quiz-client";

export const metadata: Metadata = {
  title: "पुलिस-कानून क्विज़ हिंदी में — 560 प्रश्न उत्तर सहित",
  description: "BNS-BNSS-BSA पर अभ्यास क्विज़ — 40 बहुविकल्पीय प्रश्न, तुरंत उत्तर-व्याख्या, स्कोर व टाइमर सहित। पुलिस व प्रतियोगी परीक्षा-तैयारी हेतु निःशुल्क।",
  keywords: "पुलिस कानून क्विज़, BNS quiz hindi, police gk questions, फौजदारी कानून mcq",
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: "पुलिस-कानून क्विज़ हिंदी में — 560 प्रश्न उत्तर सहित",
    description: "BNS-BNSS-BSA पर अभ्यास क्विज़ — 40 बहुविकल्पीय प्रश्न, तुरंत उत्तर-व्याख्या, स्कोर व टाइमर सहित। पुलिस व प्रतियोगी परीक्षा-तैयारी हेतु निःशुल्क।",
    url: "/quiz",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "पुलिस-कानून क्विज़ हिंदी में — 560 प्रश्न उत्तर सहित",
    description: "BNS-BNSS-BSA पर अभ्यास क्विज़ — 40 बहुविकल्पीय प्रश्न, तुरंत उत्तर-व्याख्या, स्कोर व टाइमर सहित। पुलिस व प्रतियोगी परीक्षा-तैयारी हेतु निःशुल्क।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <QuizClient />;
}
