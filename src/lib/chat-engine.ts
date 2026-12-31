/**
 * ऑफ़लाइन चैट इंजिन — कोई सर्वर/इंटरनेट नहीं।
 * पूरा ज्ञानकोश वेबसाइट के साथ बंडल रहता है।
 */
import { QUESTIONS } from "@/data/questions";
import { SECTIONS, IPC_TO_NEW } from "@/data/sections";
import { GLOSSARY } from "@/data/glossary";
import { HI_TITLES } from "@/data/granth-hi";
import { HELPLINES } from "@/data/helplines";
import { AMENDMENTS } from "@/data/samvidhan";
import { ARTICLE_TEXTS } from "@/data/articles";
/* ग्रंथ-सूचकांक lazy — home बंडल में 144KB न जाए; पहली चैट-पहुँच पर अपने-आप लोड */
interface GIType {
  a: { no: string; part: string; t: string; g: string; hi: string }[];
  sched: { n: number; hi: string; tEn: string; g: string }[];
  pre: string;
}
let GI: GIType | null = null;
let giPromise: Promise<void> | null = null;
export function ensureGranth(): Promise<void> {
  if (!giPromise)
    giPromise = import("@/data/granth-index.json").then((m) => {
      GI = m.default as GIType;
    });
  return giPromise;
}
const GARTS = () => GI?.a ?? [];
const GSCHED = () => GI?.sched ?? [];
const GPREAMBLE = () => GI?.pre ?? "";
function partKeyFn(input: string) {
  const s = input.trim().toUpperCase();
  const ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
    "XIII", "XIV", "XIVA", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII"];
  if (!GI) return undefined;
  const map = new Map<string, { part: string; hi: string; nos: string[] }>();
  for (const a of GI.a) {
    const e = map.get(a.part) || { part: a.part, hi: a.hi, nos: [] };
    e.nos.push(a.no);
    map.set(a.part, e);
  }
  let romans: string[] = [];
  if (/^\d+$/.test(s)) {
    const i = parseInt(s, 10);
    romans = i === 4 ? ["IV", "IVA"] : i === 9 ? ["IX", "IXA", "IXB"] : i === 14 ? ["XIV", "XIVA"] : [ROM[i - 1]];
  } else if (/^[IVX]+[AB]?$/.test(s)) {
    romans = [s];
  }
  for (const r of romans) if (map.has(r)) return map.get(r);
  return undefined;
}
import { tokens } from "./search";

export interface ChatSource {
  label: string;
  href: string;
}
export interface ChatReply {
  reply: string;
  sources: ChatSource[];
  suggestions: string[];
}

/* ── समानार्थी विस्तार ── */
const SYNONYMS: Record<string, string[]> = {
  fir: ["एफ़आईआर", "प्रथम सूचना", "report", "रिपोर्ट", "शिकायत दर्ज"],
  zero: ["ज़ीरो", "zero"],
  arrest: ["गिरफ़्तार", "गिरफ्तारी", "arrest", "पकड़"],
  bail: ["ज़मानत", "जमानत", "bail", "रिहाई"],
  murder: ["हत्या", "क़त्ल", "murder", "302", "103"],
  rape: ["बलात्कार", "balatkar", "rape", "376", "64"],
  theft: ["चोरी", "चोर", "theft", "379", "303"],
  snatching: ["झटका", "snatching", "लूट", "304"],
  fraud: ["ठगी", "धोखाधड़ी", "फ्रॉड", "420", "चूक", "cheating"],
  cyber: ["साइबर", "ऑनलाइन", "cyber", "hack", "हैक", "upi", "1930"],
  dowry: ["दहेज", "dowry", "498a", "80", "85"],
  women: ["महिला", "औरत", "women", "1091"],
  child: ["बच्चा", "बाल", "child", "pocso", "1098"],
  nocops: ["पुलिस", "police", "thana", "थाना"],
  helpline: ["नंबर", "हेल्पलाइन", "number", "मदद", "phone", "फोन"],
  judgment: ["मुक़दमा", "केस", "case", "न्यायदंश", "निर्णय", "कोर्ट", "अदालत"],
  quiz: ["क्विज़", "परीक्षा", "exam", "टेस्ट"],
  panch: ["पंचनामा", "महाज़र", "पंच"],
  remand: ["रिमांड", "हिरासत", "custody"],
  tip: ["शिनाख्त", "पहचान", "परेड", "tip"],
  forensic: ["फॉरेंसिक", "forensic", "fsl"],
  dying: ["मरते", "मृत्युशय्या", "dying"],
};

