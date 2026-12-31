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
/** मालिक-कुंजी: साइन-इन हो तो user.id, वरना device-id — RLS इसी से बाँधता है */
export async function getOwnerKey(): Promise<string> {
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user?.id;
      if (uid) return uid;
    } catch {}
  }
  return getDeviceId();
}

/** साइन-इन पर एक बार: device-पंक्तियों को account में बदलें (दो batch कॉल, फिर कभी नहीं) */
export async function migrateDeviceToUser(userId: string): Promise<void> {
  if (!supabase || typeof window === "undefined") return;
  try {
    if (localStorage.getItem("pg-migrated-" + userId)) return;
    const dev = getDeviceId();
    const { data: rows } = await supabase
      .from("bookmarks")
      .select("item_type, item_id, title, url")
      .eq("device_id", dev);
    if (rows && rows.length) {
      const payload = rows.map((r) => ({ ...r, owner_key: userId }));
      await supabase.from("bookmarks").upsert(payload, { onConflict: "owner_key,item_type,item_id", ignoreDuplicates: true });
      await supabase.from("bookmarks").delete().eq("device_id", dev);
    }
    localStorage.setItem("pg-migrated-" + userId, "1");
  } catch {}
}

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
let bmOwner: string | null = null;

/** डिवाइस के सभी बुकमार्क — एक बार लोड, फिर कैश */
export async function getBookmarks(): Promise<Bookmark[]> {
  if (!supabase) return [];
  const owner = await getOwnerKey();
  if (bmCache && bmOwner === owner) return bmCache;
  const { data, error } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("owner_key", owner)
    .order("created_at", { ascending: false });
  const list: Bookmark[] = error ? [] : ((data ?? []) as Bookmark[]);
  bmCache = list;
  bmOwner = owner;
  return list;
}

function invalidate() {
  bmCache = null;
  bmOwner = null;
}

export async function addBookmark(item: { type: string; id: string; title: string; url: string }): Promise<boolean> {
  if (!supabase) return false;
  const owner = await getOwnerKey();
  const { error } = await supabase.from("bookmarks").insert({
    owner_key: owner,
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
  const owner = await getOwnerKey();
  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("owner_key", owner)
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
    const owner = await getOwnerKey();
    const { error } = await supabase.from("quiz_attempts").insert({
      owner_key: owner,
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
