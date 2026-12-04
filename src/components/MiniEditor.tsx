"use client";

import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { FilesModal, useAssetCount } from "./FilesModal";
import { PreviewModal } from "./PreviewModal";
import { Icon, type IconName } from "./Icon";
import { CodeView } from "./CodeView";
import { EditorTabBar } from "./EditorTabBar";
import { JsConsole } from "./JsConsole";
import { BlocklyCanvasSkeleton } from "./LoadingStates";
import { combineSrcDoc } from "@/lib/blockly/generators";
import type { Generated } from "./BlocklyReal";
import type { Leccion } from "@/data/cursos";

const BlocklyReal = dynamic(
  () => import("./BlocklyReal").then((m) => m.BlocklyReal),
  {
    ssr: false,
    loading: () => <BlocklyCanvasSkeleton />,
  },
);

const EMPTY_SHEET: Generated = {
  html: "",
  css: "",
  js: "",
  srcDoc: "",
  count: 0,
  types: [],
  purged: [],
};

export function MiniEditor({
  lessonId,
  curso,
  gen,
  onChange,
  instruccion,
  estado,
  showFiles,
  previewTitle,
  onPublish,
  publishLabel,
  starterXml,
  storageSuffix,
}: {
  lessonId: string;
  curso: Leccion["curso"];
  gen: Generated;
  onChange: (g: Generated) => void;
  instruccion?: ReactNode;
  estado?: ReactNode;
  showFiles: boolean;
  previewTitle: string;
  onPublish?: () => void;
  publishLabel?: ReactNode;
  starterXml?: string;
  storageSuffix?: string;
}) {
  void instruccion;
  void estado;
  const [preview, setPreview] = useState(false);
  const [filesOpen, setFilesOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [tab, setTab] = useState(
    curso === "css" ? "estilos" : curso === "js" ? "logica" : "index",
  );
  const fileCount = useAssetCount(lessonId);

  // Hojas independientes por lenguaje: index.html, estilos.css y logica.js
  const [htmlSheet, setHtmlSheet] = useState<Generated>(EMPTY_SHEET);
  const [cssSheet, setCssSheet] = useState<Generated>(EMPTY_SHEET);
  const [jsSheet, setJsSheet] = useState<Generated>(EMPTY_SHEET);

  const isCssLinked =
    curso !== "css" ||
    /<link\b[^>]*href=["'][^"']*estilos\.css["']/i.test(htmlSheet.html);

  useEffect(() => {
    const html = htmlSheet.html;
    const css = isCssLinked ? cssSheet.css : "";
    const js = jsSheet.js;
    const types = [
      ...htmlSheet.types,
      ...(curso !== "html" ? cssSheet.types : []),
      ...(curso === "js" ? jsSheet.types : []),
    ];
    const count =
      htmlSheet.count +
      (curso !== "html" ? cssSheet.count : 0) +
      (curso === "js" ? jsSheet.count : 0);

    onChange({
      html,
      css,
      js,
      srcDoc: combineSrcDoc(html, css, js),
      count,
      types,
      purged: [],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [htmlSheet, cssSheet, jsSheet, curso, isCssLinked]);

  const tabs: {
    id: string;
    text: string;
    icon: IconName;
    desc: string;
    family: "html" | "css" | "js";
  }[] = [
    {
      id: "index",
      text: "index.html",
      icon: "file",
      desc: "HTML",
      family: "html" as const,
    },
    ...(curso !== "html"
      ? [
          {
            id: "estilos",
            text: "estilos.css",
            icon: "palette" as const,
            desc: "CSS",
            family: "css" as const,
          },
        ]
      : []),
    ...(curso === "js"
      ? [
          {
            id: "logica",
            text: "logica.js",
            icon: "bolt" as const,
            desc: "JS",
            family: "js" as const,
          },
        ]
      : []),
    {
      id: "codigo",
      text: "código",
      icon: "keyboard" as const,
      desc: "HTML/CSS/JS reales",
      family: "html" as const,
    },
  ];

  const cssSuffix = storageSuffix ? `${storageSuffix}-css` : "css";
  const jsSuffix = storageSuffix ? `${storageSuffix}-js` : "js";

  return (
    <div className="rounded-3xl overflow-hidden border-4 border-[#1a1523] bg-[#1e1e2e] text-white block-shadow">
      {/* Barra tabs estilo VS Code + botón de vista previa (ojo) + consola + archivos */}
      <EditorTabBar
        tabs={tabs}
        active={tab}
        onSelect={(next) => {
          setConsoleOpen(false);
          setTab(next);
        }}
        fileCount={fileCount}
        showFiles={showFiles}
        onOpenFiles={() => setFilesOpen(true)}
        onPreview={() => setPreview(true)}
        consoleOpen={consoleOpen}
        onToggleConsole={curso === "js" ? () => setConsoleOpen((v) => !v) : undefined}
        blockCount={gen.count}
      />

      {/* Aviso si está en curso CSS y aún no enlaza estilos.css en index.html */}
      {curso === "css" && !isCssLinked && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1a1523] bg-[#FFC700] px-3.5 py-2 text-xs font-extrabold text-[#1a1523]">
          <span className="flex items-center gap-1.5">
            <Icon name="warning" size={15} />
            <span>
              Tu archivo <code>index.html</code> aún no enlaza{" "}
              <code>estilos.css</code>. Conéctalos con el bloque{" "}
              <strong>enlazar hoja CSS &lt;link href=&quot;estilos.css&quot;&gt;</strong>.
            </span>
          </span>
          {tab !== "index" && (
            <button
              type="button"
              onClick={() => setTab("index")}
              className="rounded-lg border-2 border-[#1a1523] bg-white px-2.5 py-1 text-xs font-black text-[#1a1523] hover:bg-[#fff8ec]"
            >
              Ir a index.html
            </button>
          )}
        </div>
      )}

      {/* Editor a todo el ancho con hojas separadas por archivo */}
      <div className="p-2 bg-white min-h-[420px] md:min-h-[520px] text-[#1a1523]">
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-black/60 mb-1">
          {consoleOpen ? (
            <>
              <Icon name="bolt" size={12} />
              Consola JavaScript — ejecuta tu código y revisa <code>console.log()</code> o errores
            </>
          ) : tab === "index" ? (
            <>
              <Icon name="file" size={12} />
              Archivo <code>index.html</code> — estructura HTML y enlace{" "}
              <code>&lt;link rel=&quot;stylesheet&quot; href=&quot;estilos.css&quot;&gt;</code>
            </>
          ) : tab === "estilos" ? (
            <>
              <Icon name="palette" size={12} />
              Archivo <code>estilos.css</code> — hoja de estilos independiente (solo bloques CSS)
            </>
          ) : tab === "logica" ? (
            <>
              <Icon name="bolt" size={12} />
              Archivo <code>logica.js</code> — hoja de lógica independiente (solo bloques JS)
            </>
          ) : (
            <>
              <Icon name="keyboard" size={12} />
              Código generado por tus hojas separadas (solo lectura)
            </>
          )}
        </p>

        {/* Hoja 1: index.html (solo bloques HTML) */}
        <div className={tab === "index" && !consoleOpen ? "" : "hidden"}>
          <BlocklyReal
            curso={curso}
            lessonId={lessonId}
            starterXml={starterXml}
            storageSuffix={storageSuffix}
            displayFamily="html"
            onChange={setHtmlSheet}
          />
        </div>

        {/* Hoja 2: estilos.css (solo bloques CSS, en su propio lienzo separado) */}
        {curso !== "html" && (
          <div className={tab === "estilos" && !consoleOpen ? "" : "hidden"}>
            <BlocklyReal
              curso={curso}
              lessonId={lessonId}
              storageSuffix={cssSuffix}
              displayFamily="css"
              onChange={setCssSheet}
            />
          </div>
        )}

        {/* Hoja 3: logica.js (solo bloques JS, en su propio lienzo separado) */}
        {curso === "js" && (
          <div className={tab === "logica" && !consoleOpen ? "" : "hidden"}>
            <BlocklyReal
              curso={curso}
              lessonId={lessonId}
              storageSuffix={jsSuffix}
              displayFamily="js"
              onChange={setJsSheet}
            />
          </div>
        )}

        {tab === "codigo" && !consoleOpen && (
          <CodeView html={gen.html} css={cssSheet.css} js={gen.js} />
        )}

        {curso === "js" && consoleOpen && (
          <JsConsole html={gen.html} css={cssSheet.css} js={gen.js} expanded />
        )}
      </div>

      <FilesModal
        open={filesOpen}
        onClose={() => setFilesOpen(false)}
        lessonId={lessonId}
      />

      <PreviewModal
        open={preview}
        onClose={() => setPreview(false)}
        srcDoc={gen.srcDoc}
        title={previewTitle}
        count={gen.count}
        onPublish={onPublish}
        publishLabel={publishLabel}
      />
    </div>
  );
}
