// ── ऑफ़लाइन सहायक चैट इंजिन (v2 — सटीक धारा-पहचान) ────────────────────
// बंडल किए गए ज्ञानकोश (प्रश्नोत्तर, धाराएँ, शब्दावली, प्रारूप) पर स्थानीय
// खोज/मिलान करके उत्तर देता है — बिना इंटरनेट, 100% डिवाइस पर।
//
// v2 सुधार:
// - धारा-नंबर पहचान अब अक्षर/ब्रैकेट सहित: 304A, 376D, 103(1), 173(3)
// - पुराना→नया मैपिंग सत्यापित तालिका से (ecourts/PRS/crpc2bnss स्रोत)
// - एक ही नंबर कई कानूनों में हो तो दोनों विकल्प दिखाना
//
// LLM API जोड़ना हो तो: ask() के fallback में API कॉल करके
// ज्ञानकोश-संदर्भ (sources) prompt के साथ भेजें।

import { QUESTIONS } from "@/data/questions";
import { SECTIONS, findByOld, LAW_LABEL, type SectionEntry } from "@/data/sections";
import { GLOSSARY } from "@/data/glossary";

export interface Block {
  t: string;
  x?: any;
  head?: any;
  tag?: string;
}

export interface Question {
  id: string;
  part: string;
  badge: string;
  title: string;
  en: string;
  blocks: Block[];
}

export interface Source {
  title: string;
  href: string;
  kind: string;
}

export interface ChatReply {
  text: string;
  sources: Source[];
  chips: string[];
}

const QS = QUESTIONS as unknown as Question[];

// ── सामान्यीकरण एवं समानार्थी ────────────────────────────────────────
const STOP = new Set([
  "hai", "hain", "ho", "hu", "hun", "ka", "ki", "ke", "kya", "kaise", "kyu", "kyon",
  "aur", "ya", "se", "ko", "me", "mein", "par", "to", "bhi", "na", "kaun", "kahan",
  "the", "thi", "aap", "tum", "mai", "main", "karo", "kare", "batao", "bata",
  "what", "is", "are", "of", "in", "for", "how", "why", "and", "or",
  "a", "an", "please", "tell", "about", "explain", "samjhao", "likho",
]);

const SYNONYMS: Record<string, string[]> = {
  girftari: ["गिरफ्तारी", "arrest", "girftar", "पकड़"],
  fir: ["प्राथमिकी", "firstinformation", "एफआईआर", "report"],
  dhara: ["section", "sction", "धारा"],
  chor: ["चोरी", "theft", "chit"],
  hatya: ["हत्या", "murder", "मर्डर"],
  dacoity: ["डकैती", "लूट", "robbery"],
  jaanch: ["जाँच", "जांच", "inquiry", "exam"],
  anushandhan: ["अनुसंधान", "investigation", "jaanch"],
  saksya: ["साक्ष्य", "evidence", "सबूत"],
  gharnasthal: ["घटनास्थल", "scene", "crime"],
  police: ["पुलिस"],
  mahila: ["महिला", "woman", "women", "स्त्री"],
  bail: ["जमानत", "ज़मानत"],
  court: ["न्यायालय", "कोर्ट", "courts"],
  mritu: ["मृत्यु", "मौत", "death"],
  vaahan: ["वाहन", "vehicle", "कार", "गाड़ी"],
  cyber: ["साइबर", "ऑनलाइन", "online"],
  prayogshala: ["प्रयोगशाला", "fsl", "lab"],
  ungli: ["उंगली", "fingerprint", "अंगुलांक"],
  mukhbir: ["मुखबिर", "informant", "सूत्र"],
  vidhi: ["कानून", "law", "act", "अधिनियम"],
};

const norm = (s: string) =>
  s.toLowerCase().replace(/[^\u0900-\u097Fa-z0-9]+/g, " ").trim();

function tokenize(s: string): string[] {
  return norm(s).split(" ").filter((w) => w.length >= 2 && !STOP.has(w));
}

function expand(tokens: string[]): Set<string> {
  const out = new Set(tokens);
  for (const t of tokens) {
    for (const base of Object.keys(SYNONYMS)) {
      const variants = [base, ...SYNONYMS[base]];
      const vnorm = variants.map(norm);
      if (vnorm.includes(t)) vnorm.forEach((vv) => out.add(vv));
    }
  }
  return out;
}

