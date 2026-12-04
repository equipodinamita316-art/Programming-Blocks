"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { setActiveScope } from "@/lib/storage";

type SessionCtx = {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<SessionCtx>({ user: null, loading: true, signOut: async () => {}, refresh: async () => {} });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      setActiveScope(data.user?.id ?? null);
      setUser(data.user);
    } catch {
      setActiveScope(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let live = true;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (live) {
        setActiveScope(data.user?.id ?? null);
        setUser(data.user);
        setLoading(false);
      }
    }).catch(() => {
      if (live) {
        setActiveScope(null);
        setUser(null);
        setLoading(false);
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      if (live) {
        setActiveScope(session?.user?.id ?? null);
        setUser(session?.user || null);
        setLoading(false);
      }
    });
    return () => { live = false; sub.subscription.unsubscribe(); };
  }, []);

  const signOut = useCallback(async () => {
    setActiveScope(null);
    try {
      await createClient().auth.signOut();
    } finally {
      setUser(null);
    }
  }, []);

  return <Ctx.Provider value={{ user, loading, signOut, refresh }}>{children}</Ctx.Provider>;
}

export function useSession() {
  return useContext(Ctx);
}

export function appUrl() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}
