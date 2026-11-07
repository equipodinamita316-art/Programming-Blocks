import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = request.nextUrl.clone();
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const otpType = url.searchParams.get("type");
  const oauthError = url.searchParams.get("error") || url.searchParams.get("error_description");
  const rawNext = url.searchParams.get("next") || "/dashboard";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard";

  if (oauthError) {
    url.pathname = "/login";
    url.search = `?error=${encodeURIComponent("No se completó el inicio de sesión. Intenta de nuevo.")}`;
    return NextResponse.redirect(url);
  }

  if (code || (tokenHash && otpType)) {
    const supabase = await createClient();
    const { error } = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : await supabase.auth.verifyOtp({ token_hash: tokenHash!, type: otpType as EmailOtpType });
    if (error) {
      url.pathname = "/login";
      url.search = `?error=${encodeURIComponent(error.message)}`;
      return NextResponse.redirect(url);
    }
  }

  url.pathname = next;
  url.search = "";
  return NextResponse.redirect(url);
}
