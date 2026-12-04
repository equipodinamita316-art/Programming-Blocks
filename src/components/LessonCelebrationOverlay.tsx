"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { PERSONAJES, TUTOR_POR_CURSO } from "@/lib/tutores";
import {
  MAX_LESSON_SAVES,
  saveToLibraryWithLimit,
  type LibraryItem,
} from "@/lib/projects";
import type { Leccion } from "@/data/cursos";
import type { CursoSlug } from "@/lib/store";

const WORLD_META: Record<
  CursoSlug,
  { num: number; name: string; color: string; soft: string; text: string }
> = {
  html: { num: 1, name: "HTML", color: "#FF6B35", soft: "#FFE0C7", text: "#1a1523" },
  css: { num: 2, name: "CSS", color: "#2563EB", soft: "#DBEAFE", text: "#ffffff" },
  js: { num: 3, name: "JavaScript", color: "#FFC700", soft: "#FEF08A", text: "#1a1523" },
};

const STARS = [
  { top: "10%", left: "12%", delay: "0s", size: 18 },
  { top: "18%", right: "14%", delay: "0.4s", size: 22 },
  { top: "74%", left: "10%", delay: "0.8s", size: 16 },
  { top: "78%", right: "12%", delay: "0.2s", size: 20 },
  { top: "30%", left: "6%", delay: "1.1s", size: 14 },
  { top: "28%", right: "7%", delay: "0.6s", size: 15 },
];

export type LessonSavePayload = {
  slug: string;
  nombre: string;
  html: string;
  bloques: string[];
};

