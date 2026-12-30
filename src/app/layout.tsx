import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteReady from "@/components/SiteReady";
import { SITE } from "@/config";

// स्व-होस्टेड वैरिएबल फ़ॉन्ट — Google Fonts पर निर्भरता नहीं (गोपनीयता + तेज़ + ऑफ़लाइन)
const deva = localFont({
  src: "../fonts/NotoSansDevanagari.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-deva",
  fallback: ["Nirmala UI", "Mangal", "system-ui", "sans-serif"],
});
const inter = localFont({
  src: "../fonts/Inter.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "hi_IN",
    type: "website",
  },
};

const NAV = [
  { href: "/", label: "होम" },
  { href: "/questions", label: "प्रश्नोत्तरी" },
  { href: "/sections", label: "धाराएँ" },
  { href: "/converter", label: "IPC→BNS" },
  { href: "/chat", label: "सहायक चैट" },
  { href: "/formats", label: "प्रारूप" },
  { href: "/quiz", label: "क्विज़" },
  { href: "/glossary", label: "शब्दावली" },
  { href: "/about", label: "हमारे बारे में" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${deva.variable} ${inter.variable}`}>
      <body>
        <SiteReady />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-brand-accent focus:px-3 focus:py-2 focus:text-white"
        >
          मुख्य सामग्री पर जाएँ
        </a>
        <Navbar nav={NAV} />
        <main id="main" className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
