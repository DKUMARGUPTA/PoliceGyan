#!/usr/bin/env node
/**
 * granth-index.json पुनर्जनित्र — granth.json (एकमात्र स्रोत) से चैट-सूचकांक बनाता है।
 * उपयोग: node scripts/gen-granth-index.mjs
 * नियम: शीर्षक पूरे रखें जाते हैं (truncation नहीं); g = पाठ-अंश (170), सूची-g = 400, प्रस्तावना पूरी।
 */
import { readFileSync, writeFileSync } from "fs";

const granth = JSON.parse(readFileSync(new URL("../src/data/granth.json", import.meta.url), "utf8"));

const a = [];
for (const p of granth.parts) {
  for (const art of p.articles) {
    a.push({
      no: art.no,
      part: p.part,
      t: art.title,
      g: art.text.slice(0, 170),
      hi: p.hi,
    });
  }
}
const sched = granth.schedules.map((s) => ({
  n: s.n,
  hi: s.hi,
  tEn: s.titleEn,
  g: s.text.slice(0, 400),
}));
const out = { a, pre: granth.preamble, sched };

writeFileSync(new URL("../src/data/granth-index.json", import.meta.url), JSON.stringify(out) + "\n");
console.log(`granth-index.json: ${a.length} अनुच्छेद · ${sched.length} अनुसूची · प्रस्तावना ${out.pre.length} chars`);
