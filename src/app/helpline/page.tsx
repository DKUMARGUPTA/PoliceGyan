import type { Metadata } from "next";
import { SITE } from "@/config";
import HelplineClient from "@/app/helpline/helpline-client";

export const metadata: Metadata = {
  title: "भारत के आपातकालीन हेल्पलाइन नंबर — 112, 1930, 1091",
  description: "सत्यापित राष्ट्रीय हेल्पलाइन — 112 (आपातकाल), 1930 (साइबर ठगी), 1091/181 (महिला), 1098 (बाल), 14567 (वरिष्ठ), 15100 (निःशुल्क विधिक सहायता) — एक क्लिक में कॉल।",
  keywords: "112 helpline, cyber crime number 1930, महिला हेल्पलाइन नंबर, childline 1098, सारे helpline numbers",
  alternates: { canonical: "/helpline" },
  openGraph: {
    title: "भारत के आपातकालीन हेल्पलाइन नंबर — 112, 1930, 1091",
    description: "सत्यापित राष्ट्रीय हेल्पलाइन — 112 (आपातकाल), 1930 (साइबर ठगी), 1091/181 (महिला), 1098 (बाल), 14567 (वरिष्ठ), 15100 (निःशुल्क विधिक सहायता) — एक क्लिक में कॉल।",
    url: "/helpline",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "भारत के आपातकालीन हेल्पलाइन नंबर — 112, 1930, 1091",
    description: "सत्यापित राष्ट्रीय हेल्पलाइन — 112 (आपातकाल), 1930 (साइबर ठगी), 1091/181 (महिला), 1098 (बाल), 14567 (वरिष्ठ), 15100 (निःशुल्क विधिक सहायता) — एक क्लिक में कॉल।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <HelplineClient />;
}
