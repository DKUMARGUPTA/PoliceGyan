// सरल खोज सहायक — हिंदी/अंग्रेजी टोकन मिलान
const STOP = new Set([
  // romanized
  "hai", "hain", "ka", "ki", "ke", "kya", "aur", "ya", "se", "ko", "me", "mein", "the", "a", "an", "of", "in", "to", "is", "are",
  // देवनागरी सामान्य शब्द
  "है", "हैं", "हो", "होता", "होती", "होते", "का", "की", "के", "को", "से", "में", "पर", "क्या", "किस", "और", "या",
  "नहीं", "यह", "वह", "कर", "करे", "करें", "करना", "करता", "करती", "बताओ", "बताइए", "बताएं", "कैसे", "कब", "कहाँ",
  "वाला", "वाली", "लिए", "द्वारा", "एक", "सभी", "ही", "भी", "तो", "अब", "ने", "था", "थी", "थे",
]);

export function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^\u0900-\u097Fa-z0-9]+/g, " ")
    .split(" ")
    .filter((w) => w.length >= 2 && !STOP.has(w));
}

/** items[] को searchable fields के विरुद्ध स्कोर करके फ़िल्टर/सॉर्ट */
export function searchFilter<T>(items: T[], query: string, fields: (x: T) => string[]): T[] {
  const ts = tokens(query);
  if (!ts.length) return items;
  const scored = items
    .map((x) => {
      const hay = fields(x).join(" ").toLowerCase();
      let score = 0;
      for (const t of ts) {
        if (hay.includes(t)) score += hay.split(t).length;
      }
      return { x, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.map((r) => r.x);
}
