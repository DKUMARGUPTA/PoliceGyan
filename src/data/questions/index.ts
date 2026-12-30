// AUTO-GENERATED — 30 प्रश्न व्यक्तिगत फ़ाइलों में (scripts/split_questions.py से)
import s1 from "./s1.json";
import s2 from "./s2.json";
import s3 from "./s3.json";
import s4 from "./s4.json";
import s5 from "./s5.json";
import s6 from "./s6.json";
import s7 from "./s7.json";
import s8 from "./s8.json";
import s9 from "./s9.json";
import s10 from "./s10.json";
import s11 from "./s11.json";
import s12 from "./s12.json";
import s13 from "./s13.json";
import s14 from "./s14.json";
import s15 from "./s15.json";
import l1 from "./l1.json";
import l2 from "./l2.json";
import l3 from "./l3.json";
import l4 from "./l4.json";
import l5 from "./l5.json";
import l6 from "./l6.json";
import l7 from "./l7.json";
import l8 from "./l8.json";
import l9 from "./l9.json";
import l10 from "./l10.json";
import l11 from "./l11.json";
import l12 from "./l12.json";
import l13 from "./l13.json";
import l14 from "./l14.json";
import l15 from "./l15.json";

export interface QBlock {
  t: string;
  x?: any;
  head?: any;
  tag?: string;
}
export interface QItem {
  id: string;
  part: string;
  badge: string;
  title: string;
  en: string;
  blocks: QBlock[];
}

export const QUESTIONS: QItem[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15];
