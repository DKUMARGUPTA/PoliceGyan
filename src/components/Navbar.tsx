"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { useLang, NAV_LABELS } from "@/lib/lang";

export const NAV_LINKS = [
  { href: "/", label: "होम", icon: "home" },
  { href: "/prashn", label: "प्रश्नोत्तर", icon: "quiz" },
  { href: "/dhara", label: "धाराएँ", icon: "scale" },
  { href: "/samvidhan", label: "संविधान", icon: "landmark" },
  { href: "/granth", label: "संविधान पाठ", icon: "book" },
  { href: "/shabdkosh", label: "शब्दकोश", icon: "book" },
  { href: "/praroop", label: "प्रारूप", icon: "fileText" },
  { href: "/quiz", label: "क्विज़", icon: "bulb" },
  { href: "/pariksha", label: "परीक्षा", icon: "award" },
  { href: "/helpline", label: "हेल्पलाइन", icon: "phone" },
  { href: "/adhikar", label: "नागरिक अधिकार", icon: "userCheck" },
  { href: "/sahayak", label: "सहायक चैट", icon: "chat" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("pg-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "लाइट मोड करें" : "डार्क मोड करें"}
      title={dark ? "लाइट मोड" : "डार्क मोड"}
      className="grid h-9 w-9 place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors"
    >
      <Ico n={dark ? "sun" : "moon"} s={17} />
    </button>
  );
}

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "hi" ? "en" : "hi")}
      aria-label={lang === "hi" ? "Switch to English" : "हिंदी में बदलें"}
      title={lang === "hi" ? "Switch to English" : "हिंदी में बदलें"}
      className="h-9 min-w-9 px-2 grid place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors text-[0.72rem] font-extrabold tracking-wide"
    >
      {lang === "hi" ? "EN" : "अ"}
    </button>
  );
}

const EN_LABEL: Record<string, string> = Object.fromEntries(NAV_LABELS.en.map((l) => [l.href, l.label]));

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {/* शीर्ष पट्टी */}
      <div className="bg-[#16242c] text-white/75 text-xs">
        <div className="wrap flex items-center justify-between gap-3 py-1.5">
          <p className="flex items-center gap-1.5 font-medium">
            <Ico n="heart" s={12} filled className="text-[#e0b64a]" />
            समाज सेवा · सम्पूर्ण निःशुल्क · ऑफ़लाइन भी उपलब्ध
          </p>
          <p className="hidden sm:flex items-center gap-1.5">
            <Ico n="calendar" s={12} />
            नए फ़ौजदारी कानून — BNS · BNSS · BSA — 1 जुलाई 2024 से प्रभावी
          </p>
        </div>
      </div>

      {/* मुख्य नैवबार */}
      <header className={`nav-shell ${scrolled ? "!shadow-[0_4px_24px_rgba(0,0,0,0.12)]" : ""} transition-shadow`}>
        <div className="wrap flex items-center gap-3 py-2.5">
          <Link href="/" className="flex items-center gap-2.5 mr-1 shrink-0">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#3290bf] to-[#1c5a7d] text-white shadow-lg shadow-[#3290bf]/30">
              <Ico n="shieldCheck" s={22} strokeWidth={1.8} />
            </span>
            <span className="leading-tight">
              <span className="block text-white font-extrabold text-[1.05rem] tracking-tight">
                PoliceGyan
              </span>
              <span className="block text-white/60 text-[0.7rem] font-medium">
                पुलिस ज्ञान · अनुसंधान ज्ञानकोश
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5 flex-1 justify-end flex-wrap">
            {NAV_LINKS.map((l) => {
              const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className={`nav-link ${on ? "nav-link-on" : ""}`}>
                  {lang === "en" ? (EN_LABEL[l.href] ?? l.label) : l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 ml-auto xl:ml-2">
            <a
              href="tel:112"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#b3372f] px-3 py-2 text-sm font-bold text-white hover:bg-[#c9423a] transition-colors"
              title="आपातकालीन हेल्पलाइन"
            >
              <Ico n="phone" s={15} /> 112
            </a>
            <LangToggle />
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              aria-label="मेन्यू"
              className="xl:hidden grid h-9 w-9 place-items-center rounded-lg text-white/90 hover:bg-white/10"
            >
              <Ico n={open ? "x" : "menu"} s={20} />
            </button>
          </div>
        </div>

        {/* मोबाइल मेन्यू */}
        {open && (
          <nav className="xl:hidden border-t border-white/10 bg-[#182630] px-4 pb-4 pt-2 fade-up">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((l) => {
                const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`nav-link !w-full ${on ? "nav-link-on" : ""}`}
                  >
                    <Ico n={l.icon} s={15} /> {lang === "en" ? (EN_LABEL[l.href] ?? l.label) : l.label}
                  </Link>
                );
              })}
            </div>
            <a
              href="tel:112"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#b3372f] px-3 py-2.5 text-sm font-bold text-white"
            >
              <Ico n="phone" s={16} /> आपातकाल — 112 पर कॉल करें
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
