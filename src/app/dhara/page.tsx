import type { Metadata } from "next";
import { SITE } from "@/config";
import DharaClient from "@/app/dhara/dhara-client";

export const metadata: Metadata = {
  title: "BNS-BNSS-BSA धाराएँ हिंदी में + IPC कन्वर्टर",
  description: "BNS, BNSS, BSA व विशेष कानूनों (POCSO, NDPS, IT, SC-ST) की 175+ धाराएँ सरल हिंदी में — सज़ा, पुराना IPC मैपिंग व IPC→BNS कन्वर्टर सहित।",
  keywords: "BNS धारा सूची, IPC 302 नई धारा, BNS 103, धारा 420 अब क्या है, BNSS 173 FIR, भारतीय साक्ष्य अधिनियम धारा",
  alternates: { canonical: "/dhara" },
  openGraph: {
    title: "BNS-BNSS-BSA धाराएँ हिंदी में + IPC कन्वर्टर",
    description: "BNS, BNSS, BSA व विशेष कानूनों (POCSO, NDPS, IT, SC-ST) की 175+ धाराएँ सरल हिंदी में — सज़ा, पुराना IPC मैपिंग व IPC→BNS कन्वर्टर सहित।",
    url: "/dhara",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BNS-BNSS-BSA धाराएँ हिंदी में + IPC कन्वर्टर",
    description: "BNS, BNSS, BSA व विशेष कानूनों (POCSO, NDPS, IT, SC-ST) की 175+ धाराएँ सरल हिंदी में — सज़ा, पुराना IPC मैपिंग व IPC→BNS कन्वर्टर सहित।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <DharaClient />;
}