function SaveToLibraryBox({
  payload,
  onNavigate,
}: {
  payload: LessonSavePayload;
  onNavigate: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "limit" | "saved" | "error">("idle");
  const [existing, setExisting] = useState<LibraryItem[]>([]);
  const [replacingSlug, setReplacingSlug] = useState<string | null>(null);
  const [savedInfo, setSavedInfo] = useState<{ count: number; msg: string } | null>(null);

  const handleSave = async (replaceSlug?: string) => {
    if (replaceSlug) setReplacingSlug(replaceSlug);
    else setStatus("saving");
    const res = await saveToLibraryWithLimit({
      slug: payload.slug,
      nombre: payload.nombre,
      html: payload.html,
      bloques: payload.bloques,
      replaceSlug,
    });
    setReplacingSlug(null);
    if (res.limitReached && res.existing) {
      setExisting(res.existing);
      setStatus("limit");
      return;
    }
    if (!res.ok) {
      setSavedInfo({ count: res.count, msg: res.message });
      setStatus("error");
      return;
    }
    setSavedInfo({ count: res.count, msg: res.message });
    setStatus("saved");
  };

  return (
    <div className="mt-3 w-full rounded-2xl border-2 border-[#1a1523] bg-white p-3 text-left">
      {status === "idle" && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-[#3d354b]">
            ¿Quieres guardar este resultado en <strong>Tu biblioteca</strong>?
          </div>
          <button
            type="button"
            onClick={() => handleSave()}
            className="brutal-btn inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-3 py-1.5 text-xs font-black text-[#1a1523]"
          >
            <Icon name="save" size={14} />
            <span>Guardar resultado</span>
          </button>
        </div>
      )}

      {status === "saving" && (
        <div className="flex items-center justify-center gap-2 py-1 text-xs font-extrabold text-[#1a1523]">
          <Icon name="hourglass" size={14} />
          <span>Guardando en Tu biblioteca...</span>
        </div>
      )}

      {status === "saved" && savedInfo && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700">
            <Icon name="checkCircle" size={15} />
            <span>
              Guardado ({savedInfo.count}/{MAX_LESSON_SAVES})
            </span>
          </div>
          <Link
            href="/proyectos"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[#1a1523] bg-[#fff8ec] px-2.5 py-1 text-xs font-black text-[#1a1523] hover:bg-[#FFC700]"
          >
            <Icon name="folder" size={13} />
            <span>Ir a Biblioteca</span>
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-red-600">
            {savedInfo?.msg || "No se pudo guardar."}
          </span>
          <button
            type="button"
            onClick={() => handleSave()}
            className="rounded-lg border-2 border-[#1a1523] bg-[#FFC700] px-2.5 py-1 text-xs font-black text-[#1a1523]"
          >
            Reintentar
          </button>
        </div>
      )}

      {status === "limit" && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-black text-[#FF6B35]">
              <Icon name="warning" size={14} />
              Espacio lleno ({existing.length}/{MAX_LESSON_SAVES} lecciones). Elige cuál reemplazar:
            </span>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-[11px] font-extrabold text-[#3d354b] underline"
            >
              Cancelar
            </button>
          </div>
          <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto pr-1">
            {existing.map((item) => (
              <div
                key={item.slug}
                className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#1a1523]/15 bg-[#fff8ec] px-2.5 py-1.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-black text-[#1a1523]">
                    {item.nombre}
                  </div>
                  <div className="truncate font-mono text-[10px] font-bold text-[#3d354b]">
                    {item.slug}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={replacingSlug !== null}
                  onClick={() => handleSave(item.slug)}
                  className="shrink-0 rounded-lg border-2 border-[#1a1523] bg-[#FF6B35] px-2.5 py-1 text-[11px] font-black text-white hover:bg-[#ff7d4d] disabled:opacity-50"
                >
                  {replacingSlug === item.slug ? "Reemplazando..." : "Reemplazar"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LessonCelebrationOverlay({
  leccion,
  nextLesson,
  xp,
  message,
  isWorldComplete,
  savePayload,
  onClose,
}: {
  leccion: Leccion;
  nextLesson: Leccion | null;
  xp: number;
  message: string;
  isWorldComplete: boolean;
  savePayload?: LessonSavePayload;
  onClose: () => void;
}) {
  const currentTheme = WORLD_META[leccion.curso];
  const currentTutor = PERSONAJES[TUTOR_POR_CURSO[leccion.curso]];

  const nextWorldSlug: CursoSlug | null =
    isWorldComplete && leccion.curso === "html"
      ? "css"
      : isWorldComplete && leccion.curso === "css"
        ? "js"
        : null;
  const nextWorldTheme = nextWorldSlug ? WORLD_META[nextWorldSlug] : null;
  const nextWorldTutor = nextWorldSlug
    ? PERSONAJES[TUTOR_POR_CURSO[nextWorldSlug]]
    : PERSONAJES.rocket;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label={
        isWorldComplete
          ? `¡Mundo ${currentTheme.name} completado!`
          : `¡Lección ${leccion.orden} completada!`
      }
      className="animate-bw-overlay-fade fixed inset-0 z-[100003] flex items-center justify-center bg-[#1a1523]/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      {/* Estrellitas decorativas para la transición de mundo */}
      {isWorldComplete &&
        STARS.map((s, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              animationDelay: s.delay,
            }}
            className="animate-bw-star-twinkle pointer-events-none fixed text-[#FFC700]"
          >
            <Icon name="sparkles" size={s.size} />
          </span>
        ))}

      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-[#fff8ec] p-5 text-center shadow-[8px_8px_0_#000000] sm:p-7 ${
          isWorldComplete ? "max-w-[580px]" : "max-w-[480px]"
        }`}
      >
        {isWorldComplete ? (
          /* CELEBRACIÓN CREATIVA DE CAMBIO DE MUNDO */
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-3.5 py-1 text-xs font-black uppercase tracking-wide text-[#1a1523]">
              <Icon name="crown" size={14} />
              <span>¡Mundo {currentTheme.num} superado!</span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-black text-[#1a1523] sm:text-3xl">
              {nextWorldTheme
                ? `¡Pasaste al Mundo ${nextWorldTheme.num}: ${nextWorldTheme.name}!`
                : "¡Completaste los 3 Mundos!"}
            </h2>

            {/* Escena puente entre el mundo completado y el nuevo mundo */}
            <div className="mt-5 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
              {/* Mundo completado */}
              <div
                style={{ backgroundColor: currentTheme.soft }}
                className="flex flex-col items-center rounded-2xl border-3 border-[#1a1523] p-3 opacity-85"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentTutor.poses.celebrate}
                  alt={currentTutor.nombre}
                  className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                />
                <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#1a1523] bg-[#22C55E] px-2 py-0.5 text-[10px] font-black text-white">
                  <Icon name="check" size={11} />
                  {currentTheme.name}
                </span>
              </div>

              {/* Portal / salto hacia el nuevo mundo */}
              <div className="flex flex-col items-center gap-1">
                <div className="animate-bw-hop-station flex h-11 w-11 items-center justify-center rounded-full border-3 border-[#1a1523] bg-[#FFC700] text-[#1a1523] shadow-[2px_2px_0_#1a1523]">
                  <Icon name="arrowRight" size={20} />
                </div>
                <span className="rounded-full border border-[#1a1523] bg-white px-2 py-0.5 text-[10px] font-black text-[#1a1523]">
                  +{xp} XP
                </span>
              </div>

              {/* Nuevo mundo desbloqueado */}
              <div
                style={{
                  backgroundColor: nextWorldTheme ? nextWorldTheme.soft : "#F3E8FF",
                }}
                className="animate-bw-boss-slam flex flex-col items-center rounded-2xl border-3 border-[#1a1523] p-3 shadow-[4px_4px_0_#1a1523]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    nextWorldTheme
                      ? nextWorldTutor.poses.wave
                      : PERSONAJES.rocket.poses.celebrate
                  }
                  alt={nextWorldTheme ? nextWorldTutor.nombre : "Examen Final"}
                  className="animate-bw-float h-16 w-16 object-contain sm:h-20 sm:w-20"
                />
                <span
                  style={{
                    backgroundColor: nextWorldTheme ? nextWorldTheme.color : "#a855f7",
                    color: nextWorldTheme ? nextWorldTheme.text : "#ffffff",
                  }}
                  className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#1a1523] px-2.5 py-0.5 text-[10px] font-black"
                >
                  <Icon name={nextWorldTheme ? "sparkles" : "trophy"} size={11} />
                  {nextWorldTheme ? `Mundo ${nextWorldTheme.num} · ${nextWorldTheme.name}` : "Examen Final"}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs font-bold text-[#3d354b] sm:text-sm">
              {message}
            </p>

            {savePayload && (
              <SaveToLibraryBox payload={savePayload} onNavigate={onClose} />
            )}

            <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row">
              {nextLesson ? (
                <Link
                  href={`/aprender/${nextLesson.curso}/${nextLesson.id}`}
                  onClick={onClose}
                  className="brutal-btn flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-4 py-3 font-display text-sm font-black text-white"
                >
                  <Icon name="rocket" size={16} />
                  <span>
                    {nextWorldTheme
                      ? `Ir al Mundo ${nextWorldTheme.name}`
                      : "Siguiente lección"}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/examen/final"
                  onClick={onClose}
                  className="brutal-btn flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#a855f7] px-4 py-3 font-display text-sm font-black text-white"
                >
                  <Icon name="trophy" size={16} />
                  <span>Ir al Examen Final</span>
                </Link>
              )}
              <Link
                href="/dashboard"
                onClick={onClose}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-3 font-display text-sm font-black text-[#1a1523] hover:bg-black/5"
              >
                <Icon name="map" size={16} />
                <span>Ver en el mapa</span>
              </Link>
            </div>
            <Link
              href="/proyectos"
              onClick={onClose}
              className="mt-2.5 text-xs font-extrabold text-[#3d354b] underline hover:text-[#1a1523]"
            >
              Ver trabajo guardado en Tu biblioteca
            </Link>
          </div>
        ) : (
          /* CELEBRACIÓN SENCILLA DE LECCIÓN: MUESTRA LA CASILLA DONDE QUEDASTE */
          <div className="flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#22C55E] px-3 py-0.5 text-xs font-black text-white">
              <Icon name="check" size={13} />
              Lección {leccion.orden} completada
            </span>

            <h2 className="mt-2 font-display text-2xl font-black text-[#1a1523]">
              ¡Buen trabajo!
            </h2>

            {/* Mini camino con casilla anterior -> casilla actual donde quedaste */}
            <div className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-5">
              {/* Casilla completada */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-3 border-[#1a1523] bg-[#22C55E] font-display text-base font-black text-white">
                  <Icon name="check" size={20} />
                </div>
                <span className="text-[11px] font-extrabold text-[#3d354b]">
                  #{leccion.orden}
                </span>
              </div>

              {/* Camino punteado */}
              <div className="flex flex-1 items-center justify-center gap-1.5">
                <span className="h-1.5 w-2.5 rounded-full bg-[#1a1523]/30" />
                <span className="h-1.5 w-2.5 rounded-full bg-[#1a1523]/50" />
                <span className="h-1.5 w-2.5 rounded-full bg-[#1a1523]/80" />
                <Icon name="arrowRight" size={16} className="text-[#1a1523]" />
              </div>

              {/* Casilla nueva donde quedaste + personaje saltando */}
              <div className="relative flex flex-col items-center gap-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentTutor.poses.celebrate}
                  alt={currentTutor.nombre}
                  className="animate-bw-hop-station -mb-2 h-14 w-14 object-contain"
                />
                <div
                  style={{
                    backgroundColor: currentTheme.color,
                    color: currentTheme.text,
                  }}
                  className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#1a1523] font-display text-lg font-black shadow-[3px_3px_0_#1a1523]"
                >
                  {nextLesson ? nextLesson.orden : <Icon name="star" size={20} />}
                </div>
                <span className="max-w-[120px] truncate text-[11px] font-black text-[#1a1523]">
                  {nextLesson ? nextLesson.titulo : "Mundo completo"}
                </span>
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-3.5 py-1 text-sm font-black text-[#1a1523]">
              <Icon name="bolt" size={15} />
              <span>+{xp} XP</span>
            </div>

            <p className="mt-2 text-xs font-bold text-[#3d354b]">{message}</p>

            {savePayload && (
              <SaveToLibraryBox payload={savePayload} onNavigate={onClose} />
            )}

            <div className="mt-4 flex w-full flex-col gap-2 sm:flex-row">
              {nextLesson && (
                <Link
                  href={`/aprender/${nextLesson.curso}/${nextLesson.id}`}
                  onClick={onClose}
                  className="brutal-btn flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-4 py-3 font-display text-sm font-black text-white"
                >
                  <Icon name="play" size={15} />
                  <span>Siguiente casilla</span>
                </Link>
              )}
              <Link
                href="/dashboard"
                onClick={onClose}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-3 font-display text-sm font-black text-[#1a1523] hover:bg-black/5"
              >
                <Icon name="map" size={15} />
                <span>Salir al mapa</span>
              </Link>
            </div>
            <Link
              href="/proyectos"
              onClick={onClose}
              className="mt-2.5 text-xs font-extrabold text-[#3d354b] underline hover:text-[#1a1523]"
            >
              Ver en Tu biblioteca
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