function expand(q: string): string[] {
  const t = tokens(q);
  const out = new Set(t);
  for (const w of t) {
    for (const key of Object.keys(SYNONYMS)) {
      const group = [key, ...SYNONYMS[key]];
      if (group.some((g) => w.includes(g) || g.includes(w))) {
        group.forEach((g) => out.add(g));
      }
    }
  }
  return Array.from(out);
}

/* ── धारा-संख्या पहचान ── */
const SECTION_RE = /(ipc|bns|bnss|bsa|crpc|पुराना?)?\s*(?:धारा|section|dhaara|sec)?\s*[:\-]?\s*(\d{1,3})(?:\s*\((\d|[ivx]+)\))?/i;

/* ── इरादे ── */
function isGreeting(q: string) {
  return /^(hi|hii|hello|hey|namaste|namaskar|नमस्ते|नमस्कार|हैलो|हेलो|ही|सलाम|good\s*(morning|evening|afternoon)|सुप्रभात)[\s!.]*$/i.test(q.trim());
}
function isHelp(q: string) {
  return /(help|मदद|कैसे|how|क्या कर|guide|गाइड|kaise|का\s*उपयोग)/.test(q) && q.length < 60;
}
function isThanks(q: string) {
  return /(thanks|thank you|धन्यवाद|शुक्रिया|थैंक)/i.test(q);
}

const HELP_TEXT = `मैं **PoliceGyan सहायक** हूँ — पूरी तरह ऑफ़लाइन (कोई इंटरनेट/सर्वर नहीं)। आप पूछ सकते हैं —

- किसी **धारा** के बारे में — "धारा 302", "BNS 103", "IPC 420 अब क्या है?"
- किसी **विषय** पर — "FIR कैसे दर्ज होती है", "ज़मानत के प्रकार", "साइबर ठगी में क्या करें"
- **हेल्पलाइन नंबर** — "महिला हेल्पलाइन", "साइबर फ्रॉड नंबर"
- किसी **शब्द** का अर्थ — "पंचनामा क्या है"

नीचे सुझाव-चिप्स पर टैप करके भी पूछ सकते हैं।`;

