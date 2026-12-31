"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Ico from "@/components/Ico";
import { PageHead, Empty } from "@/components/Blocks";
import { getBookmarks, removeBookmark, SUPABASE_READY, type Bookmark } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";

const TYPE_LABEL: Record<string, string> = {
  section: "धाराएँ",
  article: "संविधान लेख",
  amendment: "संशोधन",
  glossary: "शब्दावली",
  format: "प्रारूप",
};

export default function BookmarksClient() {
  const { user, ready: authReady } = useAuth();
  const [items, setItems] = useState<Bookmark[] | null>(null);
  const [busy, setBusy] = useState<string>("");

  const reload = useCallback(async () => {
    if (!SUPABASE_READY || !authReady) return;
    const list = await getBookmarks();
    setItems(list);
  }, [authReady]);

  useEffect(() => {
    reload();
  }, [reload, user?.id]);

  async function remove(item: Bookmark) {
    setBusy(item.id);
    await removeBookmark({ type: item.item_type, id: item.item_id });
    setItems((list) => (list ? list.filter((x) => x.id !== item.id) : []));
    setBusy("");
  }

  const grouped = useMemo(() => {
    const g: Record<string, Bookmark[]> = {};
    (items ?? []).forEach((b) => {
      (g[b.item_type] ||= []).push(b);
    });
    return g;
  }, [items]);

  return (
    <>
      <PageHead
        icon="star"
        title="मेरे बुकमार्क"
        sub="धारा-कार्ड, संविधान-लेख और संशोधन — बिना साइन-इन, डिवाइस-आधारित सहेजा गया संग्रह।"
      />

      <div className="wrap py-8">
        {!SUPABASE_READY && (
          <div className="card p-6 text-center text-sm text-muted">
            बुकमार्क-सुविधा के लिए Supabase कॉन्फ़िगरेशन उपलब्ध नहीं है (.env देखें)।
          </div>
        )}

        {SUPABASE_READY && items === null && (
          <div className="card p-8 text-center text-sm text-muted fade-up">बुकमार्क लोड हो रहे हैं…</div>
        )}

        {SUPABASE_READY && items !== null && items.length === 0 && (
          <Empty text="अभी कोई बुकमार्क नहीं — धारा-कार्ड या संविधान-लेख पर 'बुकमार्क' दबाकर सहेजें।" />
        )}

        {SUPABASE_READY &&
          items !== null &&
          Object.entries(grouped).map(([type, list]) => (
            <div key={type} className="mb-8">
              <h2 className="text-lg font-extrabold flex items-center gap-2.5 mb-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Ico n="star" s={16} />
                </span>
                {TYPE_LABEL[type] ?? type}
                <span className="text-[0.7rem] text-muted font-semibold">({list.length})</span>
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {list.map((b) => (
                  <div key={b.id} className="card p-4 flex items-start justify-between gap-3">
                    <Link href={b.url} className="min-w-0 flex-1 group">
                      <p className="font-semibold text-[0.9rem] leading-snug group-hover:text-[var(--accent)] transition-colors">
                        {b.title}
                      </p>
                      <p className="mt-1 text-[0.7rem] text-muted inline-flex items-center gap-1 hover:underline">
                        <Ico n="arrowRight" s={12} /> खोलें
                      </p>
                    </Link>
                    <button
                      onClick={() => remove(b)}
                      disabled={busy === b.id}
                      className="chip !text-[0.65rem] shrink-0"
                      aria-label="बुकमार्क हटाएँ"
                    >
                      {busy === b.id ? "…" : "हटाएँ"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

        <p className="mt-8 text-[0.7rem] leading-relaxed text-muted">
          ℹ️ बुकमार्क आपकी गुप्त डिवाइस-पहचान से जुड़े हैं — बिना लॉग-इन काम करते हैं। डिवाइस-डेटा साफ़ करने पर सूची खाली दिखेगी।
          {SUPABASE_READY ? "" : " (Supabase कॉन्फ़िगरेशन आवश्यक)"}
        </p>
      </div>
    </>
  );
}
