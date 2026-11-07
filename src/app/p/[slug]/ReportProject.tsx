"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useNotice } from "@/lib/notice";
import { reportProject } from "@/lib/projects";
import { useSession } from "@/lib/supabase/session";

const MOTIVOS = ["Contenido inapropiado", "Spam", "Acoso", "Datos personales", "Otro"];

export function ReportProject({ slug }: { slug: string }) {
  const { user } = useSession();
  const { notify } = useNotice();
  const [open, setOpen] = useState(false);
  const [motivo, setMotivo] = useState(MOTIVOS[0]);
  const [detalle, setDetalle] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (!user) {
    return (
      <Link href={`/login?next=${encodeURIComponent(`/p/${slug}`)}`} className="text-xs font-bold underline opacity-70">
        Inicia sesión para reportar esta página
      </Link>
    );
  }

  if (done) {
    return (
      <p className="flex items-center gap-1.5 text-xs font-bold text-green-700">
        <Icon name="check" size={14} />
        Reporte enviado. Gracias por cuidar la comunidad.
      </p>
    );
  }

  const enviar = async () => {
    setBusy(true);
    const ok = await reportProject(slug, motivo, detalle);
    setBusy(false);
    if (!ok) {
      notify("No se pudo enviar el reporte. Revisa tu conexión.", "error");
      return;
    }
    setDone(true);
    notify("Reporte enviado", "exito");
  };

  return (
    <div className="text-xs">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 font-bold underline opacity-70">
        <Icon name="warning" size={13} />
        Reportar esta página
      </button>
      {open && (
        <div className="mt-2 rounded-xl border-2 p-3 flex flex-col gap-2 max-w-[420px]">
          <select
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            className="rounded-lg border-2 px-2 py-1 font-bold bg-white"
          >
            {MOTIVOS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <textarea
            value={detalle}
            onChange={(e) => setDetalle(e.target.value)}
            placeholder="Cuéntanos qué pasa (opcional)"
            maxLength={500}
            className="rounded-lg border-2 px-2 py-1 font-bold bg-transparent"
            rows={2}
          />
          <button
            onClick={enviar}
            disabled={busy}
            className="rounded-lg bg-[#1a1523] text-white font-bold px-3 py-1.5 disabled:opacity-50"
          >
            {busy ? "Enviando..." : "Enviar reporte"}
          </button>
        </div>
      )}
    </div>
  );
}
