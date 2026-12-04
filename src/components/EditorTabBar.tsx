"use client";

import { Icon, type IconName } from "./Icon";

export type EditorTab = {
  id: string;
  text: string;
  icon: IconName;
  family: "html" | "css" | "js";
};

export function EditorTabBar({
  tabs,
  active,
  onSelect,
  fileCount,
  showFiles,
  onOpenFiles,
  onPreview,
  consoleOpen,
  onToggleConsole,
  blockCount,
  orangeTheme = false,
}: {
  tabs: EditorTab[];
  active: string;
  onSelect: (id: string) => void;
  fileCount: number;
  showFiles: boolean;
  onOpenFiles: () => void;
  onPreview?: () => void;
  consoleOpen?: boolean;
  onToggleConsole?: () => void;
  blockCount: number;
  orangeTheme?: boolean;
}) {
  if (orangeTheme) {
    return (
      <div className="flex items-center gap-1.5 border-b-2 border-[#1a1523] bg-white px-2.5 py-1.5 text-xs text-[#1a1523] overflow-auto no-scrollbar">
        {tabs.map((t) => {
          const isActive = !consoleOpen && active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelect(t.id)}
              className={`flex items-center gap-1.5 rounded-lg border-2 border-[#1a1523] px-3 py-1 font-extrabold whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-[#FF6B35] text-white"
                  : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
              }`}
            >
              <Icon name={t.icon} size={14} />
              {t.text}
            </button>
          );
        })}
        {onPreview && (
          <button
            type="button"
            onClick={onPreview}
            className="flex items-center justify-center rounded-lg border-2 border-[#1a1523] bg-[#FF6B35] px-2.5 py-1 font-extrabold text-white hover:bg-[#1a1523] transition-colors"
            title="Probar vista previa"
            aria-label="Probar vista previa"
          >
            <Icon name="eye" size={15} />
          </button>
        )}
        {onToggleConsole && (
          <button
            type="button"
            onClick={onToggleConsole}
            className={`flex items-center justify-center rounded-lg border-2 border-[#1a1523] px-2.5 py-1 font-extrabold transition-colors ${
              consoleOpen
                ? "bg-[#FF6B35] text-white"
                : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
            }`}
            title="Consola JavaScript"
            aria-label="Consola JavaScript"
            aria-pressed={consoleOpen}
          >
            <Icon name="terminal" size={15} />
          </button>
        )}
        {showFiles && (
          <button
            type="button"
            onClick={onOpenFiles}
            className="flex items-center gap-1.5 rounded-lg border-2 border-[#1a1523] bg-white px-2.5 py-1 font-extrabold whitespace-nowrap text-[#1a1523] hover:bg-[#FF6B35]/15"
            title="Abrir mis archivos"
          >
            <Icon name="folder" size={14} />
            <span>({fileCount})</span>
          </button>
        )}
        <span className="ml-auto font-extrabold text-[11px] text-[#1a1523] hidden sm:inline">
          {blockCount} bloques
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 px-2 py-1 bg-[#2d2d3f] text-xs overflow-auto no-scrollbar">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onSelect(t.id)}
          className={`flex items-center gap-1.5 rounded-t-lg px-3 py-1.5 font-bold whitespace-nowrap ${!consoleOpen && active === t.id ? "bg-[#1e1e2e] text-[#FFC700]" : "text-white/60 hover:bg-white/10"}`}
        >
          <Icon name={t.icon} size={14} />
          {t.text}
        </button>
      ))}
      {onPreview && (
        <button
          type="button"
          onClick={onPreview}
          className="flex items-center justify-center rounded-lg bg-[#FF6B35] px-2.5 py-1.5 font-extrabold text-white hover:bg-[#ff7d4d] transition-colors"
          title="Probar vista previa"
          aria-label="Probar vista previa"
        >
          <Icon name="eye" size={15} />
        </button>
      )}
      {onToggleConsole && (
        <button
          type="button"
          onClick={onToggleConsole}
          className={`flex items-center justify-center rounded-lg px-2.5 py-1.5 font-extrabold transition-colors ${
            consoleOpen
              ? "bg-[#FFC700] text-[#1a1523]"
              : "bg-[#1e1e2e] text-[#FFC700] border border-[#FFC700]/40 hover:bg-[#FFC700]/20"
          }`}
          title="Consola JavaScript"
          aria-label="Consola JavaScript"
          aria-pressed={consoleOpen}
        >
          <Icon name="terminal" size={15} />
        </button>
      )}
      {showFiles ? (
        <button
          onClick={onOpenFiles}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-bold whitespace-nowrap text-white/80 hover:bg-white/10"
          title="Abrir mis archivos"
        >
          <Icon name="folder" size={14} />
          <span>({fileCount})</span>
        </button>
      ) : (
        <span
          className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-bold whitespace-nowrap text-white/40"
          title="Los archivos se desbloquean en el Lab"
        >
          <Icon name="lock" size={13} />
          <Icon name="folder" size={13} />
        </span>
      )}
      <span className="ml-auto text-[11px] text-white/50 hidden sm:inline">
        {blockCount} bloques
      </span>
    </div>
  );
}
