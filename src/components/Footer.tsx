import Link from "next/link";
import Ico from "./Ico";
import { SITE } from "@/config";

const COLS: { title: string; links: { href: string; label: string; icon?: string }[] }[] = [
  {
    title: "अध्ययन सामग्री",
    links: [
      { href: "/prashn", label: "30 विस्तृत प्रश्नोत्तर", icon: "quiz" },
      { href: "/dhara", label: "धाराएँ (BNS·BNSS·BSA…)", icon: "scale" },
      { href: "/shabdkosh", label: "पुलिस-कानून शब्दकोश", icon: "book" },
      { href: "/praroop", label: "नमूना प्रारूप", icon: "fileText" },
      { href: "/quiz", label: "अभ्यास क्विज़", icon: "bulb" },
    ],
  },
  {
    title: "नागरिक सहायता",
    links: [
      { href: "/helpline", label: "आपातकालीन हेल्पलाइन", icon: "phone" },
      { href: "/adhikar", label: "गिरफ़्तारी में आपके अधिकार", icon: "userCheck" },
      { href: "/adhikar#mukadama", label: "महत्वपूर्ण न्यायदंश", icon: "gavel" },
      { href: "/samvidhan", label: "संविधान — 106 संशोधन", icon: "landmark" },
      { href: "/sahayak", label: "ऑफ़लाइन सहायक चैट", icon: "chat" },
      { href: "/dhara?map=convert", label: "IPC → BNS कन्वर्टर", icon: "layers" },
    ],
  },
  {
    title: "बाहरी स्रोत",
    links: [
      { href: "https://www.indiacode.nic.in", label: "India Code (आधिकारिक)", icon: "external" },
      { href: "https://cybercrime.gov.in", label: "साइबर अपराध पोर्टल", icon: "external" },
      { href: "https://nalsa.gov.in", label: "NALSA विधिक सहायता", icon: "external" },
      { href: "https://leanvidhan.kuber.studio", label: "Leanvidhan (संविधान-डेटा)", icon: "external" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#3290bf] to-[#1c5a7d] text-white">
              <Ico n="shieldCheck" s={24} strokeWidth={1.8} />
            </span>
            <div>
              <p className="font-extrabold text-lg text-white">{SITE.name}</p>
              <p className="text-xs text-white/60">{SITE.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-sm">{SITE.description}</p>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/50">
            <Ico n="download" s={14} />
            एक बार खोलने के बाद यह साइट इंटरनेट के बिना भी चलती है (PWA)
          </p>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <p className="font-bold text-white mb-3 text-sm">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("http") ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[0.83rem] text-white/65 hover:text-white transition-colors"
                    >
                      <Ico n={l.icon ?? "arrowRight"} s={13} /> {l.label}
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-[0.83rem] text-white/65 hover:text-white transition-colors"
                    >
                      <Ico n={l.icon ?? "arrowRight"} s={13} /> {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[0.78rem]">
          <Link href="/parichay" className="text-white/70 hover:text-white no-underline">हमारे बारे में</Link>
          <span className="text-white/20">·</span>
          <Link href="/sampark" className="text-white/70 hover:text-white no-underline">संपर्क करें</Link>
          <span className="text-white/20">·</span>
          <Link href="/gopniyata" className="text-white/70 hover:text-white no-underline">गोपनीयता नीति</Link>
          <span className="text-white/20">·</span>
          <Link href="/asiim" className="text-white/70 hover:text-white no-underline">अस्वीकरण</Link>
        </div>
        <div className="wrap py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[0.75rem] text-white/50 border-t border-white/10">
          <p>
            © {SITE.year} {SITE.name} · {SITE.partnerName} द्वारा समर्थित · समाज सेवा परियोजना
          </p>
          <p className="text-center md:text-right">
            ⚠️ यह अध्ययन/सामान्य जानकारी है — विधिक सलाह नहीं। सटीक पाठ हेतु{" "}
            <a href="https://www.indiacode.nic.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">
              India Code
            </a>{" "}
            देखें।
          </p>
        </div>
      </div>
    </footer>
  );
}
