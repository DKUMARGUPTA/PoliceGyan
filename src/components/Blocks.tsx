"use client";

import React, { useState } from "react";
import Ico from "./Ico";

/** पृष्ठ-शीर्ष — सभी आंतरिक पृष्ठों का आदर्श शीर्ष */
export function PageHead({
  icon,
  title,
  sub,
  children,
}: {
  icon: string;
  title: string;
  sub: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="hero-inner border-b border-[var(--line)] bg-gradient-to-b from-[var(--surface-2)] to-transparent">
      <div className="wrap py-9 md:py-12">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#3290bf] to-[#1c5a7d] text-white shadow-lg shadow-[#3290bf]/25">
            <Ico n={icon} s={26} strokeWidth={1.8} />
          </span>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm md:text-[0.95rem] text-muted max-w-3xl leading-relaxed">{sub}</p>
          </div>
        </div>
        {children && <div className="mt-5">{children}</div>}
      </div>
    </div>
  );
}

/** आँकड़ा-पट्टी */
export function Stat({ k, v, icon, hint }: { k: string; v: string; icon?: string; hint?: string }) {
  return (
    <div className="card card-lift p-4 flex items-center gap-3">
      {icon && (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Ico n={icon} s={20} />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xl font-extrabold leading-none">
          {v}
          {hint && <span className="text-xs font-medium text-muted"> {hint}</span>}
        </p>
        <p className="text-xs text-muted mt-1">{k}</p>
      </div>
    </div>
  );
}

/** सूचना-पट्टी */
export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "danger" | "ok";
  title?: string;
  children: React.ReactNode;
}) {
  const map = {
    info: ["var(--accent-soft)", "var(--accent)", "info"],
    warn: ["var(--warn-soft)", "var(--warn)", "alert"],
    danger: ["var(--danger-soft)", "var(--danger)", "alert"],
    ok: ["var(--ok-soft)", "var(--ok)", "checkCircle"],
  } as const;
  const [bg, fg, ic] = map[tone];
  return (
    <div className="rounded-xl p-3.5 pr-4 flex gap-2.5 text-[0.86rem] leading-relaxed" style={{ background: bg }}>
      <span className="shrink-0 mt-0.5" style={{ color: fg }}>
        <Ico n={ic} s={18} />
      </span>
      <div className="min-w-0">
        {title && <p className="font-bold" style={{ color: fg }}>{title}</p>}
        <div style={{ color: "var(--ink)" }}>{children}</div>
      </div>
    </div>
  );
}

/** कानून टैग */
export function LawTag({ law, old = false }: { law: string; old?: boolean }) {
  return <span className={`law ${old ? "law-old" : `law-${law}`}`}>{law}</span>;
}

/** स्रोत-चिप */
export function SrcChip({ href, label }: { href: string; label: string }) {
  return (
    <Linkish href={href} className="chip !text-[0.72rem] !py-1 !px-2.5" external>
      <Ico n="external" s={11} /> {label}
    </Linkish>
  );
}

import Link from "next/link";
export function Linkish({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** कॉपी बटन वाला कोड/उद्धर ब्लॉक */
export function CopyBox({ text, label }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {}
  };
  return (
    <div className="flex items-start justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
      <p className="text-[0.84rem] leading-relaxed whitespace-pre-wrap flex-1">{text}</p>
      <button
        onClick={copy}
        aria-label="कॉपी करें"
        className="shrink-0 grid h-8 w-8 place-items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
      >
        <Ico n={done ? "check" : "copy"} s={14} />
      </button>
    </div>
  );
}

/** रिक्त-स्थिति */
export function Empty({ text }: { text: string }) {
  return (
    <div className="card p-10 text-center text-muted">
      <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-[var(--surface-2)] mb-3">
        <Ico n="search" s={22} />
      </span>
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
}
