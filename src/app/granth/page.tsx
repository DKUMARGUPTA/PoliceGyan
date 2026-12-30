import type { Metadata } from "next";
import { SITE } from "@/config";
import GranthClient from "@/app/granth/granth-client";

export const metadata: Metadata = {
  title: "संविधान ग्रंथ — पूरा मूल पाठ | 22 भाग · 460 अनुच्छेद · 12 अनुसूची",
  description: "भारत के संविधान का पूरा मूल पाठ — प्रस्तावना, 22 भाग (मूल अधिकार, नीति-निदेशक तत्व, पंचायत, संशोधन आदि), 460 अनुच्छेद और 12 अनुसूची — पूर्ण-पाठ खोज सहित।",
  keywords: "संविधान मूल पाठ, constitution of india hindi, अनुच्छेद 21 मूल पाठ, अनुसूची, प्रस्तावना, DPSP, मूल अधिकार पूरा टेक्स्ट",
  alternates: { canonical: "/granth" },
  openGraph: {
    title: "संविधान ग्रंथ — पूरा मूल पाठ | 22 भाग · 460 अनुच्छेद · 12 अनुसूची",
    description: "भारत के संविधान का पूरा मूल पाठ — प्रस्तावना, 22 भाग, 460 अनुच्छेद, 12 अनुसूची — पूर्ण-पाठ खोज सहित।",
    url: "/granth",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "संविधान ग्रंथ — पूरा मूल पाठ",
    description: "प्रस्तावना · 22 भाग · 460 अनुच्छेद · 12 अनुसूची — पूर्ण-पाठ खोज सहित",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <GranthClient />;
}
