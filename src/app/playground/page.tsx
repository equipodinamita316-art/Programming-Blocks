"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { BLOCK_COUNT } from "@/lib/blockly/blocks";
import { combineSrcDoc } from "@/lib/blockly/generators";
import {
  analyzePlaygroundDiagnostics,
  type PlaygroundDiagnostic,
} from "@/lib/blockly/diagnostics";
import { FilesModal, useAssetCount } from "@/components/FilesModal";
import { PreviewModal } from "@/components/PreviewModal";
import { CodeView } from "@/components/CodeView";
import { JsConsole } from "@/components/JsConsole";
import { BlocklyCanvasSkeleton } from "@/components/LoadingStates";
import { ReplaceLibraryModal } from "@/components/ReplaceLibraryModal";
import type { LibraryItem } from "@/lib/projects";
import { PERSONAJES } from "@/lib/tutores";
import { useNotice } from "@/lib/notice";
import { Icon } from "@/components/Icon";
import type { Generated } from "@/components/BlocklyReal";

const BlocklyReal = dynamic(
  () => import("@/components/BlocklyReal").then((m) => m.BlocklyReal),
  {
    ssr: false,
    loading: () => <BlocklyCanvasSkeleton />,
  },
);

const EMPTY_GEN: Generated = {
  html: "",
  css: "",
  js: "",
  srcDoc: "",
  count: 0,
  types: [],
  purged: [],
  snapshots: [],
};

type TabId = "index" | "estilos" | "logica" | "codigo";