// ── धारा-नंबर पहचान (v2: अक्षर + ब्रैकेट समर्थन) ──────────────────────
// "304A", "376D", "103(1)", "173(3)", "436A" — सब पकड़ने वाला pattern
const SEC_NO_RE = /(\d{1,4}[a-zA-Z]{0,2})(\s*\(\s*\d{1,2}[a-zA-Z]?\s*\))?/;
const LAW_CODE_RE = /\b(ipc|crpc|iea|bns|bnss|bsa)\b/i;
const DHARA_WORD = /(धारा|section|sec\.?)/i;
const OLD_LAW_RE = /\b(ipc|crpc|iea)\b|पुरान[ीाे]/i;

/** धारा-संख्या समानीकरण: "103(1)" → "103(1)", "304A" → "304A" */
const normSec = (s: string) => s.toUpperCase().replace(/[\s]/g, "");

function lawHint(q: string): "BNS" | "BNSS" | "BSA" | "IPC" | "CrPC" | "IEA" | undefined {
  const m = q.match(LAW_CODE_RE);
  if (!m) return undefined;
  const c = m[1].toUpperCase();
  return c as any;
}

// ── कॉर्पस बनाना ────────────────────────────────────────────────────
interface CorpusEntry {
  kind: string;
  title: string;
  titleTokens: Set<string>;
  body: string;
  bodyTokens: Set<string>;
  href: string;
  snippet: string;
}

function stripHtml(s: string): string {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

function blockText(blocks: Block[]): string {
  const parts: string[] = [];
  for (const b of blocks) {
    if (b.t === "table") {
      (b.x as string[][]).forEach((r) => parts.push(stripHtml(r.join(" | "))));
    } else if (b.t === "steps") {
      (b.x as { no: string; x: string }[]).forEach((s) => parts.push(stripHtml(s.x)));
    } else if (b.t === "ul" || b.t === "ol") {
      (b.x as string[]).forEach((i) => parts.push(stripHtml(i)));
    } else if (typeof b.x === "string") {
      parts.push(stripHtml(b.x));
    }
  }
  return parts.join(". ");
}

function entry(title: string, body: string, href: string, kind: string, snippet?: string): CorpusEntry {
  const tt = new Set(tokenize(title));
  body = body.slice(0, 4000);
  return {
    kind,
    title,
    titleTokens: tt,
    body,
    bodyTokens: new Set(tokenize(body)),
    href,
    snippet: snippet || body.slice(0, 220),
  };
}

const CORPUS: CorpusEntry[] = [];

for (const q of QS) {
  const label = q.part === "short" ? "लघु उत्तरीय" : "दीर्घ उत्तरीय";
  const body = blockText(q.blocks);
  CORPUS.push(
    entry(`${q.title}${q.en ? " (" + q.en + ")" : ""}`, body, `/questions?focus=${q.id}`,
      `प्रश्न • ${label}`, stripHtml(body.slice(0, 240)) + "…")
  );
}

for (const s of SECTIONS) {
  const body = `${s.desc} ${s.old ? "पुराना संदर्भ: " + s.old + "।" : ""} (${LAW_LABEL[s.law]})`;
  CORPUS.push(
    entry(`${s.law} धारा ${s.number} — ${s.title}`,
      body + " " + s.tags.join(" "),
      `/sections?q=${encodeURIComponent(s.law + " " + s.number)}`,
      s.law + " धारा",
      s.desc)
  );
}

for (const g of GLOSSARY) {
  CORPUS.push(entry(`${g.term} (${g.en})`, g.def, "/glossary", "शब्दावली", g.def));
}

// ── स्कोरिंग ────────────────────────────────────────────────────────
function scoreEntry(e: CorpusEntry, tokens: string[], exp: Set<string>, raw: string): number {
  let score = 0;
  const titleJoined = norm(e.title);
  const bodyJoined = e.body.slice(0, 1200).toLowerCase();
  for (const t of tokens) {
    if (e.titleTokens.has(t)) score += 6;
    else if ([...e.titleTokens].some((x) => x.startsWith(t) && t.length >= 4)) score += 3;
    if (e.bodyTokens.has(t)) score += 2;
    else if (bodyJoined.includes(t) && t.length >= 5) score += 1;
    if (exp.has(t) && e.titleTokens.has(t)) score += 2;
  }
  if (tokens.length >= 2 && titleJoined.includes(norm(raw))) score += 25;
  else if (tokens.length >= 3 && bodyJoined.includes(norm(raw))) score += 10;
  return score;
}

function top(query: string, limit = 4): CorpusEntry[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const exp = expand(tokens);
  return CORPUS.map((e) => ({ e, s: scoreEntry(e, tokens, exp, query) }))
    .filter((x) => x.s > 3)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.e);
}

