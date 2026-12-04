import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC = ["/", "/login", "/verify", "/p", "/privacidad", "/terminos", "/cookies", "/contacto"];

export async function proxy(request: NextRequest) {
  const res = NextResponse.next({ request });
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  if (!url || !anon) return res;

  const supabase = createServerClient(url, anon, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  if (path.startsWith("/_next")) return res;
  const isPublic = PUBLIC.some((p) => path === p || path.startsWith(p + "/")) || path.startsWith("/auth/");

  const host =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.host;
  const proto =
    request.headers.get("x-forwarded-proto") ||
    request.nextUrl.protocol.replace(":", "") ||
    "http";
  const origin = `${proto}://${host}`;

  if (!user && !isPublic) {
    return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(path)}`, origin));
  }
  if (user && path === "/login") {
    return NextResponse.redirect(new URL("/dashboard", origin));
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|.*\\.(?:svg|png|jpg|ico|webmanifest)).*)"],
};
