import { createClient as createBrowserSsrClient } from "./supabase/client";
import { createClient as createJsClient } from "@supabase/supabase-js";

const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase =
  url && anon
    ? typeof window !== "undefined"
      ? createBrowserSsrClient()
      : createJsClient(url, anon)
    : null;