// ── विशेष आशय ──────────────────────────────────────────────────────
const SUGGESTIONS = [
  "FIR कैसे दर्ज करते हैं?",
  "महिला की गिरफ्तारी के नियम",
  "IPC 302 की नई धारा",
  "Chain of Custody क्या है?",
  "FSL के कार्य",
  "संगठित अपराध की धारा",
  "कांड दैनिकी क्या है?",
  "सड़क दुर्घटना का अनुसंधान",
];

function reply(text: string, sources: Source[] = [], chips = SUGGESTIONS.slice(0, 4)): ChatReply {
  return { text, sources, chips };
}

function secHref(s: SectionEntry): string {
  return `/sections?q=${encodeURIComponent(s.law + " " + s.number)}`;
}

function secSource(s: SectionEntry): Source {
  return { title: `${s.law} धारा ${s.number} — ${s.title}`, href: secHref(s), kind: s.law + " धारा" };
}

/** नया नंबर (वैकल्पिक law-hint) से SECTIONS खोजना */
function findSections(number: string, hint?: string): SectionEntry[] {
  const n = normSec(number);
  return SECTIONS.filter((s) => {
    if (normSec(s.number) !== n) return false;
    if (!hint) return true;
    if (hint === "IPC" || hint === "CrPC" || hint === "IEA") return true; // पुराना कोड → नीचे मैपिंग से होगा
    return s.law === hint;
  });
}

/** नया नंबर पूछे जाने पर ("धारा 103(1)", "bnss 173(3)", "section 478") */
function askSectionNumber(raw: string): ChatReply | null {
  const hasWord = DHARA_WORD.test(raw);
  const hint = lawHint(raw);
  const m = raw.match(SEC_NO_RE);
  if (!m || (!hasWord && !hint)) return null;

  const number = (m[1] + (m[2] ? m[2].replace(/\s+/g, "") : "")).toUpperCase();
  if (hint === "IPC" || hint === "CrPC" || hint === "IEA") {
    // पुराना कोड → मैपिंग-प्रवाह (askOldMapping) को दे दो
    return null;
  }
  const hits = findSections(number, hint);
  if (!hits.length) return null;
  if (hits.length > 1) {
    // एक ही नंबर कई कानूनों में — दोनों विकल्प दिखाओ
    return reply(
      `धारा **${number}** इन कानूनों में है — कौन-सा चाहिए?\n\n` +
        hits.map((s2) => `- **${s2.law} धारा ${s2.number}** — ${s2.title}`).join("\n"),
      hits.map(secSource),
      SUGGESTIONS.slice(0, 3)
    );
  }

  const s = hits[0];
  return reply(
    `**${s.law} धारा ${s.number} — ${s.title}**\n\n${s.desc}${s.old ? `\n\nपुराना संदर्भ: **${s.old}**।` : ""}\n\n⚠️ सटीक भाषा हेतु India Code पर आधिकारिक ग्रंथ देखें।`,
    [secSource(s)],
    ["इससे जुड़ी प्रक्रिया पूछें", "पुरानी धारा बताओ"]
  );
}

