"use client";

import { useEffect, useRef, useState } from "react";
import {
  listAssets,
  saveAssetFile,
  deleteAsset,
  primeDataUrls,
  getAssetDataUrl,
  type Asset,
} from "@/lib/assets";
import { useNotice } from "@/lib/notice";
import { Icon } from "./Icon";

type BwUrls = { __bw_urls?: Record<string, string> };

export function AssetPanel({
  lessonId,
  compact,
  copyMode,
}: {
  lessonId: string;
  compact?: boolean;
  copyMode?: "id" | "url";
}) {
  const [items, setItems] = useState<{ asset: Asset; url: string }[]>([]);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    const apply = (all: { asset: Asset; url: string }[]) => {
      if (!live) return;
      // muestra los de esta lección + globales (miniaturas con blob:, válido aquí)
      setItems(
        all.filter(
          (x) => x.asset.lessonId === lessonId || x.asset.lessonId === "global",
        ),
      );
      const urls: Record<string, string> = {};
      all.forEach((x) => {
        urls[x.asset.id] = x.url;
      });
      (globalThis as unknown as BwUrls).__bw_urls = urls;
      // en background: convierte a data: (válidos en iframes sandbox) y re-emite previews
      void primeDataUrls();
    };
    listAssets()
      .then(apply)
      .catch(() => {});
    const h = () => {
      listAssets()
        .then(apply)
        .catch(() => {});
    };
    window.addEventListener("bw-assets", h);
    return () => {
      live = false;
      window.removeEventListener("bw-assets", h);
    };
  }, [lessonId]);

  const { notify } = useNotice();

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setErr("");
    try {
      await saveAssetFile(lessonId, f);
      notify("Imagen guardada, úsala con el bloque de archivos", "exito");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "No se pudo subir");
    }
  };

  const copyAsset = async (id: string, url: string) => {
    if (copyMode === "url") {
      // En modo código se pega data: (los blob: no cargan en el preview sandbox)
      const data = await getAssetDataUrl(id).catch(() => "");
      navigator.clipboard?.writeText(data || url);
      notify("URL copiada: pégala en tu src", "exito");
      return;
    }
    navigator.clipboard?.writeText(id);
    notify("ID copiado: pégalo en el bloque de archivos", "exito");
  };

  return (
    <div className="flex flex-col gap-3 text-[#1a1523]">
      {/* Barra superior para subir imagen/video */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-3 border-[#1a1523] bg-white p-3.5 shadow-[3px_3px_0_#1a1523]">
        <div className="min-w-0">
          <p className="font-display text-sm font-black text-[#1a1523]">
            Imágenes y videos ({items.length})
          </p>
          {!compact && (
            <p className="text-xs font-medium text-[#3d354b]">
              Sube un archivo y copia su {copyMode === "url" ? "URL" : "código ID"} para usarlo en tus bloques.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="brutal-btn flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-4 py-2 text-xs font-extrabold text-white"
        >
          <Icon name="upload" size={14} />
          <span>Subir archivo</span>
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0])}
      />

      {err && (
        <p className="rounded-xl border-2 border-red-600 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
          {err}
        </p>
      )}

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#1a1523]/30 bg-white/80 px-4 py-8 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#1a1523] bg-[#FFC700]/40 text-[#1a1523]">
            <Icon name="image" size={20} />
          </span>
          <p className="text-sm font-extrabold text-[#1a1523]">
            Aún no has subido archivos
          </p>
          <p className="max-w-xs text-xs font-medium text-[#3d354b]">
            Sube tu primera imagen o video (máx. 5 MB) y copia su código para pegarlo en el bloque de imagen o video.
          </p>
        </div>
      ) : (
        <div
          className={`grid ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"} gap-3`}
        >
          {items.map(({ asset, url }) => (
            <div
              key={asset.id}
              className="flex flex-col overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white text-[#1a1523] shadow-[3px_3px_0_#1a1523]"
            >
              <div className="relative bg-[#fff8ec] border-b-2 border-[#1a1523]">
                {asset.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={url}
                    alt={asset.name}
                    className={`w-full ${compact ? "h-20" : "h-24"} object-cover`}
                  />
                ) : (
                  <video
                    src={url}
                    className={`w-full ${compact ? "h-20" : "h-24"} object-cover`}
                    muted
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
                <div>
                  <div className="truncate text-xs font-extrabold text-[#1a1523]">
                    {asset.name}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10px] font-bold text-[#3d354b]">
                    ID: {asset.id}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => copyAsset(asset.id, url)}
                    className="flex flex-1 items-center justify-center gap-1 rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-2 py-1.5 text-xs font-extrabold text-[#1a1523] hover:bg-[#ffcf26] transition-colors"
                  >
                    <Icon name="clipboard" size={12} />
                    <span>{copyMode === "url" ? "Copiar URL" : "Copiar ID"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAsset(asset.id)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                    aria-label="Borrar archivo"
                  >
                    <Icon name="trash" size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!compact && (
        <p className="text-[11px] font-bold text-[#3d354b]">
          Guardado local (IndexedDB) · Máx. 5 MB por imagen o video.
        </p>
      )}
    </div>
  );
}
