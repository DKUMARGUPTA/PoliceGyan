/**
 * परीक्षा-सेट जनरेटर — deterministic (seeded) चयन।
 * सेट-आईडी से ही प्रश्न तय होते हैं — कोई रैंडम नहीं, हर बार वही सेट।
 * 22 विषय × 12 सेट = 264 सेट; प्रत्येक में 8 छोटे (MCQ) + 2 दीर्घ प्रश्न।
 */
import { TOPICS, MCQS, LONGS } from "@/data/exam";
import type { MCQ, LONG } from "@/data/exam";

export interface ExamSet {
  id: number;          // 1..264
  topic: string;       // topic code
  title: string;
  level: 1 | 2 | 3;     // सरल / मध्यम / कठिन
  mcqs: MCQ[];
  longs: LONG[];
}

/* ── निर्धारित छद्म-यादृच्छिक (PRNG) — mulberry32 ── */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(arr: T[], seed: number): T[] {
  const r = rng(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ── सेट की संरचना ── */
const SETS_PER_TOPIC = 12;
// स्तर-पैटर्न: 4 सरल, 4 मध्यम, 4 कठिन
const LEVEL_OF: (1 | 2 | 3)[] = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3];
export const PASS_MARK = 6; // 8 MCQ में से 6 (75%)

export const SET_COUNT = TOPICS.length * SETS_PER_TOPIC;

export function getSet(id: number): ExamSet | null {
  if (id < 1 || id > SET_COUNT) return null;
  const ti = Math.floor((id - 1) / SETS_PER_TOPIC);
  const within = (id - 1) % SETS_PER_TOPIC; // 0..11
  const topic = TOPICS[ti];
  const level = LEVEL_OF[within];

  const pool = MCQS.filter((m) => m.t === topic.code);
  const longPool = LONGS.filter((l) => l.t === topic.code);

  // कठिनाई-क्रम: स्तर के अनुसार पहले, फिर शेष — हर सेट में मिश्रण बना रहे
  const ordered = [...shuffled(pool.filter((m) => m.d === level), id * 31 + 7), ...shuffled(pool.filter((m) => m.d !== level), id * 17 + 3)];
  const lOrdered = shuffled(longPool, id * 13 + 5);

  // अपर्याप्त हो तो सामान्य-पूल से पूर्ति (वैसे आवश्यक नहीं पड़ती)
  const mcqs = ordered.slice(0, 8);
  if (mcqs.length < 8) mcqs.push(...shuffled(MCQS.filter((m) => m.t !== topic.code), id).slice(0, 8 - mcqs.length));
  const longs = lOrdered.slice(0, 2);
  if (longs.length < 2) longs.push(...shuffled(LONGS.filter((l) => l.t !== topic.code), id + 9).slice(0, 2 - longs.length));

  return {
    id,
    topic: topic.code,
    title: `${topic.name}`,
    level,
    mcqs,
    longs,
  };
}

export const setLevelLabel = (l: 1 | 2 | 3) => (l === 1 ? "सरल" : l === 2 ? "मध्यम" : "कठिन");

/* सूची-प्रदर्शन हेतु हल्के सहायक — getSet के बिना ही मेटाडेटा */
export const SETS_PER_TOPIC_EXPORT = SETS_PER_TOPIC;
export function setTopicIndex(id: number): number {
  return Math.floor((id - 1) / SETS_PER_TOPIC);
}
export function setLevelOf(id: number): 1 | 2 | 3 {
  return LEVEL_OF[(id - 1) % SETS_PER_TOPIC];
}
export function setNoInTopic(id: number): number {
  return ((id - 1) % SETS_PER_TOPIC) + 1;
}

/* ── प्रयास-अभिलेख (localStorage — बिना साइनअप) ── */
export interface Attempt {
  score: number;      // शुद्ध MCQ अंक
  total: number;      // 8
  passed: boolean;
  date: string;       // "2026-12-31"
  attempts: number;
}
const LS_KEY = "pg-exams-v1";

export function getAttempts(): Record<number, Attempt> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveAttempt(setId: number, score: number, total: number): Attempt {
  const all = getAttempts();
  const prev = all[setId];
  const best = Math.max(score, prev?.score ?? 0);
  const attempt: Attempt = {
    score: best,
    total,
    // सर्वश्रेष्ठ स्कोर पर ही उत्तीर्णता — दोबारा फेल देने से पुरानी उत्तीर्णता नहीं जाते
    passed: best >= PASS_MARK,
    // जिस प्रयास का स्कोर सर्वश्रेष्ठ, उसी की तिथि
    date: score >= (prev?.score ?? -1) ? new Date().toISOString().slice(0, 10) : prev!.date,
    attempts: (prev?.attempts ?? 0) + 1,
  };
  all[setId] = attempt;
  localStorage.setItem(LS_KEY, JSON.stringify(all));
  return attempt;
}

export function resetAttempts() {
  localStorage.removeItem(LS_KEY);
}

/* ── प्रमाणपत्र-आईडी — स्व-सत्यापनीय (checksum सहित) ──
   रचना: PG-{सेट b36}-{दिनांक b36}-{अंक}-{नाम-हैश2}-{लुह्न-चेक}
   उदा.: PG-MB-XYZ-AB12-... */
const B36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const toB36 = (n: number, len: number) => n.toString(36).toUpperCase().padStart(len, "0").slice(-len);
const fromB36 = (s: string) => parseInt(s, 36);

function fnv(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function checkChar(s: string): string {
  // सभी पिछले वर्णों पर भारित योग → एक base36 वर्ण
  let sum = 0;
  for (let i = 0; i < s.length; i++) sum += s.charCodeAt(i) * (i + 7);
  return B36[sum % 36];
}

export function makeCertId(setId: number, date: string, score: number, name: string): string {
  const days = Math.floor((new Date(date).getTime() - new Date("2024-01-01").getTime()) / 86400000);
  const nameHash = toB36(fnv(name.trim().toLowerCase()) % 1296, 2);
  const body = `${toB36(setId, 2)}${toB36(Math.max(0, days), 3)}${toB36(Math.min(35, score), 1)}${nameHash}`;
  const c1 = checkChar(body);
  return `PG-${body.slice(0, 3)}-${body.slice(3, 6)}-${body.slice(6)}${c1}`.toUpperCase();
}

export interface CertInfo {
  setId: number;
  date: string;
  score: number;
}

export function verifyCertId(id: string, name: string): { ok: boolean; info?: CertInfo; reason?: string } {
  // रचना: {सेट b36 ×2}{दिन b36 ×3}{अंक b36 ×1}{नाम-हैश ×2}{चेक ×1} = 9 वर्ण
  const clean = id.trim().toUpperCase().replace(/^PG/i, "").replace(/[-\s]/g, "");
  if (clean.length !== 9) return { ok: false, reason: "आईडी का प्रारूप ग़लत है — उदा. PG-MB9-XYZ-K7PQ" };
  const body = clean.slice(0, 8);
  const check = clean.slice(8);
  if (check !== checkChar(body)) return { ok: false, reason: "चेकसम से मेल नहीं — आईडी अवैध या टाइपो" };
  const setId = fromB36(body.slice(0, 2));
  const days = fromB36(body.slice(2, 5));
  const score = fromB36(body.slice(5, 6));
  const nameHash = body.slice(6, 8);
  // नाम-हैश मिलान — आईडी और नाम दोनों सही होने चाहिए
  const expect = toB36(fnv(name.trim().toLowerCase()) % 1296, 2);
  if (expect !== nameHash) return { ok: false, reason: "नाम इस प्रमाणपत्र से मेल नहीं खाता" };
  if (setId < 1 || setId > SET_COUNT) return { ok: false, reason: "अज्ञात सेट-संख्या" };
  const date = new Date(new Date("2024-01-01").getTime() + days * 86400000).toISOString().slice(0, 10);
  return { ok: true, info: { setId, date, score } };
}

/* ── प्रगति-सारांश ── */
export function progressSummary() {
  const all = getAttempts();
  const values = Object.values(all);
  return {
    attempted: values.length,
    passed: values.filter((v) => v.passed).length,
    failed: values.filter((v) => !v.passed).length,
    pending: SET_COUNT - values.length,
    total: SET_COUNT,
  };
}

export { TOPICS };
