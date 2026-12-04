"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

export function PreviewModal({
  open,
  onClose,
  srcDoc,
  title,
  count,
  onPublish,
  publishLabel,
}: {
  open: boolean;
  onClose: () => void;
  srcDoc: string;
  title: string;
  count: number;
  onPublish?: () => void;
  publishLabel?: ReactNode;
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
      // z por encima de todas las capas de Blockly (.blocklyToolbox z-70,
      // dropdowns z-1000, editores z-99999, tooltips z-100000)
      className="fixed inset-0 z-[100001] flex items-center justify-center bg-[#1a1523]/70 backdrop-blur-xs p-2 md:p-6 text-[#1a1523]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa ${title}`}
    >
      <div
        className="w-full max-w-[1020px] h-[88vh] md:h-[85vh] flex flex-col rounded-3xl overflow-hidden border-4 border-[#1a1523] bg-[#fff8ec] text-[#1a1523] shadow-[6px_6px_0_#1a1523]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 border-b-3 border-[#1a1523] bg-white text-[#1a1523]">
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full border border-[#1a1523] bg-[#ff5f57]" />
            <span className="h-3.5 w-3.5 rounded-full border border-[#1a1523] bg-[#febc2e]" />
            <span className="h-3.5 w-3.5 rounded-full border border-[#1a1523] bg-[#28c840]" />
          </div>
          <div className="flex-1 text-center text-xs md:text-sm font-mono font-bold truncate rounded-full border-2 border-[#1a1523] bg-[#fff8ec] px-3 py-1 text-[#1a1523]">
            blockweb.page/
            {title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .slice(0, 30)}
          </div>
          <span className="hidden sm:inline rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-2.5 py-1 text-xs font-extrabold text-[#1a1523] tabular-nums">
            {count} bloques
          </span>
          {onPublish && (
            <button
              type="button"
              onClick={onPublish}
              className="brutal-btn flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#a855f7] text-white text-xs md:text-sm font-extrabold px-3.5 py-1.5"
            >
              <Icon name="save" size={14} />
              {publishLabel || "Guardar"}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] font-bold text-[#1a1523] hover:bg-red-100 transition-colors"
            aria-label="Cerrar vista previa"
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <ViewBody srcDoc={srcDoc} />
      </div>
    </div>
  );
}

function ViewBody({ srcDoc }: { srcDoc: string }) {
  const [view, setView] = useState<"mobile" | "desktop">("desktop");
  return (
    <div className="flex-1 flex flex-col min-h-0 text-[#1a1523]">
      <div className="flex items-center gap-2 border-b-2 border-[#1a1523]/15 bg-[#fff8ec] px-4 py-2 text-xs font-extrabold">
        <button
          type="button"
          onClick={() => setView("desktop")}
          className={`flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3 py-1.5 transition-colors ${
            view === "desktop"
              ? "bg-[#1a1523] text-white"
              : "bg-white text-[#1a1523] hover:bg-black/5"
          }`}
        >
          <Icon name="monitor" size={14} />
          <span>Desktop</span>
        </button>
        <button
          type="button"
          onClick={() => setView("mobile")}
          className={`flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3 py-1.5 transition-colors ${
            view === "mobile"
              ? "bg-[#1a1523] text-white"
              : "bg-white text-[#1a1523] hover:bg-black/5"
          }`}
        >
          <Icon name="smartphone" size={14} />
          <span>Móvil</span>
        </button>
      </div>
      <div className="flex-1 min-h-0 bg-[#f6ebd8] flex justify-center overflow-auto p-2 sm:p-4">
        <div
          className={
            view === "mobile"
              ? "w-full max-w-[390px] rounded-2xl border-4 border-[#1a1523] bg-white overflow-hidden shadow-[4px_4px_0_#1a1523] h-full"
              : "w-full rounded-2xl border-3 border-[#1a1523] bg-white overflow-hidden h-full"
          }
        >
          <iframe
            title="preview-grande"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            className="w-full h-full min-h-[50vh] bg-white"
          />
        </div>
      </div>
    </div>
  );
}
