"use client";

/* भाषा-प्रबंधन — हिंदी (मुख्य) / English (वैकल्पिक)
   localStorage 'pg-lang' में सहेजा जाता है; Navbar के टॉगल से बदलता है। */

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "hi" | "en";

export const NAV_LABELS: Record<Lang, { href: string; label: string }[]> = {
  hi: [
    { href: "/", label: "होम" },
    { href: "/prashn", label: "प्रश्नोत्तर" },
    { href: "/dhara", label: "धाराएँ" },
    { href: "/samvidhan", label: "संविधान" },
    { href: "/granth", label: "संविधान पाठ" },
    { href: "/shabdkosh", label: "शब्दकोश" },
    { href: "/praroop", label: "प्रारूप" },
    { href: "/quiz", label: "क्विज़" },
    { href: "/pariksha", label: "परीक्षा" },
    { href: "/helpline", label: "हेल्पलाइन" },
    { href: "/adhikar", label: "नागरिक अधिकार" },
    { href: "/sahayak", label: "सहायक चैट" },
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/prashn", label: "Q&A" },
    { href: "/dhara", label: "Sections" },
    { href: "/samvidhan", label: "Amendments" },
    { href: "/granth", label: "Constitution" },
    { href: "/shabdkosh", label: "Glossary" },
    { href: "/praroop", label: "Formats" },
    { href: "/quiz", label: "Quiz" },
    { href: "/pariksha", label: "Exams" },
    { href: "/helpline", label: "Helpline" },
    { href: "/adhikar", label: "Rights" },
    { href: "/sahayak", label: "Assistant" },
  ],
};

export const UI_STRINGS: Record<Lang, Record<string, string>> = {
  hi: {
    searchPh: "खोजें — धारा, शब्द, विषय…",
    backAll: "← सभी भाग",
    articles: "अनुच्छेद",
    preamble: "प्रस्तावना",
    schedules: "अनुसूचियाँ",
    partsAndArticles: "भाग व अनुच्छेद",
    copy: "कॉपी",
    copied: "कॉपी हुआ ✓",
    share: "शेयर",
    next: "अगला अनुच्छेद →",
    prev: "← पिछला अनुच्छेद",
    viewFull: "संविधान पाठ",
  },
  en: {
    searchPh: "Search — sections, terms, topics…",
    backAll: "← All Parts",
    articles: "Articles",
    preamble: "Preamble",
    schedules: "Schedules",
    partsAndArticles: "Parts & Articles",
    copy: "Copy",
    copied: "Copied ✓",
    share: "Share",
    next: "Next Article →",
    prev: "← Previous Article",
    viewFull: "Constitution Text",
  },
};

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (hi: string, en: string) => string;
}

const Ctx = createContext<LangCtx>({ lang: "hi", setLang: () => {}, t: (hi) => hi });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hi");

  useEffect(() => {
    try {
      const v = localStorage.getItem("pg-lang");
      if (v === "en" || v === "hi") {
        setLangState(v);
        document.documentElement.lang = v === "en" ? "en" : "hi";
      }
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("pg-lang", l);
    } catch {}
    document.documentElement.lang = l === "en" ? "en" : "hi";
  };

  const t = (hi: string, en: string) => (lang === "en" ? en : hi);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  return useContext(Ctx);
}
