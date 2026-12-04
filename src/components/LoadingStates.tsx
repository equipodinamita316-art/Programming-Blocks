"use client";

import { Bloqui } from "./Bloqui";

export function BlockwebSplashLoader({
  label = "Cargando BLOCKWEB...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4 py-10 font-display"
    >
      <div className="flex w-full max-w-md flex-col items-center rounded-3xl border-4 border-[#1a1523] bg-white p-6 text-center shadow-[8px_8px_0_#1a1523]">
        <div className="animate-bw-hop-station">
          <Bloqui size={64} />
        </div>

        <h2 className="mt-3 text-2xl font-black text-[#1a1523]">{label}</h2>
        <p className="mt-0.5 text-xs font-bold text-[#3d354b]">
          Preparando tus bloques, mundos y progreso...
        </p>

        {/* Barra de carga animada */}
        <div className="mt-4 h-4 w-full overflow-hidden rounded-full border-3 border-[#1a1523] bg-[#fff8ec] p-0.5">
          <div className="bw-progress-bar h-full rounded-full" />
        </div>

        {/* Mini skeletons de tarjetas debajo de la barra */}
        <div className="mt-5 grid w-full grid-cols-3 gap-2.5">
          <div className="bw-skeleton h-14 rounded-2xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-14 rounded-2xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-14 rounded-2xl border-2 border-[#1a1523]/20" />
        </div>
      </div>
    </div>
  );
}

export function BlocklyCanvasSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando editor de bloques"
      className="flex h-[420px] w-full flex-col overflow-hidden rounded-2xl border-4 border-[#1a1523] bg-white font-display md:h-[520px]"
    >
      {/* Barra de carga superior del lienzo */}
      <div className="h-2 w-full overflow-hidden border-b-2 border-[#1a1523] bg-[#fff8ec]">
        <div className="bw-progress-bar h-full" />
      </div>

      <div className="flex flex-1">
        {/* Columna izquierda simulando el toolbox de Blockly */}
        <div className="flex w-28 shrink-0 flex-col gap-2.5 border-r-2 border-[#1a1523]/15 bg-[#fff8ec] p-2.5 sm:w-36">
          <div className="bw-skeleton h-8 w-full rounded-xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-8 w-full rounded-xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-8 w-full rounded-xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-8 w-4/5 rounded-xl border-2 border-[#1a1523]/20" />
        </div>

        {/* Área del lienzo con bloques skeleton */}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="bw-skeleton h-10 w-56 rounded-2xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton ml-6 h-10 w-72 rounded-2xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton ml-6 h-10 w-64 rounded-2xl border-2 border-[#1a1523]/20" />
          <div className="bw-skeleton h-10 w-48 rounded-2xl border-2 border-[#1a1523]/20" />
        </div>
      </div>
    </div>
  );
}

export function ExplorerTableSkeleton() {
  return (
    <div className="flex flex-col gap-2.5 font-display" role="status">
      <div className="h-2 w-full overflow-hidden rounded-full border border-[#1a1523] bg-[#fff8ec]">
        <div className="bw-progress-bar h-full" />
      </div>
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#1a1523]/20 bg-white p-3"
        >
          <div className="flex items-center gap-3">
            <div className="bw-skeleton h-9 w-9 rounded-xl border border-[#1a1523]/20" />
            <div className="flex flex-col gap-1.5">
              <div className="bw-skeleton h-4 w-40 rounded-lg" />
              <div className="bw-skeleton h-3 w-24 rounded-lg" />
            </div>
          </div>
          <div className="bw-skeleton h-8 w-20 rounded-xl border border-[#1a1523]/20" />
        </div>
      ))}
    </div>
  );
}

export function CertCardsSkeleton() {
  return (
    <div className="flex flex-col gap-5 font-display" role="status">
      <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#1a1523] bg-white">
        <div className="bw-progress-bar h-full" />
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex flex-col overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-white shadow-[6px_6px_0_#1a1523]"
          >
            <div className="bw-skeleton h-32 w-full border-b-3 border-[#1a1523]" />
            <div className="flex flex-col gap-3 p-4">
              <div className="bw-skeleton h-4 w-3/4 rounded-lg" />
              <div className="bw-skeleton h-12 w-full rounded-2xl" />
              <div className="bw-skeleton h-11 w-full rounded-2xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
