import q01 from "./q01.json";
import q02 from "./q02.json";
import q03 from "./q03.json";
import q04 from "./q04.json";
import q05 from "./q05.json";
import q06 from "./q06.json";
import q07 from "./q07.json";
import q08 from "./q08.json";
import q09 from "./q09.json";
import q10 from "./q10.json";
import q11 from "./q11.json";
import q12 from "./q12.json";
import q13 from "./q13.json";
import q14 from "./q14.json";
import q15 from "./q15.json";
import q16 from "./q16.json";
import q17 from "./q17.json";
import q18 from "./q18.json";
import q19 from "./q19.json";
import q20 from "./q20.json";
import q21 from "./q21.json";
import q22 from "./q22.json";
import q23 from "./q23.json";
import q24 from "./q24.json";
import q25 from "./q25.json";
import q26 from "./q26.json";
import q27 from "./q27.json";
import q28 from "./q28.json";
import q29 from "./q29.json";
import q30 from "./q30.json";

export interface Question {
  id: string;
  cat: string;
  q: string;
  short: string;
  body: string;
  secs: string[];
  tags: string[];
}

export const QUESTIONS: Question[] = [
  q01, q02, q03, q04, q05, q06, q07, q08, q09, q10,
  q11, q12, q13, q14, q15, q16, q17, q18, q19, q20,
  q21, q22, q23, q24, q25, q26, q27, q28, q29, q30,
];

export const QUESTION_CATS = Array.from(new Set(QUESTIONS.map((x) => x.cat)));