/** पुराना नंबर पूछे जाने पर ("IPC 302", "crpc 154", "iea 27", "पुरानी धारा 420") */
function askOldMapping(raw: string): ChatReply | null {
  const isOldContext = OLD_LAW_RE.test(raw);
  if (!isOldContext) return null;

  // "ipc 304a" / "crpc 154" / "iea 27" — कोड + नंबर (अक्षर/ब्रैकेट समर्थन)
  const codeMatch = raw.match(/\b(ipc|crpc|iea)\b[\s.\-]*(\d{1,4}[a-zA-Z]{0,2})(\s*\(\s*\d{1,2}[a-zA-Z]?\s*\))?/i);
  // "पुरानी धारा 302" — पुराना शब्द + धारा + नंबर
  const wordMatch = !codeMatch ? raw.match(/पुरान[ीाे][\s\-]*(?:धारा|section)?[\s\-]*(\d{1,4}[a-zA-Z]{0,2})/i) : null;

  let code = "IPC";
  let num = "";
  if (codeMatch) {
    code = codeMatch[1].toUpperCase();
    num = (codeMatch[2] + (codeMatch[3] ? codeMatch[3].replace(/\s+/g, "") : "")).toUpperCase();
  } else if (wordMatch) {
    num = wordMatch[1].toUpperCase();
    code = norm(raw).includes("crpc") || norm(raw).includes("prakriya") ? "CrPC" : "IPC";
  }
  if (!num) {
    // कोड है पर नंबर नहीं → मदद
    return reply(
      `कौन-सा नंबर? लिखें जैसे — **IPC 302**, **IPC 304A**, **CrPC 154**, **IEA 27**। मेरे पास सत्यापित पुराना→नया मैपिंग तालिका है।`,
      [{ title: "पूरी मैपिंग तालिका — कनवर्टर पेज", href: "/converter", kind: "पेज" }],
      ["IPC 302 की नई धारा", "CrPC 154 अब क्या है?", "IPC 304A अब कौन-सी धारा है?"]
    );
  }

  const hits = findByOld(`${code} ${num}`).filter((h) => normOld(h.old) === normOld(`${code} ${num}`));
  const target = hits.length ? hits : findByOld(`${code} ${num}`);
  if (!target.length) {
    return reply(
      `**${code} ${num}** का सीधा मैपिंग मेरी सत्यापित तालिका में नहीं है। /converter पेज पर पूरी तालिका देखें — वहाँ सबसे ज्यादा प्रयुक्त धाराओं का मैपिंग है।\n\n⚠️ अपराध 1 जुलाई 2024 से पूर्व हुए हों तो IPC/CrPC/IEA ही लागू रहते हैं।`,
      [{ title: "पूरी मैपिंग तालिका — कनवर्टर पेज", href: "/converter", kind: "पेज" }],
      ["IPC 302 की नई धारा", "IPC 420 अब क्या है?", "CrPC 154 अब क्या है?"]
    );
  }

  const h = target[0];
  if (h.number === "—") {
    return reply(
      `**${h.old}** का BNS में कोई प्रत्यक्ष समकक्ष नहीं है — ${h.title}।`,
      [{ title: "कनवर्टर — पूरी तालिका", href: "/converter", kind: "पेज" }],
      SUGGESTIONS.slice(0, 3)
    );
  }

  const card = SECTIONS.find((s) => s.law === h.law && normSec(s.number) === normSec(h.number));
  const head = `**${h.old}** का नया रूप **${h.law} धारा ${h.number}** — *${h.title}*`;
  const body = card ? `\n\n${card.desc}${card.old ? `\n\nपुराना संदर्भ: **${card.old}**।` : ""}` : "";
  return reply(
    `${head}${body}\n\n⚠️ नए कानून (1 जुलाई 2024) में कई धाराओं की संख्या/विषय-सामग्री बदली है — India Code से सत्यापित करें।`,
    [{ title: `${h.law} ${h.number} — ${h.title}`, href: h.hasCard ? secHref(h as any) : "/converter", kind: h.law + " धारा" },
     { title: "कनवर्टर — पूरी मैपिंग तालिका", href: "/converter", kind: "पेज" }],
    ["IPC 302 की नई धारा", "IPC 420 अब क्या है?", "CrPC 154 अब क्या है?"]
  );
}

