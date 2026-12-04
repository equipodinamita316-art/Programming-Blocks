"use client";

import Link from "next/link";
import { CURSOS, LECCIONES, DIFICULTAD_META, type Leccion } from "@/data/cursos";
import {
  getDone,
  getCourseProgress,
  isLessonUnlocked,
  prevPendingLesson,
  mergeLocalToCloud,
  type CursoSlug,
} from "@/lib/store";
import { useSession } from "@/lib/supabase/session";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { PERSONAJES, TUTOR_POR_CURSO } from "@/lib/tutores";

const ORDER: readonly CursoSlug[] = ["html", "css", "js"] as const;

// 3 imágenes estáticas en orden (imagen 1 -> imagen 2 -> imagen 3) por cada curso
const PATH_IMAGES: Record<
  CursoSlug,
  readonly { src: string; alt: string; idx: number; side: "left" | "right" }[]
> = {
  html: [
    {
      src: "/blokis/web/path/html/imagen1.png",
      alt: "Buba iniciando la construcción con su pala",
      idx: 2,
      side: "right",
    },
    {
      src: "/blokis/web/path/html/imagen2.png",
      alt: "Buba avanzando con su carretilla de obra",
      idx: 9,
      side: "left",
    },
    {
      src: "/blokis/web/path/html/imagen3.png",
      alt: "Buba admirando el muro terminado",
      idx: 16,
      side: "right",
    },
  ],
  css: [
    {
      src: "/blokis/web/path/css/imagen1.png",
      alt: "Beny preparando su pincel y colores",
      idx: 3,
      side: "right",
    },
    {
      src: "/blokis/web/path/css/imagen2.png",
      alt: "Beny pintando el diseño en su lienzo",
      idx: 11,
      side: "left",
    },
    {
      src: "/blokis/web/path/css/imagen3.png",
      alt: "Beny celebrando su obra terminada",
      idx: 19,
      side: "right",
    },
  ],
  js: [
    {
      src: "/blokis/web/path/js/imagen1.png",
      alt: "Bloqui acercándose a la palanca de control",
      idx: 4,
      side: "right",
    },
    {
      src: "/blokis/web/path/js/imagen2.png",
      alt: "Bloqui activando la máquina interactiva",
      idx: 14,
      side: "left",
    },
    {
      src: "/blokis/web/path/js/imagen3.png",
      alt: "Bloqui celebrando la lógica en marcha",
      idx: 24,
      side: "right",
    },
  ],
};

const WORLD_THEME: Record<
  CursoSlug,
  {
    worldNum: number;
    badgeBg: string;
    badgeText: string;
    cardTint: string;
    nodeBg: string;
    nodeText: string;
    accentSoft: string;
    subtitulo: string;
    descripcion: string;
  }
> = {
  html: {
    worldNum: 1,
    badgeBg: "#FF6B35",
    badgeText: "#1a1523",
    cardTint: "#FFF3E8",
    nodeBg: "#FF6B35",
    nodeText: "#1a1523",
    accentSoft: "#FFE0C7",
    subtitulo: "Los cimientos de la web",
    descripcion:
      "Junto a Buba construirás la estructura real de tus páginas: textos, enlaces, imágenes, tablas, audio, video y formularios.",
  },
  css: {
    worldNum: 2,
    badgeBg: "#2563EB",
    badgeText: "#ffffff",
    cardTint: "#EEF5FF",
    nodeBg: "#2563EB",
    nodeText: "#ffffff",
    accentSoft: "#DBEAFE",
    subtitulo: "Diseño, color y movimiento",
    descripcion:
      "Con Beny darás estilo profesional a cada bloque: paletas de color, tipografías, cajas, Flexbox, Grid y animaciones.",
  },
  js: {
    worldNum: 3,
    badgeBg: "#FFC700",
    badgeText: "#1a1523",
    cardTint: "#FFFBEB",
    nodeBg: "#FFC700",
    nodeText: "#1a1523",
    accentSoft: "#FEF08A",
    subtitulo: "Lógica e interactividad",
    descripcion:
      "Bloqui te guiará para programar páginas vivas que reaccionan a clics, guardan datos, usan funciones y superan retos.",
  },
};

