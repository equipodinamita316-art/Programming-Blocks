"use client";

import { useSyncExternalStore } from "react";
import { Icon, type IconName } from "./Icon";
import { SCOPE_EVENT, SCOPE_STORAGE_KEY, scopedKey } from "@/lib/storage";

export type Paso = 0 | 1 | 2 | 3;

export const PASOS: { i: Paso; icon: IconName; label: string }[] = [
  { i: 0, icon: "book", label: "Aprende" },
  { i: 1, icon: "target", label: "Misión" },
  { i: 2, icon: "check", label: "Quiz" },
  { i: 3, icon: "boss", label: "Boss Final" },
];

export function StepWizard({
  paso,
  max,
  doneLesson = false,
  onGo,
}: {
  paso: Paso;
  max: Paso;
  doneLesson?: boolean;
  onGo: (p: Paso) => void;
}) {
  // Porcentaje visual de avance en la barra (25% -> 50% -> 75% -> 100%)
  const rawPct = doneLesson ? 100 : ((paso + 1) / PASOS.length) * 100;
  const clampedPct = Math.min(96, Math.max(8, rawPct));

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 py-1">
      {/* Barra de progreso con cabeza de Bloqui deslizante */}
      <div className="relative flex w-full items-center px-3 py-2">
        <div className="relative h-6 w-full overflow-hidden rounded-full border-4 border-[#1a1523] bg-[#E8EAED] sm:h-7">
          <div
            className="h-full rounded-l-full bg-[#FFC700] transition-all duration-500 ease-out"
            style={{ width: `${rawPct}%` }}
          />
        </div>

        {/* Indicador circular de Bloqui sobre la barra */}
        <div
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
          style={{ left: `${clampedPct}%` }}
        >
          <svg
            width="46"
            height="46"
            viewBox="0 0 64 64"
            className="h-10 w-10 drop-shadow-[0_2px_0_#1a1523] sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            {/* Círculo exterior grueso oscuro + relleno amarillo */}
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="#FFC700"
              stroke="#141124"
              strokeWidth="7"
            />
            {/* Sombra cálida suave inferior derecha */}
            <path
              d="M 48 14 A 22 22 0 0 1 16 48"
              fill="none"
              stroke="#E5AD00"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Ojo izquierdo con brillo blanco */}
            <circle cx="19" cy="31" r="7.5" fill="#141124" />
            <circle cx="16.8" cy="29.5" r="3.2" fill="#FFFFFF" />
            {/* Ojo derecho con brillo blanco */}
            <circle cx="45" cy="31" r="7.5" fill="#141124" />
            <circle cx="42.8" cy="29.5" r="3.2" fill="#FFFFFF" />
            {/* Sonrisa tierna en el centro */}
            <path
              d="M 27.5 36.5 Q 32 41 36.5 36.5"
              fill="none"
              stroke="#141124"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Botones de cada parte: solo icono por defecto, animación + leyenda al pasar el cursor */}
      <div className="flex items-center justify-center gap-2.5">
        {PASOS.map((s) => {
          const locked = s.i > max;
          const active = s.i === paso;
          const done = s.i < max || doneLesson;
          return (
            <button
              key={s.i}
              type="button"
              disabled={locked}
              onClick={() => onGo(s.i as Paso)}
              aria-label={s.label}
              className={`group relative flex items-center justify-center rounded-full border-2 px-3 py-2 text-xs font-extrabold transition-all duration-300 ease-out ${
                active
                  ? "border-[#1a1523] bg-[#1a1523] text-white shadow-[2px_2px_0_#FF6B35] scale-105"
                  : locked
                    ? "cursor-not-allowed border-[#1a1523]/30 bg-white/60 text-[#1a1523]/40"
                    : done
                      ? "border-green-600 bg-green-50 text-green-700 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#16a34a]"
                      : "border-[#1a1523] bg-white text-[#1a1523] hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#1a1523]"
              }`}
            >
              <Icon
                name={locked ? "lock" : done && !active ? "check" : s.icon}
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:ml-1.5 group-hover:max-w-[110px] group-hover:opacity-100">
                {s.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function stepKey(id: string) {
  return scopedKey(`step-${id}`);
}

export function maxStepKey(id: string) {
  return scopedKey(`step-max-${id}`);
}

export function loadStep(id: string): Paso {
  try {
    const n = Number(localStorage.getItem(stepKey(id)) || 0);
    if (n >= 0 && n <= 3) return n as Paso;
  } catch {}
  return 0;
}

export function loadMaxStep(id: string): Paso {
  try {
    const n = Number(localStorage.getItem(maxStepKey(id)) || 0);
    if (n >= 0 && n <= 3) return n as Paso;
  } catch {}
  return 0;
}

function subscribeStep(id: string, callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === stepKey(id) || event.key === maxStepKey(id) || event.key === SCOPE_STORAGE_KEY) callback();
  };
  window.addEventListener(SCOPE_EVENT, callback);
  window.addEventListener("bw-step-change", callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SCOPE_EVENT, callback);
    window.removeEventListener("bw-step-change", callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCurrentStep(id: string): Paso {
  return useSyncExternalStore(
    (callback) => subscribeStep(id, callback),
    () => loadStep(id),
    () => 0,
  );
}

export function useMaxStep(id: string): Paso {
  return useSyncExternalStore(
    (callback) => subscribeStep(id, callback),
    () => loadMaxStep(id),
    () => 0,
  );
}

export function saveStep(id: string, p: Paso) {
  try {
    localStorage.setItem(stepKey(id), String(p));
    window.dispatchEvent(new Event("bw-step-change"));
  } catch {}
}

export function saveMaxStep(id: string, p: Paso) {
  try {
    localStorage.setItem(maxStepKey(id), String(p));
    window.dispatchEvent(new Event("bw-step-change"));
  } catch {}
}