function normOld(s: string): string {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

const GREET = /^(namaste|namaskar|नमस्ते|नमस्कार|हैलो|hello|hi|hey|salam|जय हिंद|jay hind)\b/i;
const HELP = /(madad|help|kaise use|कैसे काम|क्या पूछ)/i;
const ABOUT = /(tum kon|तुम कौन|तुम्हारा नाम|about you|who are you|kaun ho)/i;
const THANKS = /(dhanyavad|धन्यवाद|thanks|thank you|शुक्रिया)/i;

export function ask(raw: string): ChatReply {
  const q = raw.trim();
  if (!q) return reply("कृपया कुछ पूछें।");
  if (GREET.test(q))
    return reply(
      "नमस्ते! 🙏 मैं **PoliceGyan ऑफ़लाइन सहायक** हूँ — पुलिस अनुसंधान के 30 प्रश्नोत्तर, 80+ धाराएँ, IPC→BNS कनवर्टर, शब्दावली और नमूना प्रारूप सब मेरे ज्ञानकोश में हैं।\n\nपूछिए — जैसे *“FIR कैसे दर्ज होती है?”*, *“महिला की गिरफ्तारी के नियम”*, *“IPC 302 की नई धारा”*।",
      [],
      SUGGESTIONS.slice(0, 4)
    );
  if (ABOUT.test(q))
    return reply(
      "मैं इस वेबसाइट का **ऑफ़लाइन सहायक** हूँ। मेरे पास पहले से बंडल किया हुआ ज्ञानकोश है — 30 विस्तृत प्रश्नोत्तर, 80+ कानूनी धाराएँ (BNSS/BNS/BSA/MV/IT), IPC→BNS मैपिंग, 30+ शब्दावली, 3 नमूना प्रारूप।\n\nमैं इंटरनेट के बिना, आपके डिवाइस पर ही इस ज्ञानकोश से उत्तर खोजकर देता हूँ।",
      [],
      ["FSL के कार्य", "Zero FIR क्या है?"]
    );
  if (THANKS.test(q)) return reply("आपका स्वागत है! 🙏 कोई और प्रश्न पूछिए।", [], SUGGESTIONS.slice(0, 3));
  if (HELP.test(q))
    return reply(
      "मुझसे यह पूछ सकते हैं:\n\n1. **कोई भी धारा** — “धारा 173”, “BNSS 126”, “BNS 103(1)”, “धारा 304A”\n2. **पुराना → नया मैपिंग** — “IPC 302 की नई धारा”, “CrPC 154 अब क्या है”, “IEA 65B अब कौन-सी है”\n3. **प्रश्नोत्तरी के विषय** — FIR, गिरफ्तारी, घटनास्थल, FSL, Chain of Custody, आसूचना, संगठित अपराध…\n4. **शब्दावली** — Zero FIR, Modus Operandi, मालखाना…",
      [],
      SUGGESTIONS.slice(0, 4)
    );

  // 1) पुराना कानून (IPC/CrPC/IEA) — सबसे पहले, क्योंकि "ipc 302" में नंबर भी नए कोड में मिल जाएगा
  const oldAns = askOldMapping(q);
  if (oldAns) return oldAns;
  // 2) नया नंबर ("धारा 173", "bnss 173(3)", "bns 103(1)")
  const newAns = askSectionNumber(q);
  if (newAns) return newAns;
  // 3) अर्थ-आधारित खोज
  const hits = top(q);
  if (!hits.length)
    return reply(
      "यह विषय मेरे ज्ञानकोश में नहीं मिला। मैं इन विषयों में मदद कर सकता हूँ — अनुसंधान प्रक्रिया, FIR, गिरफ्तारी, धाराएँ, फॉरेंसिक (FSL/अंगुलांक/बैलिस्टिक), यातायात, आसूचना, संगठित अपराध।\n\nनीचे सुझाव देखें या “help” लिखें।",
      [],
      SUGGESTIONS.slice(4).concat(SUGGESTIONS.slice(0, 2))
    );

  const best = hits[0];
  const more = hits.slice(1, 4).map((h) => ({ title: h.title, href: h.href, kind: h.kind }));
  return reply(
    `**${best.title}**\n\n${best.snippet}${best.snippet.length >= 200 ? "…" : ""}\n\nपूरा विवरण नीचे लिंक पर देखें।`,
    [{ title: best.title, href: best.href, kind: best.kind }, ...more],
    SUGGESTIONS.slice(0, 3)
  );
}