/* ── मुख्य प्रवेशिका ── */
export function ask(query: string): ChatReply {
  const q = query.trim();
  const tl = q.toLowerCase();

  if (!q) return { reply: HELP_TEXT, sources: [], suggestions: DEFAULT_SUGGESTIONS };
  if (isGreeting(q))
    return {
      reply: `नमस्ते! 🙏 मैं PoliceGyan का ऑफ़लाइन सहायक हूँ।\n\nFIR, गिरफ़्तारी, ज़मानत, धाराएँ (BNS/BNSS/BSA), हेल्पलाइन — जो भी पूछना हो, लिखिए।`,
      sources: [],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  if (isThanks(q))
    return {
      reply: "आपका स्वागत है! 🙏 और कुछ पूछना हो तो लिखिए — मैं यहीं हूँ।",
      sources: [],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  if (/(तुम कौन|who are you|कौन हो)/i.test(q))
    return { reply: `मैं PoliceGyan का **ऑफ़लाइन ज्ञान-सहायक** हूँ — यह वेबसाइट स्वयं में पूरा ज्ञानकोश रखती है, इसलिए बिना इंटरनेट भी आपके प्रश्नों के उत्तर दे सकता हूँ।\n\n(यह AI-चैट नहीं — ज्ञानकोश की खोज-प्रणाली हूँ। विधिक सलाह नहीं देता।)`, sources: [], suggestions: DEFAULT_SUGGESTIONS };

  /* संविधान — भाग / अनुसूची / प्रस्तावना (v3-granth) — ग्रंथ-सूचकांक लोड होने पर */
  if (GI && /प्रस्तावना|preamble/i.test(q))
    return {
      reply: `📜 **प्रस्तावना (Preamble) — मूल पाठ**\n\n${GPREAMBLE()}`,
      sources: [{ label: "प्रस्तावना — संविधान पाठ", href: "/granth?tab=pre" }],
      suggestions: ["अनुच्छेद 21", "भाग III में क्या है", "42वाँ संशोधन"],
    };
  const sm = tl.match(/(?:अनुसूची|schedule)\s*[:\-]?\s*(\d{1,2})/i);
  if (sm) {
    const sc = GSCHED().find((x) => x.n === +sm[1]);
    if (sc)
      return {
        reply: `**संविधान — ${sc.n}वीं अनुसूची** — ${sc.hi}\n\n*(${sc.tEn})*\n\n${sc.g}…\n\nपूरा पाठ 'संविधान पाठ' पृष्ठ पर खुलेगा।`,
        sources: [{ label: `${sc.n}वीं अनुसूची — संविधान पाठ`, href: `/granth?sched=${sc.n}` }],
        suggestions: ["अनुसूची 7", "अनुसूची 8", "अनुसूची 11"],
      };
  }
  const pm = tl.match(/(?:भाग|part)\s*[:\-]?\s*(\d{1,2})(?:\s*[abAB])?\b/) ||
    tl.match(/(?:भाग|part)\s*[:\-]?\s*(i{1,3}|iv|x{0,1}i{0,3}v?|xi{0,3}v?|x{1,3}i{0,3})\b/i);
  if (pm) {
    const p = partKeyFn(pm[1]);
    if (p)
      return {
        reply: `**संविधान — भाग ${p.part}** (${p.hi})\n\nइस भाग में ${p.nos.length} अनुच्छेद हैं${p.nos.length ? ` — जैसे अनुच्छेद ${p.nos.slice(0, 4).join(", ")}` : "।"}\n\nपूरा मूल पाठ 'संविधान पाठ' पृष्ठ पर खुलेगा।`,
        sources: [{ label: `भाग ${p.part} — संविधान पाठ`, href: `/granth?part=${p.part}` }],
        suggestions: ["भाग III में क्या है", "भाग IV में क्या है", "अनुसूची 7"],
      };
  }

  /* IPC → नया कानून रूपांतरण */
  if (/ipc|पुरान|puran|old law|crpc|evidence|नई धारा|नया रूप|अब क्या|अब किस|बदल(े| गया)?/i.test(q)) {
    const m = tl.match(/(\d{1,3}[a-hA-H]?)(\s*\(\s*\d{1,2}\s*\))?/);
    if (m) {
      const oldSec = m[1].toUpperCase(); // data keys uppercase (304A) हैं
      const lawHint = /crpc/i.test(q) ? "CrPC" : /evidence/i.test(q) ? "IEA" : "IPC";
      const hit = SECTIONS.find((s) => s.old && s.old.startsWith(lawHint) && s.old.includes(` ${oldSec}`));
      if (hit)
        return {
          reply: `**${hit.old}** का नया रूप — **${hit.law} धारा ${hit.sec}** (${hit.title})\n\n${hit.gist}${hit.punishment ? `\n\nदंड: ${hit.punishment}` : ""}`,
          sources: [{ label: `${hit.law} ${hit.sec} — धाराएँ`, href: `/dhara?q=${encodeURIComponent(`${hit.law} ${hit.sec}`)}` }],
          suggestions: ["IPC 302 की नई धारा", "IPC 420 अब क्या है", "IPC 376 नई धारा"],
        };
      // सीधे IPC_TO_NEW मैप से
      const direct = IPC_TO_NEW[oldSec];
      if (direct) {
        const s = SECTIONS.find((x) => x.law === direct.law && x.sec === direct.sec);
        if (s)
          return {
            reply: `**IPC ${oldSec}** अब **${s.law} धारा ${s.sec}** है — ${s.title}\n\n${s.gist}`,
            sources: [{ label: `${s.law} ${s.sec}`, href: `/dhara?q=${encodeURIComponent(`${s.law} ${s.sec}`)}` }],
            suggestions: ["IPC 302 की नई धारा", "IPC 379 अब क्या है"],
          };
      }
      return {
        reply: `IPC ${oldSec} का सीधा मैच इस ज्ञानकोश में नहीं मिला। आप 'धाराएँ' पृष्ठ पर पुराना→नया कन्वर्टर आज़मा सकते हैं।`,
        sources: [{ label: "IPC→BNS कन्वर्टर", href: "/dhara?map=convert" }],
        suggestions: ["धारा 302", "धारा 420", "धारा 376"],
      };
    }
  }

  /* अनुच्छेद (मौलिक अधिकार) — मूल पाठ */
  const art = tl.match(/(?:अनुच्छेद|article)\s*[:\-]?\s*(\d{1,3}[a-hA-H]{0,2})/) || tl.match(/(\d{1,3}[a-hA-H]{0,2})\s*(?:वाँ|वा|वें)?\s*अनुच्छेद/);
  if (art) {
    const hit = ARTICLE_TEXTS.find((a) => a.no.toLowerCase() === art[1].toLowerCase());
    if (hit)
      return {
        reply: `**संविधान — अनुच्छेद ${hit.no} (${hit.title})**\n\n${hit.hi}\n\n---\n\n📜 **मूल पाठ (आधिकारिक):**\n\n"${hit.text}"`,
        sources: [{ label: `अनुच्छेद ${hit.no} — अधिकार पृष्ठ`, href: "/adhikar#constitution" }],
        suggestions: ["अनुच्छेद 21", "अनुच्छेद 32", "42वाँ संशोधन"],
      };
    const g = GARTS().find((a) => a.no.toLowerCase() === art[1].toLowerCase());
    if (g)
      return {
        reply: `**संविधान — अनुच्छेद ${g.no}**${HI_TITLES[g.no] ? ` (${HI_TITLES[g.no]})` : ""} (भाग ${g.part} — ${g.hi})\n\n*${g.t}*\n\n${g.g}…\n\nपूरा मूल पाठ 'संविधान पाठ' पृष्ठ पर खुलेगा।`,
        sources: [{ label: `अनुच्छेद ${g.no} — संविधान पाठ`, href: `/granth?art=${g.no}` }],
        suggestions: ["भाग IV में क्या है", "अनुसूची 7", "प्रस्तावना पढ़ें"],
      };
  }

  /* संविधान संशोधन — संख्या पहचान */
  const am = tl.match(/(\d{1,3})\s*(?:वाँ|वा|वें|वे|th)?\s*(?:संविधान\s*|constitutional\s*)?(?:संशोधन|amendment)/) || tl.match(/(?:संशोधन|amendment)\s*(?:संख्या|number|#)?\s*(\d{1,3})/);
  if (am) {
    const hit = AMENDMENTS.find((a) => a.n === +am[1]);
    if (hit)
      return {
        reply: `**${hit.n}वाँ संविधान संशोधन (${hit.year}) — ${hit.name}**\n\n${hit.line}`,
        sources: [{ label: "सभी 106 संशोधन — संविधान", href: "/samvidhan" }],
        suggestions: [`${AMENDMENTS[41].n}वाँ संशोधन`, `${AMENDMENTS[85].n}वाँ संशोधन`, "हेल्पलाइन नंबर"],
      };
  }
  if (/संविधान\s*(संशोधन|amendment)?/.test(tl) && /कितने|सूची|सारे|कौन से|all|list/.test(tl))
    return {
      reply: `भारत के संविधान में अब तक **${AMENDMENTS.length} संशोधन** (1951–2023) हुए हैं — 710 पाठ-संपादनों के साथ।\n\nनारी शक्ति वंदन (106वाँ, 2023) नवीनतम है। हर संशोधन की सरल कथा संविधान पृष्ठ पर है।`,
      sources: [{ label: "संविधान — 106 संशोधन", href: "/samvidhan" }],
      suggestions: ["42वाँ संशोधन", "86वाँ संशोधन", "73वाँ संशोधन"],
    };

  /* धारा-संख्या सीधी खोज */
  const m = tl.match(SOLO_SECTION_RE);
  if (m) {
    const lawHint = (tl.includes("bns") && "BNS") || (tl.includes("bnss") && "BNSS") || (tl.includes("bsa") && "BSA");
    const num = m[1] + (m[2] ? `(${m[2]})` : "");
    const hits = SECTIONS.filter((s) => s.sec.toLowerCase() === num.toLowerCase() && (!lawHint || s.law === lawHint));
    if (hits.length) {
      const list = hits
        .slice(0, 3)
        .map((s) => `**${s.law} ${s.sec} — ${s.title}**\n${s.gist}${s.punishment ? `\nदंड: ${s.punishment}` : ""}`)
        .join("\n\n---\n\n");
      return {
        reply: list,
        sources: hits.slice(0, 3).map((s) => ({ label: `${s.law} ${s.sec}`, href: `/dhara?q=${encodeURIComponent(`${s.law} ${s.sec}`)}` })),
        suggestions: hits.length > 1 ? hits.map((s) => `${s.law} ${s.sec}`) : ["धारा 302", "ज़मानत के प्रकार", "FIR कैसे दर्ज करें"],
      };
    }
    // पुराना नंबर सीधा मिला (जैसे "धारा 302", "धारा 304A") → IPC_TO_NEW फ़ॉलबैक
    const directOld = IPC_TO_NEW[num];
    if (directOld) {
      const s = SECTIONS.find((x) => x.law === directOld.law && x.sec === directOld.sec);
      if (s)
        return {
          reply: `**${num}** (पुराना IPC) अब **${s.law} धारा ${s.sec}** है — ${s.title}\n\n${s.gist}${s.punishment ? `\n\nदंड: ${s.punishment}` : ""}`,
          sources: [{ label: `${s.law} ${s.sec} — धाराएँ`, href: `/dhara?q=${encodeURIComponent(`${s.law} ${s.sec}`)}` }],
          suggestions: ["IPC 302 की नई धारा", "IPC 420 अब क्या है", "धारा 304A"],
        };
    }
  }

  /* हेल्पलाइन इरादा */
  if (/helpline|हेल्पलाइन|नंबर|number|फोन|phone|मदद के लिए|call|कॉल/.test(tl)) {
    const ts = tokens(q);
    const hay = (h: (typeof HELPLINES)[number]) => `${h.name} ${h.desc} ${h.tags.join(" ")}`.toLowerCase();
    // जितने अधिक शब्द मैच, उतना ऊपर
    const scored = HELPLINES.map((h) => {
      const m = ts.filter((t) => hay(h).includes(t)).length;
      return { h, m };
    })
      .filter((r) => r.m > 0)
      .sort((a, b) => b.m - a.m);
    const matched = scored.length ? scored.map((r) => r.h) : /112|100|1091|181|1098|1930|14567|15100|139|14416|14446/.test(tl) ? HELPLINES : [];
    if (matched.length) {
      const list = matched.slice(0, 5).map((h) => `**${h.num} — ${h.name}**\n${h.desc}`).join("\n\n");
      return {
        reply: `📞 **आपातकालीन संपर्क**\n\n${list}\n\nपूरी सूची हेल्पलाइन पृष्ठ पर है।`,
        sources: [{ label: "सभी हेल्पलाइन", href: "/helpline" }],
        suggestions: ["साइबर ठगी में क्या करें", "महिला हेल्पलाइन", "विधिक सहायता"],
      };
    }
  }

  /* सामान्य खोज — प्रश्न, धाराएँ, शब्दकोश */
  const ts = expand(q);
  if (!ts.length) return { reply: HELP_TEXT, sources: [], suggestions: DEFAULT_SUGGESTIONS };

  const score = (hay: string) => {
    let s = 0;
    // विशिष्ट (लंबे) शब्दों को अधिक भार — सामान्य शब्द दबाव न बनें
    for (const t of ts) if (hay.includes(t)) s += t.length * hay.split(t).length;
    return s;
  };

  const qHits = QUESTIONS.map((x) => ({ x, s: score(`${x.q} ${x.short} ${x.body} ${x.tags.join(" ")} ${x.cat}`.toLowerCase()) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);
  const sHits = SECTIONS.map((x) => ({ x, s: score(`${x.law} ${x.sec} ${x.title} ${x.gist} ${x.tags.join(" ")} ${x.cat}`.toLowerCase()) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);
  const gHits = GLOSSARY.map((x) => ({ x, s: score(`${x.t} ${x.en ?? ""} ${x.d} ${x.cat}`.toLowerCase()) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);

  const sources: ChatSource[] = [];
  const parts: string[] = [];

  if (qHits[0] && qHits[0].s >= (sHits[0]?.s ?? 0)) {
    const best = qHits[0].x;
    parts.push(`**${best.q}**\n\n${best.body.split("\n\n").slice(0, 2).join("\n\n")}`);
    sources.push({ label: "पूरा उत्तर → प्रश्नोत्तर", href: `/prashn?q=${encodeURIComponent(best.q)}` });
    const related = qHits[1]?.x;
    if (related) sources.push({ label: `संबंधित: ${related.q.slice(0, 40)}…`, href: `/prashn?q=${encodeURIComponent(related.q)}` });
  } else if (sHits[0]) {
    const best = sHits[0].x;
    parts.push(`**${best.law} धारा ${best.sec} — ${best.title}**\n\n${best.gist}${best.punishment ? `\n\nदंड: ${best.punishment}` : ""}${best.old ? `\n\n(पुराना कानून: ${best.old})` : ""}`);
    sources.push({ label: `${best.law} ${best.sec} — धाराएँ`, href: `/dhara?q=${encodeURIComponent(`${best.law} ${best.sec}`)}` });
    const second = sHits[1]?.x;
    if (second) {
      parts.push(`\n\n---\n\nसंबंधित: **${second.law} ${second.sec} — ${second.title}**`);
      sources.push({ label: `${second.law} ${second.sec}`, href: `/dhara?q=${encodeURIComponent(`${second.law} ${second.sec}`)}` });
    }
  }
  if (gHits[0] && gHits[0].s > 2 && parts.length) {
    const g = gHits[0].x;
    parts.push(`\n\n---\n\n📖 **शब्दकोश:** ${g.t}${g.en ? ` (${g.en})` : ""} — ${g.d}`);
    sources.push({ label: "शब्दकोश", href: `/shabdkosh?q=${encodeURIComponent(g.t)}` });
  }

  if (!parts.length) {
    return {
      reply: `इस विषय पर मुझे निश्चित जानकारी नहीं मिली। 🙏\n\nआप ये आज़मा सकते हैं —\n- 'धाराएँ' पृष्ठ पर खोजें\n- 'प्रश्नोत्तर' की श्रेणियाँ देखें\n- या प्रश्न को थोड़ा विस्तार से लिखें (जैसे "FIR कैसे दर्ज होती है")\n\n⚠️ मैं अध्ययन-सहायक हूँ — विधिक सलाह हेतु वकील/15100 से संपर्क करें।`,
      sources: [
        { label: "सभी धाराएँ", href: "/dhara" },
        { label: "प्रश्नोत्तर", href: "/prashn" },
      ],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  return {
    reply: parts.join(""),
    sources,
    suggestions: [
      ...(qHits[1] ? [qHits[1].x.q.slice(0, 38)] : []),
      ...(sHits[2] ? [`${sHits[2].x.law} ${sHits[2].x.sec}`] : []),
      "हेल्पलाइन नंबर",
    ].slice(0, 3),
  };
}

const SOLO_SECTION_RE = /(?:धारा|section|dhaara|sec)?\s*(\d{1,3}[a-hA-H]{0,2})(?:\s*\(([0-9]+[a-hA-H]?)\))?/;

export const DEFAULT_SUGGESTIONS = [
  "FIR कैसे दर्ज होती है",
  "धारा 302 की नई धारा क्या है",
  "ज़मानत के प्रकार",
  "साइबर ठगी में पहला क़दम",
  "महिला हेल्पलाइन नंबर",
];
