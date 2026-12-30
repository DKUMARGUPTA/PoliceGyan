import type { Metadata } from "next";
import { SITE } from "@/config";
import PrashnClient from "@/app/prashn/prashn-client";

export const metadata: Metadata = {
  title: "पुलिस-कानून प्रश्नोत्तर हिंदी में — FIR, गिरफ़्तारी, ज़मानत",
  description: "30 विस्तृत प्रश्नोत्तर — FIR कैसे दर्ज होती है, गिरफ़्तारी के अधिकार, ज़मानत के प्रकार, POCSO, साइबर ठगी — सरल हिंदी में, नए कानूनों (BNS-BNSS-BSA) के अनुसार।",
  keywords: "FIR कैसे दर्ज करें, ज़मानत के प्रकार, गिरफ़्तारी के अधिकार, zero FIR, पुलिस कानून सवाल जवाब",
  alternates: { canonical: "/prashn" },
  openGraph: {
    title: "पुलिस-कानून प्रश्नोत्तर हिंदी में — FIR, गिरफ़्तारी, ज़मानत",
    description: "30 विस्तृत प्रश्नोत्तर — FIR कैसे दर्ज होती है, गिरफ़्तारी के अधिकार, ज़मानत के प्रकार, POCSO, साइबर ठगी — सरल हिंदी में, नए कानूनों (BNS-BNSS-BSA) के अनुसार।",
    url: "/prashn",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "पुलिस-कानून प्रश्नोत्तर हिंदी में — FIR, गिरफ़्तारी, ज़मानत",
    description: "30 विस्तृत प्रश्नोत्तर — FIR कैसे दर्ज होती है, गिरफ़्तारी के अधिकार, ज़मानत के प्रकार, POCSO, साइबर ठगी — सरल हिंदी में, नए कानूनों (BNS-BNSS-BSA) के अनुसार।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <PrashnClient />;
}
