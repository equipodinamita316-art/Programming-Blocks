"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

type LogEntry = {
  id: number;
  kind: "log" | "warn" | "error" | "info";
  text: string;
};

// Construye un documento sandboxed que ejecuta HTML+CSS+JS, captura console.* y errores,
// y envía los mensajes por postMessage al padre sin exponer la app principal.
function buildRunnerSrcDoc(html: string, css: string, js: string, runId: number): string {
  const safeJs = js.replace(/<\/script>/gi, "<\\/script>");
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>${css}</style>
<script>
(function(){
  const RUN_ID = ${runId};
  const send = (kind, args) => {
    try {
      const text = args.map((a) => {
        if (typeof a === "string") return a;
        try { return JSON.stringify(a); } catch { return String(a); }
      }).join(" ");
      parent.postMessage({ __bw_console: true, runId: RUN_ID, kind, text }, "*");
    } catch {}
  };
  const origLog = console.log;
  const origWarn = console.warn;
  const origErr = console.error;
  console.log = (...a) => { send("log", a); origLog.apply(console, a); };
  console.warn = (...a) => { send("warn", a); origWarn.apply(console, a); };
  console.error = (...a) => { send("error", a); origErr.apply(console, a); };
  window.alert = (m) => send("info", ["[alert]", String(m ?? "")]);
  window.onerror = (msg, _src, line) => {
    send("error", [String(msg) + (line ? " (línea " + line + ")" : "")]);
    return true;
  };
  window.onunhandledrejection = (e) => {
    send("error", ["Error asíncrono:", e?.reason?.message || String(e?.reason || "desconocido")]);
  };
  window.__bw_start = performance.now();
})();
</script>
</head>
<body>
${html}
<script>
try {
${safeJs}
  const ms = Math.max(1, Math.round(performance.now() - window.__bw_start));
  parent.postMessage({ __bw_console: true, runId: ${runId}, kind: "done", text: String(ms) }, "*");
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
}
</script>
</body>
</html>`;
}

export function JsConsole({
  html,
  css,
  js,
  expanded = false,
}: {
  html: string;
  css: string;
  js: string;
  expanded?: boolean;
}) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const [execMs, setExecMs] = useState<string | null>(null);
  const [runnerDoc, setRunnerDoc] = useState<string | null>(null);
  const runIdRef = useRef(0);
  const logIdRef = useRef(1);
  const timeoutRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setRunning(false);
    setRunnerDoc(null);
  }, []);

  const run = useCallback(() => {
    stop();
    const id = ++runIdRef.current;
    setLogs([]);
    setExecMs(null);
    setRunning(true);
    setRunnerDoc(buildRunnerSrcDoc(html, css, js, id));
    // Límite de seguridad anti-ciclos infinitos (4 segundos)
    timeoutRef.current = window.setTimeout(() => {
      if (runIdRef.current !== id) return;
      setLogs((prev) => [
        ...prev,
        {
          id: logIdRef.current++,
          kind: "error",
          text: "Ejecución detenida: superó el tiempo límite (posible ciclo infinito).",
        },
      ]);
      setRunning(false);
      setRunnerDoc(null);
    }, 4000);
  }, [html, css, js, stop]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const d = e.data as
        | { __bw_console?: boolean; runId?: number; kind?: string; text?: string }
        | undefined;
      if (!d || !d.__bw_console || d.runId !== runIdRef.current) return;
      if (d.kind === "done") {
        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        setRunning(false);
        setExecMs(d.text || "1");
        return;
      }
      const kind =
        d.kind === "warn" || d.kind === "error" || d.kind === "info"
          ? d.kind
          : "log";
      setLogs((prev) => [
        ...prev.slice(-80),
        { id: logIdRef.current++, kind, text: String(d.text ?? "") },
      ]);
    };
    window.addEventListener("message", onMsg);
    return () => {
      window.removeEventListener("message", onMsg);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className={`${expanded ? "" : "mt-2 "}overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-white text-[#1a1523]`}>
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-[#1a1523] bg-[#FF6B35] px-3 py-2 text-xs text-white">
        <span className="flex items-center gap-1.5 font-display font-black text-white">
          <Icon name="terminal" size={14} />
          CONSOLA JS (aislada)
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={run}
            className="flex items-center gap-1 rounded-lg border-2 border-[#1a1523] bg-white px-3 py-1 font-extrabold text-[#1a1523] hover:bg-[#1a1523] hover:text-white"
          >
            <Icon name="play" size={12} />
            Ejecutar
          </button>
          {running && (
            <button
              type="button"
              onClick={stop}
              className="flex items-center gap-1 rounded-lg border-2 border-[#1a1523] bg-[#1a1523] px-2.5 py-1 font-extrabold text-white"
            >
              <Icon name="x" size={12} />
              Detener
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              stop();
              setLogs([]);
              setExecMs(null);
            }}
            className="rounded-lg border-2 border-[#1a1523] bg-white px-2.5 py-1 font-bold text-[#1a1523] hover:bg-[#1a1523] hover:text-white"
          >
            Limpiar
          </button>
        </div>
      </div>

      <div className={`${expanded ? "min-h-[360px] max-h-[460px]" : "max-h-40 min-h-[72px]"} overflow-y-auto bg-white px-3 py-2 font-mono text-xs leading-relaxed text-[#1a1523]`}>
        {logs.length === 0 ? (
          <p className="text-[#1a1523]/60">
            Pulsa &ldquo;Ejecutar&rdquo; para probar tus instrucciones JavaScript y ver la salida de console.log() o errores.
          </p>
        ) : (
          logs.map((l) => (
            <div
              key={l.id}
              className={
                l.kind === "error"
                  ? "text-[#FF6B35] font-extrabold"
                  : l.kind === "warn"
                    ? "text-[#FF6B35] font-bold"
                    : "text-[#1a1523] font-bold"
              }
            >
              <span className="mr-1.5 text-[#FF6B35] font-black">&gt;</span>
              {l.text}
            </div>
          ))
        )}
        {execMs && (
          <div className="mt-1 border-t border-[#1a1523]/20 pt-1 text-[11px] font-bold text-[#1a1523]/60">
            Ejecución finalizada · {execMs} ms
          </div>
        )}
      </div>

      {runnerDoc && (
        <iframe
          title="js-sandbox-console"
          sandbox="allow-scripts"
          srcDoc={runnerDoc}
          className="hidden"
        />
      )}
    </div>
  );
}
