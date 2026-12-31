"use client";

import { useEffect, useState } from "react";
import Ico from "./Ico";
import { addBookmark, isBookmarked, removeBookmark } from "@/lib/supabase";

/** सार्वजनिक बुकमार्क-बटन — Supabase sync, offline-सहिष्णु (fail पर silent) */
export default function BookmarkBtn({
  type,
  id,
  title,
  url,
  label,
}: {
  type: string;
  id: string;
  title: string;
  url: string;
  label?: string;
}) {
  const [saved, setSaved] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    isBookmarked(type, id)
      .then((v) => live && setSaved(v))
      .catch(() => live && setSaved(false));
    return () => {
      live = false;
    };
  }, [type, id]);

  async function toggle() {
    if (busy || saved === null) return;
    setBusy(true);
    try {
      if (saved) setSaved(!(await removeBookmark({ type, id })));
      else
        setSaved(
          await addBookmark({
            type,
            id,
            title: title.slice(0, 200),
            url,
          })
        );
    } catch {}
    setBusy(false);
  }

  if (saved === null) return null; // Supabase अनुपलब्ध → बटन नहीं

  return (
    <button
      onClick={toggle}
      disabled={busy}
      className={`chip !text-[0.68rem] ${saved ? "!text-[var(--accent)] !border-[var(--accent)]" : ""}`}
      aria-label={saved ? "बुकमार्क हटाएँ" : "बुकमार्क करें"}
      title={saved ? "बुकमार्क हटाएँ" : "बुकमार्क करें"}
    >
      <Ico n={saved ? "check" : "star"} s={12} /> {saved ? "सहेजा" : label ?? "बुकमार्क"}
    </button>
  );
}
