"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Bloqui } from "./Bloqui";
import { Icon, type IconName } from "./Icon";
import { LegacyImportBanner } from "./LegacyImportBanner";
import { BlockwebSplashLoader } from "./LoadingStates";
import { LECCIONES } from "@/data/cursos";
import {
  getAvatarById,
  getBloquiAvatarDataUri,
  getSelectedAvatarId,
  subscribeAvatar,
} from "@/lib/avatars";
import { getCourseProgress, getDone, getLevel, getXP } from "@/lib/store";
import { SCOPE_EVENT } from "@/lib/storage";
import { useSession } from "@/lib/supabase/session";

function subscribeXP(callback: () => void) {
  window.addEventListener("bw-xp", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(SCOPE_EVENT, callback);
  return () => {
    window.removeEventListener("bw-xp", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(SCOPE_EVENT, callback);
  };
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<BlockwebSplashLoader />}>
      <ShellInner>{children}</ShellInner>
    </Suspense>
  );
}

function ShellInner({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const router = useRouter();
  const { user, loading, signOut } = useSession();
  const xp = useSyncExternalStore(
    subscribeXP,
    () => (loading ? 0 : getXP()),
    () => 0,
  );
  const doneCount = useSyncExternalStore(
    subscribeXP,
    () => (loading ? 0 : getDone().length),
    () => 0,
  );
  const totalLessons = LECCIONES.length;
  const lessonPct =
    totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
  const courseProgress = loading ? [] : getCourseProgress();
  const [profileOpen, setProfileOpen] = useState(false);
  const [dailyOpen, setDailyOpen] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const desktopDailyRef = useRef<HTMLDivElement>(null);
  const mobileDailyRef = useRef<HTMLDivElement>(null);

  const dailyMissions = [
    { id: "d1", title: "Completa 1 lección hoy", progress: 0, total: 1, xp: 20 },
    { id: "d2", title: "Supera 1 Quiz al 100%", progress: 0, total: 1, xp: 30 },
    { id: "d3", title: "Vence a 1 Boss Final", progress: 0, total: 1, xp: 50 },
  ];
  const dailyDone = dailyMissions.filter((m) => m.progress >= m.total).length;

  const selectedAvatarId = useSyncExternalStore(
    subscribeAvatar,
    () =>
      getSelectedAvatarId(
        user?.user_metadata?.avatar_id as string | undefined,
      ),
    () => "bloqui-oro",
  );
  const avatarUrl = getBloquiAvatarDataUri(
    getAvatarById(selectedAvatarId).color,
  );
  const displayName =
    (user?.user_metadata?.nombre as string | undefined) ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email ||
    "Invitado";

  const salir = async () => {
    setProfileOpen(false);
    await signOut();
    router.replace("/login");
  };

  // Cierre de menús (perfil y misiones diarias) con Esc o clic fuera
  useEffect(() => {
    if (!profileOpen && !dailyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfileOpen(false);
        setDailyOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        profileOpen &&
        (!desktopMenuRef.current || !desktopMenuRef.current.contains(target)) &&
        (!mobileMenuRef.current || !mobileMenuRef.current.contains(target))
      ) {
        setProfileOpen(false);
      }
      if (
        dailyOpen &&
        (!desktopDailyRef.current || !desktopDailyRef.current.contains(target)) &&
        (!mobileDailyRef.current || !mobileDailyRef.current.contains(target))
      ) {
        setDailyOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [profileOpen, dailyOpen]);

  const nav: { href: string; label: string; icon: IconName }[] = [
    { href: "/dashboard", label: "Aprender", icon: "map" },
    { href: "/playground", label: "Crear", icon: "blocks" },
    { href: "/proyectos", label: "Biblioteca", icon: "book" },
    { href: "/certificado", label: "Certificado", icon: "graduation" },
  ];

  const focusMode =
    path.startsWith("/aprender/") || path.startsWith("/examen/");

  const privateRoute =
    path.startsWith("/dashboard") ||
    path.startsWith("/aprender/") ||
    path.startsWith("/examen/") ||
    path.startsWith("/playground") ||
    path.startsWith("/proyectos") ||
    path.startsWith("/certificado") ||
    path.startsWith("/cuenta");

  // No renderices páginas privadas hasta fijar el scope del usuario real.
  if (loading && privateRoute) {
    return <BlockwebSplashLoader />;
  }

  // --- Modo enfoque: tira mínima, única salida al dashboard ---
  if (focusMode) {
    const activeLesson = LECCIONES.find((l) => path.endsWith(`/${l.id}`));
    return (
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b-4 border-[#1a1523] bg-[var(--background)] px-3 py-2 md:px-5">
          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-white px-3 py-1 text-xs font-extrabold hover:bg-black/5 sm:text-sm"
            >
              <Icon name="arrowLeft" size={16} />
              <span>Salir de la lección</span>
            </Link>
            <span className="hidden md:flex items-center gap-2 font-display text-lg font-extrabold">
              <Bloqui size={28} />
            </span>
          </div>

          <div className="min-w-0 text-center">
            {activeLesson ? (
              <h1 className="truncate font-display text-sm font-black text-[#1a1523] sm:text-lg md:text-xl">
                {activeLesson.orden}. {activeLesson.titulo}
              </h1>
            ) : (
              <span className="font-display text-base font-black text-[#1a1523]">
                BLOCKWEB
              </span>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 text-sm font-bold">
            <span className="rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-2.5 py-0.5 font-display text-xs font-black text-[#1a1523] tabular-nums">
              {xp} XP
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-6 py-3 md:py-4">
          <div key={`${user?.id ?? "guest"}-${path}`} className="animate-bw-page-in">
            {children}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar escritorio (sin barra lateral izquierda) */}
        <header className="hidden lg:flex sticky top-0 z-20 items-center gap-4 border-b-4 border-[#1a1523] bg-[var(--background)]/95 backdrop-blur-xs px-6 py-2.5">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Bloqui size={36} />
            <span className="font-display text-2xl font-extrabold tracking-tight">
              BLOCKWEB
            </span>
          </Link>

          <nav
            aria-label="Navegación rápida"
            className="ml-4 flex items-center gap-1.5"
          >
            {nav.map((n) => {
              const active = path.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 font-display text-sm font-extrabold transition-colors ${
                    active
                      ? "border-[#1a1523] bg-[#1a1523] text-white"
                      : "border-transparent text-[#1a1523] hover:border-[#1a1523] hover:bg-white"
                  }`}
                >
                  <Icon name={n.icon} size={16} />
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div
              className="flex items-center gap-2 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-1.5 font-display text-xs font-black text-[#1a1523] block-shadow-sm tabular-nums"
              title={`Nivel actual: ${getLevel(xp)}`}
            >
              <Icon name="sparkles" size={15} />
              <span>{xp} XP</span>
              <span className="border-l-2 border-[#1a1523]/30 pl-2">
                {getLevel(xp)}
              </span>
            </div>

            {/* Botón de Misiones (solo símbolo, sin fondo negro al hacer clic) */}
            <div ref={desktopDailyRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setDailyOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label="Misiones y progreso"
                aria-expanded={dailyOpen}
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-white text-[#1a1523] hover:bg-[#fff8ec] transition-colors block-shadow-sm"
              >
                <Icon name="target" size={18} className="text-[#1a1523]" />
              </button>

              {dailyOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white p-3.5 shadow-[4px_4px_0_#1a1523] z-50">
                  {/* Progreso de las lecciones integrado */}
                  <div className="border-b-2 border-[#1a1523]/10 pb-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-black text-[#1a1523]">
                      <span className="flex items-center gap-1.5 font-display text-sm">
                        <Icon name="map" size={15} className="text-[#22C55E]" />
                        Progreso de lecciones
                      </span>
                      <span className="tabular-nums">
                        {doneCount}/{totalLessons} ({lessonPct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-3 w-full overflow-hidden rounded-full border-2 border-[#1a1523] bg-[#fff8ec]">
                      <div
                        className="h-full rounded-full bg-[#22C55E] transition-all duration-500"
                        style={{
                          width: `${Math.max(lessonPct, doneCount > 0 ? 4 : 0)}%`,
                        }}
                      />
                    </div>
                    {courseProgress.length > 0 && (
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        {courseProgress.map((c) => {
                          const color =
                            c.slug === "html"
                              ? "#FF6B35"
                              : c.slug === "css"
                                ? "#2563EB"
                                : "#FFC700";
                          const cPct =
                            c.total > 0 ? Math.round((c.done / c.total) * 100) : 0;
                          return (
                            <div
                              key={c.slug}
                              className="rounded-lg border border-[#1a1523]/15 bg-[#fff8ec] px-2 py-1"
                            >
                              <div className="flex items-center justify-between text-[10px] font-black uppercase text-[#1a1523]">
                                <span>{c.slug}</span>
                                <span className="tabular-nums">
                                  {c.done}/{c.total}
                                </span>
                              </div>
                              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${cPct}%`,
                                    backgroundColor: color,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Misiones diarias */}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-display text-sm font-black text-[#1a1523]">
                      <Icon name="target" size={16} className="text-[#FF6B35]" />
                      <span>Misiones diarias</span>
                    </div>
                    <span className="rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-2 py-0.5 text-[11px] font-black text-[#1a1523] tabular-nums">
                      {dailyDone}/{dailyMissions.length}
                    </span>
                  </div>

                  {/* Barra de progreso general de misiones diarias */}
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-[#1a1523] bg-[#fff8ec]">
                    <div
                      className="h-full rounded-full bg-[#FF6B35] transition-all"
                      style={{
                        width: `${Math.round((dailyDone / dailyMissions.length) * 100)}%`,
                      }}
                    />
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    {dailyMissions.map((m) => {
                      const pct = Math.min(100, Math.round((m.progress / m.total) * 100));
                      return (
                        <div
                          key={m.id}
                          className="rounded-xl border-2 border-[#1a1523]/15 bg-[#fff8ec] p-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#1a1523]">
                              {m.title}
                            </span>
                            <span className="shrink-0 rounded-lg border border-[#1a1523] bg-[#FFC700] px-1.5 py-0.5 text-[11px] font-black text-[#1a1523]">
                              +{m.xp} XP
                            </span>
                          </div>
                          <div className="mt-1.5 flex items-center gap-2">
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/10">
                              <div
                                className="h-full rounded-full bg-[#22C55E] transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-black tabular-nums text-[#1a1523]/70">
                              {m.progress}/{m.total}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {user ? (
              <div ref={desktopMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setDailyOpen(false);
                  }}
                  aria-label="Menú de perfil"
                  aria-expanded={profileOpen}
                  className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#1a1523] bg-white block-shadow-sm transition-transform hover:scale-105"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    className="h-full w-full object-cover"
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white p-1.5 shadow-[4px_4px_0_#1a1523] z-50">
                    <div className="border-b-2 border-[#1a1523]/10 px-3 py-2">
                      <p className="truncate font-display text-xs font-black text-[#1a1523]">
                        {displayName}
                      </p>
                      {user.email && (
                        <p className="truncate text-[11px] font-bold text-[#1a1523]/60">
                          {user.email}
                        </p>
                      )}
                    </div>
                    <Link
                      href="/cuenta"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold text-[#1a1523] hover:bg-[#fff8ec]"
                    >
                      <Icon name="user" size={15} />
                      Cuenta
                    </Link>
                    <button
                      type="button"
                      onClick={salir}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-extrabold text-red-600 hover:bg-red-50"
                    >
                      <Icon name="logout" size={15} />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              !loading && (
                <Link
                  href="/login"
                  className="brutal-btn flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-3.5 py-1.5 text-xs font-extrabold text-white"
                >
                  <Icon name="key" size={14} />
                  Entrar
                </Link>
              )
            )}
          </div>
        </header>

        {/* Topbar móvil/tablet */}
        <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between border-b-4 border-[#1a1523] bg-[var(--background)] px-4 py-2.5">
          <Link href="/" className="flex items-center gap-2">
            <Bloqui size={36} />
            <span className="font-display text-xl font-extrabold tracking-tight">
              BLOCKWEB
            </span>
          </Link>
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="flex items-center gap-1 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-2.5 py-1 font-display text-xs font-black text-[#1a1523] block-shadow-sm tabular-nums">
              <Icon name="sparkles" size={13} />
              {xp} XP
            </span>

            {/* Botón de Misiones en móvil (solo símbolo, sin fondo negro al hacer clic) */}
            <div ref={mobileDailyRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setDailyOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label="Misiones y progreso"
                aria-expanded={dailyOpen}
                className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-white text-[#1a1523] hover:bg-[#fff8ec] block-shadow-sm"
              >
                <Icon name="target" size={16} className="text-[#1a1523]" />
              </button>

              {dailyOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white p-3 shadow-[4px_4px_0_#1a1523] z-50">
                  {/* Progreso de las lecciones integrado */}
                  <div className="border-b-2 border-[#1a1523]/10 pb-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-black text-[#1a1523]">
                      <span className="flex items-center gap-1.5 font-display">
                        <Icon name="map" size={14} className="text-[#22C55E]" />
                        Progreso de lecciones
                      </span>
                      <span className="tabular-nums">
                        {doneCount}/{totalLessons} ({lessonPct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#1a1523] bg-[#fff8ec]">
                      <div
                        className="h-full rounded-full bg-[#22C55E] transition-all duration-500"
                        style={{
                          width: `${Math.max(lessonPct, doneCount > 0 ? 4 : 0)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-display text-xs font-black text-[#1a1523]">
                      <Icon name="target" size={15} className="text-[#FF6B35]" />
                      <span>Misiones diarias</span>
                    </div>
                    <span className="rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-2 py-0.5 text-[11px] font-black text-[#1a1523] tabular-nums">
                      {dailyDone}/{dailyMissions.length}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full border border-[#1a1523] bg-[#fff8ec]">
                    <div
                      className="h-full rounded-full bg-[#FF6B35] transition-all"
                      style={{
                        width: `${Math.round((dailyDone / dailyMissions.length) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="mt-2.5 flex flex-col gap-2">
                    {dailyMissions.map((m) => {
                      const pct = Math.min(100, Math.round((m.progress / m.total) * 100));
                      return (
                        <div
                          key={m.id}
                          className="rounded-xl border-2 border-[#1a1523]/15 bg-[#fff8ec] p-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#1a1523]">
                              {m.title}
                            </span>
                            <span className="shrink-0 rounded-lg border border-[#1a1523] bg-[#FFC700] px-1.5 py-0.5 text-[10px] font-black text-[#1a1523]">
                              +{m.xp} XP
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
                              <div
                                className="h-full rounded-full bg-[#22C55E] transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-black tabular-nums text-[#1a1523]/70">
                              {m.progress}/{m.total}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {!user && !loading && (
              <Link
                href="/login"
                className="rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] text-white px-2.5 py-1 text-xs font-extrabold block-shadow-sm"
              >
                Entrar
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 pb-24 lg:pb-10 w-full max-w-[1360px] mx-auto px-4 md:px-6 py-5 md:py-8">
          {user && <LegacyImportBanner key={`legacy-${user.id}`} />}
          <div key={`${user?.id ?? "guest"}-${path}`} className="animate-bw-page-in">
            {children}
          </div>
          <footer className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-3 border-[#1a1523] pt-5 text-xs font-bold text-[#1a1523]">
            <div className="flex items-center gap-2.5">
              <Bloqui size={26} />
              <span>
                © 2026 <strong>BLOCKWEB</strong> · Aprende HTML, CSS y JS con
                bloques reales
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/privacidad"
                className="underline decoration-2 underline-offset-3 hover:text-[#FF6B35]"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos"
                className="underline decoration-2 underline-offset-3 hover:text-[#FF6B35]"
              >
                Términos
              </Link>
              <Link
                href="/cookies"
                className="underline decoration-2 underline-offset-3 hover:text-[#FF6B35]"
              >
                Cookies
              </Link>
              <Link
                href="/contacto"
                className="underline decoration-2 underline-offset-3 hover:text-[#FF6B35]"
              >
                Contacto
              </Link>
              {user && (
                <Link
                  href="/cuenta"
                  className="underline decoration-2 underline-offset-3 hover:text-[#FF6B35]"
                >
                  Mi cuenta
                </Link>
              )}
            </div>
          </footer>
        </main>

        {/* Bottom bar móvil (con círculo de perfil al lado de Certificado) */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-20 grid grid-cols-5 border-t-4 border-[#1a1523] bg-[var(--background)]">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex flex-col items-center justify-center py-2 text-xs font-bold ${path.startsWith(n.href) ? "bg-black/5" : ""}`}
            >
              <Icon name={n.icon} size={22} />
              {n.label}
            </Link>
          ))}

          <div
            ref={mobileMenuRef}
            className="relative flex items-center justify-center py-1.5"
          >
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setDailyOpen(false);
                  }}
                  aria-label="Menú de perfil"
                  aria-expanded={profileOpen}
                  className={`flex flex-col items-center justify-center gap-0.5 text-xs font-bold ${
                    path.startsWith("/cuenta") ? "text-[#FF6B35]" : ""
                  }`}
                >
                  <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-[#1a1523] bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span>Perfil</span>
                </button>

                {profileOpen && (
                  <div className="absolute bottom-full right-2 mb-2 w-52 overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white p-1.5 shadow-[4px_4px_0_#1a1523] z-50">
                    <div className="border-b-2 border-[#1a1523]/10 px-3 py-2">
                      <p className="truncate font-display text-xs font-black text-[#1a1523]">
                        {displayName}
                      </p>
                      {user.email && (
                        <p className="truncate text-[11px] font-bold text-[#1a1523]/60">
                          {user.email}
                        </p>
                      )}
                    </div>
                    <Link
                      href="/cuenta"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold text-[#1a1523] hover:bg-[#fff8ec]"
                    >
                      <Icon name="user" size={15} />
                      Cuenta
                    </Link>
                    <button
                      type="button"
                      onClick={salir}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-extrabold text-red-600 hover:bg-red-50"
                    >
                      <Icon name="logout" size={15} />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                href="/login"
                className="flex flex-col items-center justify-center gap-0.5 text-xs font-bold"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1a1523] bg-[#FF6B35] text-white">
                  <Icon name="user" size={15} />
                </span>
                <span>Entrar</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
