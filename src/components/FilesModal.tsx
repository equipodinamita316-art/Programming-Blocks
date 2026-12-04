"use client";

import { useEffect, useState } from "react";
import { AssetPanel } from "./AssetPanel";
import { Icon } from "./Icon";
import { getScopedJSON } from "@/lib/storage";

function countAssets(lessonId: string): number {
  const metas = getScopedJSON<{ lessonId: string }[]>("assets-meta", []);
  return metas.filter(
    (m) => m.lessonId === lessonId || m.lessonId === "global",
  ).length;
}

// Contador vivo de archivos (se actualiza con el evento bw-assets).
export function useAssetCount(lessonId: string): number {
  const [count, setCount] = useState(() => countAssets(lessonId));
  useEffect(() => {
    const h = () => setCount(countAssets(lessonId));
    window.addEventListener("bw-assets", h);
    return () => window.removeEventListener("bw-assets", h);
  }, [lessonId]);
  return count;
}

export function FilesModal({
  open,
  onClose,
  lessonId,
  copyMode,
}: {
  open: boolean;
  onClose: () => void;
  lessonId: string;
  copyMode?: "id" | "url";
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      // mismo z que PreviewModal: por encima de todas las capas de Blockly
      className="fixed inset-0 z-[100001] flex items-center justify-center bg-[#1a1523]/70 backdrop-blur-xs p-4 text-[#1a1523]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mis archivos"
    >
      <div
        className="w-full max-w-[580px] max-h-[85vh] flex flex-col overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-[#fff8ec] text-[#1a1523] shadow-[6px_6px_0_#1a1523]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b-3 border-[#1a1523] bg-white px-5 py-3.5">
          <h3 className="flex items-center gap-2 font-display text-lg font-black text-[#1a1523]">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#FFC700] text-[#1a1523]">
              <Icon name="folder" size={16} />
            </span>
            <span>Mis archivos</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] font-bold text-[#1a1523] hover:bg-red-100 transition-colors"
            aria-label="Cerrar archivos"
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="overflow-y-auto p-4 sm:p-5">
          <AssetPanel lessonId={lessonId} copyMode={copyMode} />
        </div>
      </div>
    </div>
  );
}
