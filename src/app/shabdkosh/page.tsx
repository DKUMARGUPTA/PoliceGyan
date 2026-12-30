import type { Metadata } from "next";
import { SITE } from "@/config";
import ShabdkoshClient from "@/app/shabdkosh/shabdkosh-client";

export const metadata: Metadata = {
  title: "पुलिस-कानून शब्दकोश हिंदी में — FIR, पंचनामा, TIP अर्थ",
  description: "पुलिस व क़ानून के 60+ आवश्यक शब्द — FIR, पंचनामा, महाज़र, TIP, चार्जशीट, रिमांड — हिंदी/अंग्रेज़ी सरल अर्थ सहित परीक्षार्थियों के लिए।",
  keywords: "पंचनामा क्या है, चार्जशीट मतलब, FIR full form hindi, पुलिस शब्दावली, लोक अभियोजन शब्दकोश",
  alternates: { canonical: "/shabdkosh" },
  openGraph: {
    title: "पुलिस-कानून शब्दकोश हिंदी में — FIR, पंचनामा, TIP अर्थ",
    description: "पुलिस व क़ानून के 60+ आवश्यक शब्द — FIR, पंचनामा, महाज़र, TIP, चार्जशीट, रिमांड — हिंदी/अंग्रेज़ी सरल अर्थ सहित परीक्षार्थियों के लिए।",
    url: "/shabdkosh",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "पुलिस-कानून शब्दकोश हिंदी में — FIR, पंचनामा, TIP अर्थ",
    description: "पुलिस व क़ानून के 60+ आवश्यक शब्द — FIR, पंचनामा, महाज़र, TIP, चार्जशीट, रिमांड — हिंदी/अंग्रेज़ी सरल अर्थ सहित परीक्षार्थियों के लिए।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <ShabdkoshClient />;
}
