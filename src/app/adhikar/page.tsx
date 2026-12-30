import type { Metadata } from "next";
import { SITE } from "@/config";
import AdhikarClient from "@/app/adhikar/adhikar-client";

export const metadata: Metadata = {
  title: "नागरिक अधिकार — गिरफ़्तारी में आपके अधिकार व मौलिक अनुच्छेद",
  description: "गिरफ़्तारी के समय के अधिकार (D.K. Basu दिशानिर्देश, BNSS), महिला-विशेष अधिकार, पीड़ित के अधिकार, 11 न्यायदंश व मौलिक अधिकारों का आधिकारिक मूल पाठ।",
  keywords: "गिरफ्तारी के अधिकार, DK Basu guidelines, अनुच्छेद 21, मौलिक अधिकार हिंदी, arrest rights india",
  alternates: { canonical: "/adhikar" },
  openGraph: {
    title: "नागरिक अधिकार — गिरफ़्तारी में आपके अधिकार व मौलिक अनुच्छेद",
    description: "गिरफ़्तारी के समय के अधिकार (D.K. Basu दिशानिर्देश, BNSS), महिला-विशेष अधिकार, पीड़ित के अधिकार, 11 न्यायदंश व मौलिक अधिकारों का आधिकारिक मूल पाठ।",
    url: "/adhikar",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "नागरिक अधिकार — गिरफ़्तारी में आपके अधिकार व मौलिक अनुच्छेद",
    description: "गिरफ़्तारी के समय के अधिकार (D.K. Basu दिशानिर्देश, BNSS), महिला-विशेष अधिकार, पीड़ित के अधिकार, 11 न्यायदंश व मौलिक अधिकारों का आधिकारिक मूल पाठ।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <AdhikarClient />;
}
