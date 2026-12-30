import type { Metadata } from "next";
import { SITE } from "@/config";
import PraroopClient from "@/app/praroop/praroop-client";

export const metadata: Metadata = {
  title: "पुलिस नमूना प्रारूप — FIR, अरेस्ट मेमो, पंचनामा फ़ॉर्म",
  description: "10 भरने-योग्य व प्रिंट-योग्य नमूना प्रारूप — FIR, गिरफ़्तारी-मेमो, ज़ब्ती-पंचनामा, इनक्वेस्ट, शिनाख्त-परेड, ज़मानत-बंध, साइबर शिकायत पत्र।",
  keywords: "FIR फॉर्म हिंदी, गिरफ्तारी मेमो नमूना, पंचनामा format, जमानत प्रतिज्ञा पत्र, police sample forms",
  alternates: { canonical: "/praroop" },
  openGraph: {
    title: "पुलिस नमूना प्रारूप — FIR, अरेस्ट मेमो, पंचनामा फ़ॉर्म",
    description: "10 भरने-योग्य व प्रिंट-योग्य नमूना प्रारूप — FIR, गिरफ़्तारी-मेमो, ज़ब्ती-पंचनामा, इनक्वेस्ट, शिनाख्त-परेड, ज़मानत-बंध, साइबर शिकायत पत्र।",
    url: "/praroop",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "पुलिस नमूना प्रारूप — FIR, अरेस्ट मेमो, पंचनामा फ़ॉर्म",
    description: "10 भरने-योग्य व प्रिंट-योग्य नमूना प्रारूप — FIR, गिरफ़्तारी-मेमो, ज़ब्ती-पंचनामा, इनक्वेस्ट, शिनाख्त-परेड, ज़मानत-बंध, साइबर शिकायत पत्र।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <PraroopClient />;
}
