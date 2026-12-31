"use client";

/* Supabase Auth — passwordless (magic-link/OTP) साइन-इन।
   डिज़ाइन-लक्ष्य: न्यूनतम DB लोड —
   · बिना साइन-इन: पूरी साइट localStorage से, 0 DB कॉल (बुकमार्क-क्रिया छोड़)
   · साइन-इन पर: एक बार device→account माइग्रेशन (single batch)
   · कोई polling/realtime नहीं — reads केवल bookmarks-पेज पर (session-cached) */

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, SUPABASE_READY } from "./supabase";

interface AuthCtx {
  user: User | null;
  ready: boolean;
  sendOtp: (email: string) => Promise<{ ok: boolean; msg: string }>;
  verifyOtp: (email: string, token: string) => Promise<{ ok: boolean; msg: string }>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  user: null,
  ready: true,
  sendOtp: async () => ({ ok: false, msg: "auth उपलब्ध नहीं" }),
  verifyOtp: async () => ({ ok: false, msg: "auth उपलब्ध नहीं" }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(SUPABASE_READY ? false : true);

  useEffect(() => {
    if (!SUPABASE_READY || !supabase) return;
    supabase.auth
      .getSession()
      .then(({ data }) => setUser(data.session?.user ?? null))
      .catch(() => {})
      .finally(() => setReady(true));

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "SIGNED_IN" && session?.user) {
        // एक बार: device-डेटा → account (client-side, single batch, DB लोग न्यूनतम)
        import("./supabase").then((m) => m.migrateDeviceToUser(session.user.id).catch(() => {}));
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function sendOtp(email: string): Promise<{ ok: boolean; msg: string }> {
    if (!SUPABASE_READY || !supabase) return { ok: false, msg: "Auth उपलब्ध नहीं" };
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined },
    });
    if (error) return { ok: false, msg: error.message };
    return { ok: true, msg: "ईमेल भेजा गया — लिंक/कोड जाँचें (spam फ़ोल्डर भी)" };
  }

  async function verifyOtp(email: string, token: string): Promise<{ ok: boolean; msg: string }> {
    if (!SUPABASE_READY || !supabase) return { ok: false, msg: "Auth उपलब्ध नहीं" };
    const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    if (error) return { ok: false, msg: error.message };
    return { ok: true, msg: "स्वागत है!" };
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut().catch(() => {});
  }

  return <Ctx.Provider value={{ user, ready, sendOtp, verifyOtp, signOut }}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthCtx {
  return useContext(Ctx);
}
