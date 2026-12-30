"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/config";

export default function Navbar({ nav }: { nav: { href: string; label: string }[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold text-brand">{SITE.name}</span>
            <span className="block text-[10px] font-semibold text-brand-muted -mt-0.5">{SITE.tagline}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                path === n.href
                  ? "bg-brand-accent/10 text-brand-accent"
                  : "text-brand-mid hover:bg-brand-stripe hover:text-brand"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/chat" className="btn-primary hidden sm:inline-flex !py-1.5 !px-3 shrink-0">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          सहायक
        </Link>

        <button
          className="lg:hidden rounded-lg border border-brand-line p-2 text-brand"
          onClick={() => setOpen(!open)}
          aria-label="मेनू"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-brand-line bg-white">
          <div className="container-page grid grid-cols-2 gap-1 py-3">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  path === n.href ? "bg-brand-accent/10 text-brand-accent" : "text-brand-mid"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
