"use client";

import { useEffect } from "react";

/** Service Worker पंजीकरण — ऑफ़लाइन सहायता हेतु */
export default function SiteReady() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
