import type { ExamItem, MCQ, LONG } from "./types";
import { TOPICS } from "./types";
import { BANK_A } from "./bank-a";
import { BANK_B } from "./bank-b";
import { BANK_C } from "./bank-c";
import { BANK_D } from "./bank-d";

export type { ExamItem, MCQ, LONG };
export { TOPICS };

export const EXAM_BANK: ExamItem[] = [...BANK_A, ...BANK_B, ...BANK_C, ...BANK_D];

export const MCQS: MCQ[] = EXAM_BANK.filter((x): x is MCQ => x.type === "m");
export const LONGS: LONG[] = EXAM_BANK.filter((x): x is LONG => x.type === "l");

export const topicName = (code: string) => TOPICS.find((t) => t.code === code)?.name ?? code;
