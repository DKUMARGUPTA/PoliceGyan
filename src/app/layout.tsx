import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteReady from "@/components/SiteReady";
import { SITE } from "@/config";
import { LangProvider } from "@/lib/lang";
import { AuthProvider } from "@/lib/auth";
import ScrollUX from "@/components/ScrollUX";

// स्व-होस्टेड वैरिएबल/स्टैटिक फ़ॉन्ट — Google Fonts पर कोई बाहरी कॉल नहीं (गोपनीयता + ऑफ़लाइन)
const notoDeva = localFont({
  src: "../fonts/NotoSansDevanagari.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-noto",
  fallback: ["Nirmala UI", "Mangal", "system-ui", "sans-serif"],
});
const tiroHindi = localFont({
  src: "../fonts/TiroDevanagariHindi-Regular.ttf",
  weight: "400",
  display: "swap",
  variable: "--font-tiro",
  fallback: ["Noto Serif Devanagari", "Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    locale: "hi_IN",
    type: "website",
    siteName: SITE.name,
    url: SITE.url,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#22333d",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `try{var t=localStorage.getItem('pg-theme');if(t==='dark'||(!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.dataset.theme='dark'}}catch(e){}`;
const langScript = `try{var l=localStorage.getItem('pg-lang');if(l==='en')document.documentElement.lang='en'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" suppressHydrationWarning className={`${notoDeva.variable} ${tiroHindi.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: `${SITE.name} — ${SITE.tagline}`,
              alternateName: SITE.nameHi,
              url: SITE.url,
              description: SITE.description,
              inLanguage: "hi-IN",
              isAccessibleForFree: true,
              publisher: {
                "@type": "Organization",
                name: SITE.name,
                url: SITE.url,
                logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png` },
              },
              potentialAction: {
                "@type": "SearchAction",
                target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/dhara?q={search_term_string}` },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body>
        <LangProvider>
          <AuthProvider>
          <ScrollUX />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <SiteReady />
          </AuthProvider>
        </LangProvider>
      </body>
    </html>
  );
}
