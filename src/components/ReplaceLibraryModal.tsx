"use client";

import { Icon } from "./Icon";
import type { LibraryItem, LibraryKind } from "@/lib/projects";

export function ReplaceLibraryModal({
  open,
  kind,
  limit,
  existing,
  replacingSlug,
  onReplace,
  onClose,
}: {
  open: boolean;
  kind: LibraryKind;
  limit: number;
  existing: LibraryItem[];
  replacingSlug: string | null;
  onReplace: (slug: string) => void;
  onClose: () => void;
}) {
  if (!open) return null;
  const label = kind === "leccion" ? "resultados de lección" : "proyectos";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Límite de biblioteca alcanzado"
      className="fixed inset-0 z-[100002] flex items-center justify-center bg-[#1a1523]/80 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border-4 border-[#1a1523] bg-[#fff8ec] p-5 shadow-[8px_8px_0_#000000]"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#FFC700] text-[#1a1523]">
              <Icon name="warning" size={18} />
            </span>
            <div>
              <h3 className="font-display text-lg font-black text-[#1a1523]">
                Espacio lleno ({existing.length}/{limit})
              </h3>
              <p className="text-xs font-bold text-[#3d354b]">
                Solo puedes guardar hasta {limit} {label}. Elige cuál reemplazar:
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border-2 border-[#1a1523] bg-white px-2 py-1 text-xs font-black text-[#1a1523]"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-4 flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
          {existing.map((item) => (
            <div
              key={item.slug}
              className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#1a1523] bg-white px-3 py-2"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-black text-[#1a1523]">
                  {item.nombre}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#3d354b]">
                  <span className="truncate font-mono">/p/{item.slug}</span>
                  <span>·</span>
                  <span>{item.enNube ? "Nube" : "Local"}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={replacingSlug !== null}
                onClick={() => onReplace(item.slug)}
                className="shrink-0 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-1.5 text-xs font-black text-white hover:bg-[#ff7d4d] disabled:opacity-50"
              >
                {replacingSlug === item.slug ? "Reemplazando..." : "Reemplazar"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
