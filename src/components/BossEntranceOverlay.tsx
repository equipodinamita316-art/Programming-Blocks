"use client";

import { useEffect } from "react";
import { PERSONAJES, TUTOR_BOSS } from "@/lib/tutores";

function AlertSignSvg() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      className="h-11 w-11 shrink-0 drop-shadow-[3px_3px_0_#1a1523] sm:h-14 sm:w-14"
      aria-hidden="true"
    >
      <path
        d="M32 7 L58 53 Q60 57 55 57 L9 57 Q4 57 6 53 Z"
        fill="#FFC700"
        stroke="#1a1523"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="29" y="23" width="6" height="18" rx="3" fill="#1a1523" />
      <circle cx="32" cy="48" r="3.5" fill="#1a1523" />
    </svg>
  );
}

export function BossEntranceOverlay({
  onDone,
}: {
  onDone: () => void;
}) {
  const rocket = PERSONAJES[TUTOR_BOSS];

  useEffect(() => {
    const timer = window.setTimeout(onDone, 2800);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onDone();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onDone]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Entrada de Boss Final con Rocket"
      onClick={onDone}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#1a1523]/75 backdrop-blur-xs select-none"
    >
      {/* Personaje Rocket entrando sobre la banda */}
      <div className="animate-bw-boss-slam relative z-20 -mb-6 flex flex-col items-center sm:-mb-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={rocket.poses.cheer}
          alt={rocket.nombre}
          className="h-36 w-36 object-contain drop-shadow-[4px_4px_0_#1a1523] sm:h-48 sm:w-48"
        />
      </div>

      {/* Banda horizontal estilo dibujo con franjas de alerta */}
      <div className="animate-bw-boss-banner relative z-10 w-full border-y-4 border-[#1a1523] bg-[#FF3B30] shadow-[0_8px_0_#1a1523]">
        {/* Franja superior de peligro */}
        <div
          className="h-3.5 w-full border-b-3 border-[#1a1523]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #FFC700, #FFC700 18px, #1a1523 18px, #1a1523 36px)",
          }}
        />

        {/* Contenido central: Signo de alerta + BOSS FINAL + Signo de alerta */}
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 px-4 py-5 sm:gap-8 sm:py-6">
          <div className="animate-bw-boss-warn">
            <AlertSignSvg />
          </div>

          <div className="flex flex-col items-center text-center">
            <h2 className="font-display text-4xl font-black tracking-wider text-[#FFC700] uppercase [text-shadow:4px_4px_0_#1a1523,-2px_-2px_0_#1a1523,2px_-2px_0_#1a1523,-2px_2px_0_#1a1523] sm:text-6xl">
              BOSS FINAL
            </h2>
            <span className="mt-1.5 rounded-full border-2 border-[#1a1523] bg-white px-4 py-0.5 font-display text-xs font-black text-[#1a1523] shadow-[2px_2px_0_#1a1523] sm:text-sm">
              ¡{rocket.nombre} te desafía!
            </span>
          </div>

          <div className="animate-bw-boss-warn">
            <AlertSignSvg />
          </div>
        </div>

        {/* Franja inferior de peligro */}
        <div
          className="h-3.5 w-full border-t-3 border-[#1a1523]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #FFC700, #FFC700 18px, #1a1523 18px, #1a1523 36px)",
          }}
        />
      </div>

      <p className="mt-6 rounded-full border-2 border-[#1a1523] bg-[#fff8ec]/95 px-4 py-1 text-xs font-black text-[#1a1523] shadow-[2px_2px_0_#1a1523]">
        Toca para continuar
      </p>
    </div>
  );
}
