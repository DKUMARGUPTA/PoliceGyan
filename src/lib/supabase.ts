"use client";

/* Supabase client — bookmarks, progress-sync व exam-verification हेतु।
   Publishable key public-safe है (RLS policies डेटा रक्षा करती हैं)।
   Offline/fail पर सुविधाएँ स्वतः छिप जाती हैं — साइट पहले जैसी चलती है। */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const SUPABASE_READY = Boolean(URL_ && KEY);

export const supabase: SupabaseClient | null = SUPABASE_READY
  ? createClient(URL_!, KEY!, { auth: { persistSession: false } })
  : null;

export interface Bookmark {
  id: string;
  device_id: string;
  item_type: string;
  item_id: string;
  title: string;
  url: string;
  created_at: string;
}

/** डिवाइस-ID — localStorage में स्थायी, बिना साइन-इन पहचान */
export function getDeviceId(): string {
  if (typeof window === "undefined") return "";
  try {
    let d = localStorage.getItem("pg-device");
    if (!d) {
      d =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : "pg-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem("pg-device", d);
    }
    return d;
  } catch {
    return "anonymous";
  }
}

let bmCache: Bookmark[] | null = null;
let bmPromise: Promise<Bookmark[]> | null = null;

/** डिवाइस के सभी बुकमार्क — एक बार लोड, फिर कैश */
export async function getBookmarks(): Promise<Bookmark[]> {
  if (!supabase) return [];
  if (bmCache) return bmCache;
  if (!bmPromise) {
    bmPromise = (async () => {
      const { data, error } = await supabase
        .from("bookmarks")
        .select("*")
        .eq("device_id", getDeviceId())
        .order("created_at", { ascending: false });
      const list: Bookmark[] = error ? [] : ((data ?? []) as Bookmark[]);
      bmCache = list;
      return list;
    })();
  }
  return bmPromise;
}

function invalidate() {
  bmCache = null;
  bmPromise = null;
}

export async function addBookmark(item: { type: string; id: string; title: string; url: string }): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from("bookmarks").insert({
    device_id: getDeviceId(),
    item_type: item.type,
    item_id: item.id,
    title: item.title,
    url: item.url,
  });
  invalidate();
  return !error;
}

export async function removeBookmark(item: { type: string; id: string }): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("device_id", getDeviceId())
    .eq("item_type", item.type)
    .eq("item_id", item.id);
  invalidate();
  return !error;
}

export async function isBookmarked(type: string, id: string): Promise<boolean> {
  const list = await getBookmarks();
  return list.some((b) => b.item_type === type && b.item_id === id);
}

/** क्विज़-प्रयास का cloud-sync — शुरुआत से ही sync न हो तो भी साइट चलती है */
export async function syncAttempt(d: {
  mode: string;
  cat: string;
  score: number;
  total: number;
  pct: number;
  seconds: number;
}): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from("quiz_attempts").insert({
      device_id: getDeviceId(),
      mode: d.mode,
      cat: d.cat.slice(0, 120),
      score: d.score,
      total: d.total,
      pct: d.pct,
      seconds: d.seconds,
    });
    return !error;
  } catch {
    return false;
  }
}
