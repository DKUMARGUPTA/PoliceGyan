import type { Metadata } from "next";
import { SITE } from "@/config";
import { Suspense } from "react";
import PramanClient from "@/app/praman/praman-client";

export const metadata: Metadata = {
  title: "प्रमाणपत्र केंद्र — यूनिक आईडी सहित उत्तीर्णता-पत्र व ऑनलाइन सत्यापन",
  description:
    "परीक्षा-सेट पास करने पर अपना प्रोफ़ेशनल प्रमाणपत्र बनाएँ — नाम, अंक, तिथि व यूनिक प्रमाणपत्र-आईडी (PG-…) सहित। प्रिंट/PDF संभव। कोई भी आईडी व नाम डालकर सत्यापन कर सकता है — बिना साइनअप।",
  keywords:
    "police exam certificate, free certificate hindi, परीक्षा प्रमाणपत्र, certificate verification, online certificate india",
  alternates: { canonical: "/praman" },
  openGraph: {
    title: "प्रमाणपत्र केंद्र — यूनिक आईडी सहित उत्तीर्णता-पत्र व ऑनलाइन सत्यापन",
    description:
      "परीक्षा पास करने पर प्रोफ़ेशनल प्रमाणपत्र बनाएँ — यूनिक आईडी, प्रिंट/PDF व ऑनलाइन सत्यापन सहित। बिना साइनअप, निःशुल्क।",
    url: "/praman",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "प्रमाणपत्र केंद्र — यूनिक आईडी सहित उत्तीर्णता-पत्र व ऑनलाइन सत्यापन",
    description:
      "परीक्षा पास करने पर प्रोफ़ेशनल प्रमाणपत्र बनाएँ — यूनिक आईडी, प्रिंट/PDF व ऑनलाइन सत्यापन सहित। बिना साइनअप, निःशुल्क।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="wrap py-16 text-center text-muted">लोड हो रहा…</div>}>
      <PramanClient />
    </Suspense>
  );
}