// Desplazamientos horizontales suaves para formar un camino serpenteante de 10 estaciones por mundo
const SNAKE_OFFSETS_MD = [
  "md:translate-x-0",
  "md:-translate-x-24",
  "md:-translate-x-40",
  "md:-translate-x-20",
  "md:translate-x-12",
  "md:translate-x-36",
  "md:translate-x-20",
  "md:-translate-x-12",
  "md:-translate-x-32",
  "md:translate-x-0",
] as const;

export default function Dashboard() {
  const [done, setDone] = useState<string[]>(() => getDone());
  const [mergeMsg, setMergeMsg] = useState("");
  const [mergeErr, setMergeErr] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { user } = useSession();

  useEffect(() => {
    const h = () => setDone(getDone());
    window.addEventListener("bw-xp", h);
    return () => window.removeEventListener("bw-xp", h);
  }, []);

  useEffect(() => {
    if (!user) return;
    mergeLocalToCloud()
      .then(({ merged, already, error }) => {
        if (error) {
          setMergeErr(true);
          setMergeMsg(error);
          return;
        }
        if (merged > 0 && !already) {
          setDone(getDone());
          setMergeMsg(`Avance sincronizado en tu cuenta: ${merged} lecciones.`);
        }
      })
      .catch(() => {
        setMergeErr(true);
        setMergeMsg("No se pudo sincronizar tu avance.");
      });
  }, [user]);

  const courses = getCourseProgress();
  const examOpen = courses.every((c) => c.complete);
  const doneSet = new Set(done);

  // Camino plano: 30 lecciones en orden curso -> orden
  const path = ORDER.flatMap((slug) =>
    LECCIONES.filter((l) => l.curso === slug).sort((a, b) => a.orden - b.orden),
  );

  const currentLesson: Leccion | null =
    path.find((l) => isLessonUnlocked(l.id) && !doneSet.has(l.id)) || null;
  const currentId = currentLesson?.id || null;

  const shownId = expanded === null ? currentId : expanded === "__none__" ? null : expanded;
  const shown =
    path.find((l) => l.id === shownId && isLessonUnlocked(l.id)) || null;

  const toggle = (id: string) => {
    if (!isLessonUnlocked(id)) return;
    setExpanded((prev) => {
      const active = prev === null ? currentId : prev === "__none__" ? null : prev;
      return active === id ? "__none__" : id;
    });
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 pb-12">
      {mergeMsg && (
        <p
          className={`inline-flex w-fit items-center gap-1.5 rounded-lg border-2 border-[#1a1523] px-2.5 py-1 text-xs font-bold ${
            mergeErr ? "bg-red-100 text-red-900" : "bg-emerald-100 text-emerald-950"
          }`}
        >
          <Icon name={mergeErr ? "warning" : "cloud"} size={13} />
          {mergeMsg}
        </p>
      )}

      {/* LOS 3 MUNDOS DEL CAMINO (HTML, CSS y JS sin marco exterior, con sus 3 imágenes en orden) */}
      {ORDER.map((slug, worldIdx) => {
        const curso = CURSOS.find((c) => c.slug === slug)!;
        const cProg = courses.find((c) => c.slug === slug)!;
        const tutor = PERSONAJES[TUTOR_POR_CURSO[slug]];
        const theme = WORLD_THEME[slug];
        const worldLessons = path.filter((l) => l.curso === slug);
        const worldLocked = !isLessonUnlocked(worldLessons[0].id);

        return (
          <section
            key={slug}
            id={`mundo-${slug}`}
            aria-label={`Mundo ${theme.worldNum}: ${curso.titulo}`}
            className="scroll-mt-20 py-2"
          >
            {/* Cabecera del Mundo con su Bloki anfitrión */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border-3 border-[#1a1523] bg-white p-4 shadow-[4px_4px_0_#1a1523] sm:flex-row sm:items-center sm:p-5">
              <div className="flex items-center gap-4">
                <div
                  style={{ backgroundColor: theme.accentSoft }}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-3 border-[#1a1523] p-2 shadow-[2px_2px_0_#1a1523]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      cProg.complete
                        ? tutor.poses.celebrate
                        : worldLocked
                          ? tutor.poses.idle
                          : tutor.poses.cheer
                    }
                    alt={tutor.nombre}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        backgroundColor: theme.badgeBg,
                        color: theme.badgeText,
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3 py-0.5 font-display text-sm font-black shadow-[2px_2px_0_#1a1523]"
                    >
                      <Icon name={curso.icon} size={15} />
                      Mundo {theme.worldNum} · {curso.titulo}
                    </span>
                    <span className="rounded-full border-2 border-[#1a1523] bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black text-[#1a1523]">
                      Tu guía: {tutor.nombre}
                    </span>
                    {cProg.complete && (
                      <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1a1523] bg-[#22C55E] px-2.5 py-0.5 text-xs font-black text-white">
                        <Icon name="check" size={12} /> ¡Mundo completado!
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-black text-[#1a1523] sm:text-2xl">
                    {theme.subtitulo}
                  </h2>
                  <p className="mt-0.5 max-w-2xl text-xs leading-relaxed font-medium text-[#3d354b] sm:text-sm">
                    {theme.descripcion}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t-2 border-[#1a1523]/10 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                <div className="text-left sm:text-right">
                  <div className="text-[11px] font-black tracking-wider text-[#3d354b] uppercase">
                    Estaciones superadas
                  </div>
                  <div className="font-display text-2xl font-black tabular-nums text-[#1a1523]">
                    {cProg.done} / {cProg.total}
                  </div>
                </div>
                {worldLocked && (
                  <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] px-3 py-1 text-xs font-bold text-[#3d354b]">
                    <Icon name="lock" size={13} /> Completa{" "}
                    {ORDER[worldIdx - 1]?.toUpperCase()} primero
                  </span>
                )}
              </div>
            </div>

            {/* Sendero serpenteante de las 10 lecciones del mundo */}
            <div className="relative mt-8 flex flex-col items-center">
              {/* Carretera central punteada del mundo */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-6 bottom-6 left-1/2 w-3 -translate-x-1/2 rounded-full border-x-2 border-dashed border-[#1a1523]/30 bg-white/70"
              />

              {worldLessons.map((l, idx) => {
                const globalIndex = path.findIndex((p) => p.id === l.id);
                const meta = DIFICULTAD_META[l.dificultad];
                const isDone = doneSet.has(l.id);
                const unlocked = isLessonUnlocked(l.id);
                const isCurrent = l.id === currentId && !isDone;
                const isBoss = l.dificultad === "Boss";
                const isOpen = shown?.id === l.id;
                const offsetClass = SNAKE_OFFSETS_MD[idx % SNAKE_OFFSETS_MD.length];
                const milestoneImg = PATH_IMAGES[slug].find((img) => img.idx === idx);

                return (
                  <div
                    key={l.id}
                    className="relative z-10 flex w-full flex-col items-center py-3"
                  >
                    {/* Fila superior: estación + imagen del hito (separada del bloque desplegable para que nunca se tape) */}
                    <div className="relative flex w-full flex-col items-center">
                      {/* Imagen ordenada (1 -> 2 -> 3) al lado contrario de la curva en escritorio */}
                      {milestoneImg && (
                        <div
                          className={`pointer-events-none hidden md:flex md:items-center md:justify-center md:absolute md:top-1/2 md:-translate-y-1/2 z-0 ${
                            milestoneImg.side === "right"
                              ? "md:right-2 lg:right-8"
                              : "md:left-2 lg:left-8"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={milestoneImg.src}
                            alt={milestoneImg.alt}
                            draggable={false}
                            className="h-36 w-40 object-contain lg:h-44 lg:w-48 drop-shadow-[4px_4px_0_rgba(26,21,35,0.16)]"
                          />
                        </div>
                      )}

                      {/* Estación (piedra táctil + etiqueta lateral + tutor si es la estación actual) */}
                      <div
                        className={`relative z-10 flex flex-col items-center gap-2 transition-transform duration-300 ${offsetClass}`}
                      >
                        {/* Insignia superior si es la lección actual o el jefe del mundo */}
                        {isCurrent && (
                          <div className="animate-bw-scroll-cue -mb-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-3 py-0.5 font-display text-xs font-black text-[#1a1523] shadow-[2px_2px_0_#1a1523]">
                            <Icon name="play" size={12} /> ¡AQUÍ ESTÁS!
                          </div>
                        )}
                        {!isCurrent && isBoss && (
                          <div className="-mb-1 inline-flex items-center gap-1 rounded-full border-2 border-[#1a1523] bg-[#A855F7] px-3 py-0.5 font-display text-xs font-black text-white shadow-[2px_2px_0_#1a1523]">
                            <Icon name="boss" size={12} /> JEFE DE {curso.titulo}
                          </div>
                        )}

                        <div className="flex items-center gap-3 sm:gap-4">
                          {/* Botón circular táctil 3D de la estación */}
                          <button
                            type="button"
                            onClick={() => toggle(l.id)}
                            disabled={!unlocked}
                            aria-expanded={isOpen}
                            aria-label={
                              unlocked
                                ? `Estación ${l.orden}: ${l.titulo}`
                                : `Estación bloqueada: ${l.titulo}`
                            }
                            style={
                              unlocked && !isDone
                                ? {
                                    backgroundColor: theme.nodeBg,
                                    color: theme.nodeText,
                                  }
                                : undefined
                            }
                            className={`group relative flex flex-col items-center justify-center rounded-full border-4 border-[#1a1523] font-display font-black transition-all duration-150 ${
                              isBoss
                                ? "h-22 w-22 sm:h-24 sm:w-24"
                                : "h-18 w-18 sm:h-20 sm:w-20"
                            } ${
                              !unlocked
                                ? "cursor-not-allowed border-dashed border-[#1a1523]/45 bg-[#E7DEC8] text-[#1a1523]/55 shadow-[0_4px_0_rgba(26,21,35,0.25)]"
                                : isDone
                                  ? "cursor-pointer bg-[#22C55E] text-white shadow-[0_6px_0_#1a1523] hover:-translate-y-0.5 hover:shadow-[0_8px_0_#1a1523] active:translate-y-1 active:shadow-[0_2px_0_#1a1523]"
                                  : "cursor-pointer shadow-[0_6px_0_#1a1523] hover:-translate-y-0.5 hover:shadow-[0_8px_0_#1a1523] active:translate-y-1 active:shadow-[0_2px_0_#1a1523]"
                            } ${
                              isCurrent
                                ? "ring-4 ring-[#1a1523] ring-offset-4 ring-offset-white"
                                : ""
                            }`}
                          >
                            <span className="flex items-center justify-center text-2xl sm:text-3xl">
                              {!unlocked ? (
                                <Icon name="lock" size={22} />
                              ) : isDone ? (
                                <Icon name="check" size={26} />
                              ) : isBoss ? (
                                <Icon name="boss" size={28} />
                              ) : (
                                <span className="tabular-nums">{l.orden}</span>
                              )}
                            </span>
                            <span className="mt-0.5 text-[10px] font-black tracking-wider uppercase">
                              Nv {globalIndex + 1}
                            </span>
                          </button>

                          {/* Placa con el nombre y XP de la lección para lectura rápida */}
                          <button
                            type="button"
                            onClick={() => toggle(l.id)}
                            disabled={!unlocked}
                            className={`text-left rounded-2xl border-3 border-[#1a1523] px-3.5 py-2 transition-all ${
                              !unlocked
                                ? "cursor-not-allowed border-dashed border-[#1a1523]/40 bg-white/75 opacity-75"
                                : isOpen
                                  ? "cursor-pointer bg-[#1a1523] text-white shadow-[3px_3px_0_#FF6B35]"
                                  : "cursor-pointer bg-white text-[#1a1523] shadow-[3px_3px_0_#1a1523] hover:-translate-y-0.5"
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-[11px] font-black">
                              <span
                                style={{
                                  backgroundColor: meta.color,
                                }}
                                className="inline-block h-2.5 w-2.5 rounded-full border border-[#1a1523]"
                              />
                              <span className={isOpen ? "text-white/85" : "text-[#3d354b]"}>
                                {meta.label}
                              </span>
                              <span className={isOpen ? "text-[#FFC700]" : "text-[#1a1523]"}>
                                · +{l.xp} XP
                              </span>
                            </div>
                            <div className="font-display text-sm font-black sm:text-base">
                              {l.orden}. {l.titulo}
                            </div>
                            {!unlocked && (
                              <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-[#3d354b]">
                                <Icon name="lock" size={11} />
                                {(() => {
                                  const prev = prevPendingLesson(l.id);
                                  const pl = LECCIONES.find((x) => x.id === prev);
                                  return prev && pl
                                    ? `Completa "${pl.titulo}"`
                                    : "Termina el mundo anterior";
                                })()}
                              </div>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* En móvil (< md), la imagen va centrada debajo de la estación y arriba del bloque de texto */}
                      {milestoneImg && (
                        <div className="mt-3 flex justify-center md:hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={milestoneImg.src}
                            alt={milestoneImg.alt}
                            draggable={false}
                            className="h-32 w-36 object-contain drop-shadow-[3px_3px_0_rgba(26,21,35,0.16)]"
                          />
                        </div>
                      )}
                    </div>

                    {/* Ficha desplegable de la estación seleccionada con el Bloki del curso */}
                    {isOpen && (
                      <div className="mt-4 w-full max-w-xl rounded-3xl border-4 border-[#1a1523] bg-white p-5 shadow-[6px_6px_0_#1a1523] sm:p-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                          <div
                            style={{ backgroundColor: theme.accentSoft }}
                            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-3 border-[#1a1523] p-2 shadow-[3px_3px_0_#1a1523]"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={
                                isDone
                                  ? tutor.poses.celebrate
                                  : isBoss
                                    ? tutor.poses.cheer
                                    : tutor.poses.wave
                              }
                              alt={tutor.nombre}
                              className="h-full w-full object-contain"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-black">
                              <span
                                style={{
                                  backgroundColor: theme.badgeBg,
                                  color: theme.badgeText,
                                }}
                                className="rounded-full border-2 border-[#1a1523] px-2.5 py-0.5"
                              >
                                {l.moduloTitulo ?? `${curso.titulo} · Estación ${l.orden}/${worldLessons.length}`}
                              </span>
                              <span
                                style={{
                                  borderColor: meta.color,
                                  color: meta.color,
                                }}
                                className="inline-flex items-center gap-1 rounded-full border-2 bg-white px-2.5 py-0.5"
                              >
                                <Icon name={meta.icon} size={12} />
                                {meta.label}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-2.5 py-0.5 text-[#1a1523]">
                                <Icon name="bolt" size={12} />+{l.xp} XP
                              </span>
                            </div>

                            <h3 className="mt-2 font-display text-xl font-black text-[#1a1523] sm:text-2xl">
                              {l.titulo}
                            </h3>

                            <p className="mt-1 text-sm leading-relaxed font-medium text-[#3d354b]">
                              {l.mision}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-[#1a1523]">
                              <span className="inline-flex items-center gap-1 rounded-lg border border-[#1a1523]/30 bg-[#fff8ec] px-2 py-1">
                                <Icon name="book" size={12} /> 1. Aprende
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-lg border border-[#1a1523]/30 bg-[#fff8ec] px-2 py-1">
                                <Icon name="target" size={12} /> 2. Misión
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-lg border border-[#1a1523]/30 bg-[#fff8ec] px-2 py-1">
                                <Icon name="check" size={12} /> 3. Quiz (3)
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-lg border border-[#1a1523]/30 bg-[#fff8ec] px-2 py-1">
                                <Icon name="boss" size={12} /> 4. Boss Final
                              </span>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-3">
                              <Link
                                href={`/aprender/${l.curso}/${l.id}`}
                                style={{
                                  backgroundColor: theme.badgeBg,
                                  color: theme.badgeText,
                                }}
                                className="brutal-btn inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] px-5 py-3 font-display text-base font-black"
                              >
                                {isDone ? (
                                  <>
                                    <Icon name="refresh" size={17} />
                                    <span>Repasar lección</span>
                                  </>
                                ) : isCurrent ? (
                                  <>
                                    <Icon name="play" size={17} />
                                    <span>Empezar lección con {tutor.nombre}</span>
                                  </>
                                ) : (
                                  <>
                                    <Icon name="play" size={17} />
                                    <span>Abrir lección</span>
                                  </>
                                )}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* META FINAL DEL CAMINO: Examen Final y Certificado con Buba, Beny y Bloqui */}
      <section
        aria-label="Meta final: Examen y Certificado"
        className="rounded-3xl border-4 border-[#1a1523] bg-white p-6 shadow-[6px_6px_0_#1a1523] sm:p-8"
      >
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            {/* Los 3 Blokis de los cursos (Buba, Beny y Bloqui) juntos en la meta */}
            <div className="flex -space-x-3 shrink-0 rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] px-3 py-2 shadow-[3px_3px_0_#1a1523]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAJES.buba.poses.celebrate}
                alt="Buba"
                className="h-14 w-14 object-contain"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAJES.beny.poses.celebrate}
                alt="Beny"
                className="h-14 w-14 object-contain"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAJES.bloqui.poses.celebrate}
                alt="Bloqui"
                className="h-14 w-14 object-contain"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-3 py-0.5 text-xs font-black uppercase">
                <Icon name="castle" size={14} /> Meta Final · Certificado Oficial QR
              </div>
              <h2 className="mt-1 font-display text-2xl font-black text-[#1a1523] sm:text-3xl">
                {examOpen
                  ? "¡El Gran Examen Final está abierto!"
                  : "Castillo del Examen Final"}
              </h2>
              <p className="mt-1 max-w-xl text-sm font-medium text-[#3d354b]">
                {examOpen
                  ? "Has superado los 3 mundos con Buba, Beny y Bloqui. Demuestra lo aprendido en las 3 fases finales y obtén tu certificado con código QR verificable."
                  : `Completa las ${LECCIONES.length} estaciones de HTML, CSS y JavaScript (${done.length}/${LECCIONES.length} listas) para desbloquear el examen final y tu certificado verificable.`}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            {examOpen ? (
              <Link
                href="/examen/final"
                className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-6 py-4 font-display text-lg font-black text-[#1a1523]"
              >
                <Icon name="boss" size={20} />
                <span>Presentar Examen Final</span>
              </Link>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-2xl border-3 border-dashed border-[#1a1523]/50 bg-[#fff8ec] px-5 py-3.5 font-display text-sm font-black text-[#3d354b]">
                <Icon name="lock" size={18} />
                <span>Faltan {LECCIONES.length - done.length} lecciones</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
