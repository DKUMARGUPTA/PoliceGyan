"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { useLang, NAV_LABELS } from "@/lib/lang";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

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

function AuthChip() {
  const { user, sendOtp, signOut, ready } = useAuth();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState("");
  const rateLimited = /rate.?limit/i.test(msg);

  if (!ready) return <span className="h-9 w-9" />;

  async function googleIn() {
    if (!supabase) { setMsg("Auth उपलब्ध नहीं"); return; }
    setMsg("Google खुल रहा है…");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) setMsg("Google साइन-इन: " + error.message + " — Dashboard → Auth → Providers में Google चालू करें");
  }

  const initial = user?.email ? user.email[0].toUpperCase() : "?";

  return (
    <div className="relative">
      {user ? (
        <button
          onClick={() => setOpen(!open)}
          aria-label="खाता"
          title={user.email ?? "खाता"}
          className="grid h-9 w-9 place-items-center rounded-full bg-[var(--accent)] text-white font-extrabold text-[0.8rem] hover:opacity-90"
        >
          {initial}
        </button>
      ) : (
        <button
          onClick={() => setOpen(!open)}
          aria-label="साइन-इन"
          title="साइन-इन — बुकमार्क व प्रगति हर डिवाइस पर"
          className="h-9 px-2.5 grid place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors text-[0.72rem] font-extrabold"
        >
          साइन-इन
        </button>
      )}

      {open && (
        <div className="absolute right-0 mt-2 w-[290px] card p-4 z-[70] text-left fade-up">
          {user ? (
            <>
              <p className="text-[0.85rem] font-bold break-all">{user.email}</p>
              <p className="mt-1 text-[0.7rem] text-muted">बुकमार्क व प्रगति अब आपके खाते से सिंक हैं।</p>
              <button onClick={() => { signOut(); setOpen(false); }} className="btn !py-2 mt-3 w-full !text-[0.8rem]">
                साइन-आउट
              </button>
            </>
          ) : sent ? (
            <>
              <p className="text-[0.85rem] font-bold">📧 ईमेल जाँचें</p>
              <p className="mt-1.5 text-[0.75rem] text-muted leading-relaxed">
                {email} पर साइन-इन लिंक भेजा गया। लिंक खोलने पर आप यहीं वापस आ जाएँगे। (स्पैम फ़ोल्डर भी देखें)
              </p>
              <button onClick={() => { setSent(false); setEmail(""); }} className="mt-3 text-[0.72rem] font-bold text-[var(--accent)] hover:underline">
                दूसरा ईमेल दें
              </button>
            </>
          ) : rateLimited ? (
            <>
              <p className="text-[0.85rem] font-bold">⏳ ईमेल-सीमा भर गई</p>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-muted">
                मुफ़्त सेवा में घंटे में केवल 2 लिंक। अभी यह करें:
              </p>
              <ol className="mt-2 text-[0.72rem] leading-relaxed text-muted list-decimal pl-4 space-y-1">
                <li>अपना <b>इनबॉक्स/स्पैम</b> जाँचें — पहली कोशिश का लिंक शायद आ चुका है</li>
                <li>~1 घंटे बाद पुनः प्रयास करें</li>
                <li>या नीचे <b>Google से जारी रखें</b> — ईमेल-सीमा से बाहर</li>
              </ol>
              <button onClick={googleIn} className="btn btn-primary mt-3 w-full !py-2 !text-[0.78rem]">
                <Ico n="shieldCheck" s={14} /> Google से जारी रखें
              </button>
              {msg && <p className="mt-1.5 text-[0.68rem] text-muted">{msg}</p>}
            </>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!email.includes("@")) { setMsg("मान्य ईमेल दें"); return; }
                setMsg("भेज रहे हैं…");
                const r = await sendOtp(email.trim());
                setMsg(r.ok ? "" : r.msg);
                if (r.ok) setSent(true);
              }}
            >
              <p className="text-[0.85rem] font-bold">साइन-इन — बिना पासवर्ड</p>
              <p className="mt-1 text-[0.7rem] text-muted leading-relaxed">
                बुकमार्क व क्विज़-प्रगति हर डिवाइस पर सिंक होगी। ईमेल पर एक लिंक आता है — पासवर्ड याद रखने की ज़रूरत नहीं।
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="आपका ईमेल…"
                className="input mt-2.5 !text-[0.8rem]"
                aria-label="ईमेल"
              />
              {msg && <p className="mt-1.5 text-[0.7rem] text-[var(--warn)]">{msg}</p>}
              <button type="submit" className="btn btn-primary mt-2.5 w-full !py-2 !text-[0.8rem]">
                <Ico n="send" s={14} /> जादुई लिंक भेजें
              </button>
              <div className="flex items-center gap-2 my-3">
                <span className="flex-1 h-px bg-[var(--line)]" />
                <span className="text-[0.62rem] text-muted">या</span>
                <span className="flex-1 h-px bg-[var(--line)]" />
              </div>
              <button type="button" onClick={googleIn} className="btn w-full !py-2 !text-[0.8rem]">
                <Ico n="shieldCheck" s={14} /> Google से जारी रखें
              </button>
            </form>
          )}
          <button onClick={() => setOpen(false)} className="mt-2 w-full text-[0.68rem] text-muted hover:text-[var(--accent)]">
            बंद करें
          </button>
        </div>
      )}
    </div>
  );
}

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
            <AuthChip />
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