// Envuelve código escrito a mano en un documento válido (si no lo es ya).
function wrapCode(code: string): string {
  if (/<html[\s>]/i.test(code)) return code;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:sans-serif;padding:16px;}</style></head><body>${code || "<p style='opacity:.6'>Escribe tu código</p>"}</body></html>`;
}

export default function Playground() {
  const [tab, setTab] = useState<TabId>("index");
  const [htmlSheet, setHtmlSheet] = useState<Generated>(EMPTY_GEN);
  const [cssSheet, setCssSheet] = useState<Generated>(EMPTY_GEN);
  const [jsSheet, setJsSheet] = useState<Generated>(EMPTY_GEN);
  const [codigo, setCodigo] = useState({ html: "", css: "", js: "" });
  const [dirty, setDirty] = useState(false);
  const [preview, setPreview] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filesOpen, setFilesOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [bubbleCollapsed, setBubbleCollapsed] = useState(false);
  const [replaceState, setReplaceState] = useState<{
    pendingSlug: string;
    existing: LibraryItem[];
    limit: number;
  } | null>(null);
  const [replacingSlug, setReplacingSlug] = useState<string | null>(null);
  const [nombre, setNombre] = useState("Mi primera página");
  const fileCount = useAssetCount("playground");

  const gen = useMemo<Generated>(() => {
    const html = htmlSheet.html;
    const css = cssSheet.css;
    const js = jsSheet.js;
    return {
      html,
      css,
      js,
      srcDoc: combineSrcDoc(html, css, js),
      count: htmlSheet.count + cssSheet.count + jsSheet.count,
      types: [...htmlSheet.types, ...cssSheet.types, ...jsSheet.types],
      purged: [],
    };
  }, [htmlSheet, cssSheet, jsSheet]);

  const enCodigo = tab === "codigo";

  const diagnostics = useMemo<PlaygroundDiagnostic[]>(
    () =>
      analyzePlaygroundDiagnostics({
        htmlBlocks: htmlSheet.snapshots ?? [],
        cssBlocks: cssSheet.snapshots ?? [],
        jsBlocks: jsSheet.snapshots ?? [],
        html: enCodigo ? codigo.html : gen.html,
        css: enCodigo ? codigo.css : gen.css,
        js: enCodigo ? codigo.js : gen.js,
        enCodigo,
      }),
    [
      htmlSheet.snapshots,
      cssSheet.snapshots,
      jsSheet.snapshots,
      enCodigo,
      codigo.html,
      codigo.css,
      codigo.js,
      gen.html,
      gen.css,
      gen.js,
    ],
  );

  const countByFile = useMemo(() => {
    const map = { "index.html": 0, "estilos.css": 0, "logica.js": 0 };
    for (const d of diagnostics) {
      map[d.file] = (map[d.file] || 0) + 1;
    }
    return map;
  }, [diagnostics]);

  const fullCode = `<!-- HTML -->\n${gen.html}\n<!-- CSS -->\n<style>\n${gen.css}</style>\n<!-- JS -->\n<script>\n${gen.js}</script>`;
  const manualCode = `<!-- HTML -->\n${codigo.html}\n<!-- CSS -->\n<style>\n${codigo.css}</style>\n<!-- JS -->\n<script>\n${codigo.js}</script>`;

  const { notify, celebrate, askDanger } = useNotice();

  const selectTab = async (next: string) => {
    if (next === tab) {
      if (consoleOpen) setConsoleOpen(false);
      return;
    }
    if (enCodigo && dirty) {
      const ok = await askDanger({
        title: "¿Descartar tu código?",
        body: "Volver a los bloques borrará lo que escribiste a mano.",
        confirmLabel: "Sí, descartar",
      });
      if (!ok) return;
      setDirty(false);
    }
    if (next === "codigo") {
      setCodigo({ html: gen.html, css: gen.css, js: gen.js });
      setDirty(false);
    }
    setConsoleOpen(false);
    setTab(next as TabId);
  };

  // El preview y publicar usan la pestaña activa.
  const activeSrcDoc = enCodigo ? wrapCode(manualCode) : gen.srcDoc;

  const descargarHtml = () => {
    const blob = new Blob([activeSrcDoc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${nombre.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "proyecto"}.html`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Archivo .html descargado", "exito");
  };

  const guardar = async (replaceSlug?: string, forcedSlug?: string) => {
    const base =
      nombre
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^(html|css|js)-\d+(?=-|$)/i, "proyecto")
        .slice(0, 40) || "proyecto";
    const slug =
      forcedSlug || `${base}-${Math.random().toString(36).slice(2, 6)}`;
    if (replaceSlug) setReplacingSlug(replaceSlug);
    const { saveToLibraryWithLimit } = await import("@/lib/projects");
    const r = await saveToLibraryWithLimit({
      slug,
      nombre,
      html: activeSrcDoc,
      bloques: enCodigo ? [] : gen.types,
      replaceSlug,
    });
    setReplacingSlug(null);
    if (r.limitReached && r.existing) {
      setReplaceState({
        pendingSlug: slug,
        existing: r.existing,
        limit: r.limit,
      });
      return;
    }
    setReplaceState(null);
    if (!r.ok) {
      notify(r.message, "error");
      return;
    }
    celebrate({
      title: "¡Guardado en Tu biblioteca!",
      sub: `${r.message} (${r.count}/${r.limit} proyectos)`,
      actions: [
        { label: "Ir a Tu biblioteca", href: "/proyectos", primary: true },
        { label: "Ver página", href: `/p/${slug}` },
      ],
    });
  };

  const redBlockyImg = PERSONAJES.rocket.poses.think;

  return (
    <div className="relative flex flex-col gap-3">
      {/* Encabezado original: Playground */}
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="flex items-center gap-2 font-display text-2xl md:text-3xl font-extrabold text-[#1a1523]">
          <Icon name="blocks" size={26} />
          Playground
        </h1>
        <span className="text-xs font-extrabold rounded-full border-2 border-[#1a1523] bg-[#FF6B35] text-white px-2.5 py-0.5 font-display">
          {BLOCK_COUNT} bloques
        </span>
        {enCodigo && dirty && (
          <span className="flex items-center gap-1.5 text-xs font-extrabold rounded-full border-2 border-[#1a1523] bg-white text-[#1a1523] px-2.5 py-0.5">
            <Icon name="pencil" size={13} />
            Código manual — los bloques ya no coinciden
          </span>
        )}
      </div>

      {/* EDITOR ESTILO VS CODE — PALETA ESTRICTA: BLANCO (#ffffff), NARANJA (#FF6B35) Y NEGRO (#1a1523) */}
      <div className="overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-white text-[#1a1523] shadow-[8px_8px_0_#1a1523]">
        {/* 1. Barra superior: fondo naranja y botones con fondo blanco e icono negro */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-3 border-[#1a1523] bg-[#FF6B35] px-3.5 py-2.5">
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              aria-label="Nombre del proyecto"
              className="w-full sm:w-60 rounded-xl border-2 border-[#1a1523] bg-white px-3 py-1.5 font-display text-xs font-black text-[#1a1523]"
              placeholder="Nombre proyecto"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-display text-xs font-extrabold">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(enCodigo ? manualCode : fullCode);
                notify("Código copiado", "exito");
              }}
              className="flex items-center gap-1 rounded-xl border-2 border-[#1a1523] bg-white px-2.5 py-1.5 text-[#1a1523] hover:bg-[#1a1523] hover:text-white transition-colors"
              title="Copiar código completo"
            >
              <Icon name="clipboard" size={15} />
              <span className="hidden sm:inline">Copiar</span>
            </button>
            <button
              type="button"
              onClick={descargarHtml}
              className="flex items-center justify-center rounded-xl border-2 border-[#1a1523] bg-white px-2.5 py-1.5 text-[#1a1523] hover:bg-[#1a1523] hover:text-white transition-colors"
              title="Descargar archivo .html"
              aria-label="Descargar archivo .html"
            >
              <Icon name="download" size={15} />
            </button>
            <button
              type="button"
              onClick={() => setPreview(true)}
              className="flex items-center justify-center rounded-xl border-2 border-[#1a1523] bg-white px-2.5 py-1.5 text-[#1a1523] hover:bg-[#1a1523] hover:text-white transition-colors"
              title="Probar vista previa"
              aria-label="Probar vista previa"
            >
              <Icon name="eye" size={15} />
            </button>
            <button
              type="button"
              onClick={() => guardar()}
              className="flex items-center gap-1 rounded-xl border-2 border-[#1a1523] bg-white px-3 py-1.5 font-black text-[#1a1523] hover:bg-[#1a1523] hover:text-white transition-colors"
            >
              <Icon name="save" size={15} />
              <span>Guardar</span>
            </button>
          </div>
        </div>

        {/* 2. Cuerpo principal VS Code: Activity Bar + Explorador de archivos + Editor */}
        <div className="flex min-h-[540px] flex-col lg:flex-row">
          {/* Activity Bar (blanco, naranja y negro) */}
          <div className="flex items-center justify-between border-b-2 border-[#1a1523] bg-white px-2 py-1.5 lg:w-12 lg:flex-col lg:justify-start lg:gap-2 lg:border-b-0 lg:border-r-2 lg:py-3">
            <div className="flex items-center gap-1.5 lg:flex-col">
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] transition-colors ${
                  sidebarOpen
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                }`}
                title="Explorador de archivos"
                aria-label="Explorador de archivos"
              >
                <Icon name="folderOpen" size={17} />
              </button>
              <button
                type="button"
                onClick={() => setFilesOpen(true)}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                title="Archivos multimedia (imágenes y videos)"
                aria-label="Archivos multimedia"
              >
                <Icon name="image" size={17} />
                {fileCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#1a1523] bg-[#FF6B35] px-1 text-[9px] font-black text-white">
                    {fileCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setConsoleOpen((v) => !v)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] transition-colors ${
                  consoleOpen
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                }`}
                title="Consola JavaScript"
                aria-label="Consola JavaScript"
              >
                <Icon name="terminal" size={17} />
              </button>
            </div>

            {diagnostics.length > 0 && (
              <button
                type="button"
                onClick={() => setBubbleCollapsed(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] text-white"
                title={`${diagnostics.length} error(es) detectado(s)`}
                aria-label={`${diagnostics.length} error(es) detectado(s)`}
              >
                <Icon name="warning" size={16} />
              </button>
            )}
          </div>

          {/* Panel lateral EXPLORADOR (solo archivos, colores blanco/naranja/negro) */}
          {sidebarOpen && (
            <aside className="flex w-full shrink-0 flex-col justify-between border-b-2 border-[#1a1523] bg-white p-3 font-display text-xs text-[#1a1523] lg:w-56 lg:border-b-0 lg:border-r-2">
              <div>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => selectTab("index")}
                    className={`flex items-center justify-between rounded-xl border-2 border-[#1a1523] px-2.5 py-2 font-extrabold transition-colors ${
                      !consoleOpen && tab === "index"
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="file" size={14} />
                      <span>index.html</span>
                    </span>
                    <span className="flex items-center gap-1">
                      {countByFile["index.html"] > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full border border-[#1a1523] bg-[#1a1523] px-1.5 py-0.5 text-[10px] font-black text-white">
                          <Icon name="warning" size={10} />
                          {countByFile["index.html"]}
                        </span>
                      )}
                      <span className="rounded-md border border-[#1a1523] bg-white px-1.5 py-0.5 font-display text-[10px] text-[#1a1523]">
                        {htmlSheet.count}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab("estilos")}
                    className={`flex items-center justify-between rounded-xl border-2 border-[#1a1523] px-2.5 py-2 font-extrabold transition-colors ${
                      !consoleOpen && tab === "estilos"
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="palette" size={14} />
                      <span>estilos.css</span>
                    </span>
                    <span className="flex items-center gap-1">
                      {countByFile["estilos.css"] > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full border border-[#1a1523] bg-[#1a1523] px-1.5 py-0.5 text-[10px] font-black text-white">
                          <Icon name="warning" size={10} />
                          {countByFile["estilos.css"]}
                        </span>
                      )}
                      <span className="rounded-md border border-[#1a1523] bg-white px-1.5 py-0.5 font-display text-[10px] text-[#1a1523]">
                        {cssSheet.count}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab("logica")}
                    className={`flex items-center justify-between rounded-xl border-2 border-[#1a1523] px-2.5 py-2 font-extrabold transition-colors ${
                      !consoleOpen && tab === "logica"
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="bolt" size={14} />
                      <span>logica.js</span>
                    </span>
                    <span className="flex items-center gap-1">
                      {countByFile["logica.js"] > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full border border-[#1a1523] bg-[#1a1523] px-1.5 py-0.5 text-[10px] font-black text-white">
                          <Icon name="warning" size={10} />
                          {countByFile["logica.js"]}
                        </span>
                      )}
                      <span className="rounded-md border border-[#1a1523] bg-white px-1.5 py-0.5 font-display text-[10px] text-[#1a1523]">
                        {jsSheet.count}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab("codigo")}
                    className={`flex items-center justify-between rounded-xl border-2 border-[#1a1523] px-2.5 py-2 font-extrabold transition-colors ${
                      !consoleOpen && tab === "codigo"
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white text-[#1a1523] hover:bg-[#FF6B35]/15"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="keyboard" size={14} />
                      <span>código (HTML/CSS/JS)</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilesOpen(true)}
                    className="flex items-center justify-between rounded-xl border-2 border-[#1a1523] bg-white px-2.5 py-2 font-extrabold text-[#1a1523] hover:bg-[#FF6B35]/15"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="image" size={14} />
                      <span>archivos/</span>
                    </span>
                    <span className="rounded-md border border-[#1a1523] bg-white px-1.5 py-0.5 font-display text-[10px] text-[#1a1523]">
                      {fileCount}
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          )}

          {/* Área central: Lienzo Blockly/Código/Consola (sin barra horizontal duplicada arriba) */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="min-h-[440px] flex-1 bg-white p-2 text-[#1a1523] md:min-h-[520px]">
              <div className={tab === "index" && !consoleOpen ? "" : "hidden"}>
                <BlocklyReal
                  lessonId="playground"
                  storageSuffix="html"
                  displayFamily="html"
                  onChange={setHtmlSheet}
                />
              </div>
              <div className={tab === "estilos" && !consoleOpen ? "" : "hidden"}>
                <BlocklyReal
                  lessonId="playground"
                  storageSuffix="css"
                  displayFamily="css"
                  onChange={setCssSheet}
                />
              </div>
              <div className={tab === "logica" && !consoleOpen ? "" : "hidden"}>
                <BlocklyReal
                  lessonId="playground"
                  storageSuffix="js"
                  displayFamily="js"
                  onChange={setJsSheet}
                />
              </div>
              {enCodigo && !consoleOpen && (
                <CodeView
                  editable
                  html={codigo.html}
                  css={codigo.css}
                  js={codigo.js}
                  onChange={(lang, text) => {
                    setCodigo((c) => ({ ...c, [lang]: text }));
                    setDirty(true);
                  }}
                />
              )}
              {consoleOpen && (
                <JsConsole
                  html={enCodigo ? codigo.html : gen.html}
                  css={enCodigo ? codigo.css : gen.css}
                  js={enCodigo ? codigo.js : gen.js}
                  expanded
                />
              )}
            </div>
          </div>
        </div>

        {/* 3. Barra de estado inferior (blanco, naranja y negro) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#1a1523] bg-[#1a1523] px-3.5 py-1.5 font-display text-[11px] font-bold text-white">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBubbleCollapsed((v) => !v)}
              className={`flex items-center gap-1.5 rounded-md border border-white/30 px-2 py-0.5 font-black ${
                diagnostics.length > 0
                  ? "bg-[#FF6B35] text-white"
                  : "bg-white text-[#1a1523]"
              }`}
            >
              <Icon
                name={diagnostics.length > 0 ? "warning" : "checkCircle"}
                size={12}
              />
              <span>
                {diagnostics.length === 0
                  ? "0 errores"
                  : `${diagnostics.length} problema(s) detectado(s)`}
              </span>
            </button>
            <span className="hidden sm:inline">
              Modo: {consoleOpen ? "Consola JS" : enCodigo ? "Código manual" : "Bloques"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>
              HTML:{htmlSheet.count} · CSS:{cssSheet.count} · JS:{jsSheet.count}
            </span>
          </div>
        </div>
      </div>

      {/* ALERTA CON BLOCKY ROJO EN CHIQUITO + GLOBO DE TEXTO EN LA ESQUINA INFERIOR DERECHA (SOLO PLAYGROUND) */}
      {diagnostics.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 flex max-w-sm flex-col items-end gap-1.5"
        >
          {!bubbleCollapsed && (
            <div className="relative w-80 sm:w-96 rounded-3xl border-4 border-[#1a1523] bg-white p-3.5 text-[#1a1523] shadow-[6px_6px_0_#1a1523]">
              <div className="flex items-center justify-between gap-2 border-b-2 border-[#1a1523] pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-5 items-center gap-1 rounded-full border border-[#1a1523] bg-[#FF6B35] px-2 text-[10px] font-black text-white">
                    <Icon name="warning" size={11} />
                    Alerta ({diagnostics.length})
                  </span>
                  <span className="font-display text-xs font-black text-[#1a1523]">
                    Revisa estos bloques
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setBubbleCollapsed(true)}
                  className="rounded-lg border-2 border-[#1a1523] bg-white px-2 py-0.5 text-[10px] font-black text-[#1a1523] hover:bg-[#FF6B35] hover:text-white"
                  title="Minimizar globo"
                >
                  Minimizar
                </button>
              </div>

              <div className="mt-2 flex max-h-48 flex-col gap-1.5 overflow-y-auto pr-0.5">
                {diagnostics.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => selectTab(d.tab)}
                    className="flex flex-col items-start gap-1 rounded-2xl border-2 border-[#1a1523] bg-white p-2 text-left transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span className="truncate font-display text-xs font-black text-[#1a1523]">
                        {d.blockLabel}
                      </span>
                      <span className="shrink-0 rounded-full border border-[#1a1523] bg-[#FF6B35] px-2 py-0.5 font-display text-[10px] font-black text-white">
                        {d.file}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold leading-snug text-[#1a1523]">
                      {d.reason}
                    </p>
                  </button>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="
                  absolute -bottom-2.5 right-7 h-4 w-4 rotate-45
                  border-b-4 border-r-4 border-[#1a1523] bg-white
                "
              />
            </div>
          )}

          {/* Blocky rojo en chiquito */}
          <button
            type="button"
            onClick={() => setBubbleCollapsed((v) => !v)}
            className="group relative flex items-center gap-2 rounded-full border-3 border-[#1a1523] bg-[#FF6B35] p-1.5 pr-3 text-white shadow-[4px_4px_0_#1a1523] transition-transform hover:scale-105"
            title="Ver errores detectados en bloques o sintaxis"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={redBlockyImg}
              alt="Blocky rojo alerta de errores"
              className="h-11 w-11 rounded-full border-2 border-[#1a1523] bg-white object-contain"
            />
            <div className="flex flex-col items-start text-left">
              <span className="font-display text-xs font-black leading-none">
                {diagnostics.length} {diagnostics.length === 1 ? "error" : "errores"}
              </span>
              <span className="text-[10px] font-bold text-white">
                {bubbleCollapsed ? "Ver globo" : "Ocultar"}
              </span>
            </div>
          </button>
        </div>
      )}

      <FilesModal
        open={filesOpen}
        onClose={() => setFilesOpen(false)}
        lessonId="playground"
        copyMode={enCodigo ? "url" : "id"}
      />

      <PreviewModal
        open={preview}
        onClose={() => setPreview(false)}
        srcDoc={activeSrcDoc}
        title={nombre}
        count={enCodigo ? manualCode.length : gen.count}
        onPublish={() => guardar()}
        publishLabel="Guardar"
      />
      <ReplaceLibraryModal
        open={!!replaceState}
        kind="proyecto"
        limit={replaceState?.limit ?? 5}
        existing={replaceState?.existing ?? []}
        replacingSlug={replacingSlug}
        onReplace={(oldSlug) => guardar(oldSlug, replaceState?.pendingSlug)}
        onClose={() => setReplaceState(null)}
      />
    </div>
  );
}
