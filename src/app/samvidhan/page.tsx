import type { Metadata } from "next";
import { SITE } from "@/config";
import SamvidhanClient from "@/app/samvidhan/samvidhan-client";

export const metadata: Metadata = {
  title: "भारत के संविधान के 106 संशोधन — सरल हिंदी में",
  description: "1951 के प्रथम संशोधन से 2023 के नारी शक्ति वंदन तक — सभी 106 संविधान संशोधन एक पंक्ति में, दशक-फ़िल्टर व खोज सहित। परीक्षा-दृष्टि से महत्वपूर्ण संशोधन चिह्नित।",
  keywords: "संविधान संशोधन सूची, 42वाँ संशोधन, 73वाँ संशोधन, नारी शक्ति वंदन, constitutional amendments hindi",
  alternates: { canonical: "/samvidhan" },
  openGraph: {
    title: "भारत के संविधान के 106 संशोधन — सरल हिंदी में",
    description: "1951 के प्रथम संशोधन से 2023 के नारी शक्ति वंदन तक — सभी 106 संविधान संशोधन एक पंक्ति में, दशक-फ़िल्टर व खोज सहित। परीक्षा-दृष्टि से महत्वपूर्ण संशोधन चिह्नित।",
    url: "/samvidhan",
    type: "website",
    locale: "hi_IN",
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "भारत के संविधान के 106 संशोधन — सरल हिंदी में",
    description: "1951 के प्रथम संशोधन से 2023 के नारी शक्ति वंदन तक — सभी 106 संविधान संशोधन एक पंक्ति में, दशक-फ़िल्टर व खोज सहित। परीक्षा-दृष्टि से महत्वपूर्ण संशोधन चिह्नित।",
    images: [SITE.ogImage],
  },
};

export default function Page() {
  return <SamvidhanClient />;
}
