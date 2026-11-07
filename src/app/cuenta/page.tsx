"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useNotice } from "@/lib/notice";
import { fetchMyProjects } from "@/lib/projects";
import { getCloudCerts, getExamCloud } from "@/lib/store";
import { getActiveScope, scopedKeys } from "@/lib/storage";
import { useSession } from "@/lib/supabase/session";

export default function CuentaPage() {
  const { user, signOut } = useSession();
  const { notify } = useNotice();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const exportar = async () => {
    setBusy(true);
    try {
      const local: Record<string, string> = {};
      // Solo los datos de la cuenta activa; nunca la caché de otra sesión.
      for (const key of scopedKeys()) {
        local[key] = localStorage.getItem(key) || "";
      }
      const data = {
        exportado: new Date().toISOString(),
        cuenta: { id: user?.id, email: user?.email },
        scope: getActiveScope(),
        local,
        nube: {
          proyectos: await fetchMyProjects(),
          certificados: await getCloudCerts(),
          examen: await getExamCloud(),
        },
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `blockweb-datos-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify("Datos exportados", "exito");
    } catch {
      notify("No se pudieron exportar los datos", "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-[620px] mx-auto flex flex-col gap-4">
      <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold">
        <Icon name="user" size={28} />
        Mi cuenta
      </h1>
      <div className="rounded-2xl border-4 border-[#1a1523] bg-white p-4">
        <p className="font-bold">
          {user?.user_metadata?.nombre || user?.email || "Invitado"}
        </p>
        <p className="text-sm opacity-70">{user?.email}</p>
      </div>

      <div className="rounded-2xl border-2 p-4 flex flex-col gap-2">
        <h2 className="font-display text-lg font-extrabold">Tus datos</h2>
        <p className="text-sm opacity-70">
          Descarga un JSON con tu progreso local, proyectos, certificados y
          resultados del examen.
        </p>
        <button
          onClick={exportar}
          disabled={busy}
          className="w-fit flex items-center gap-2 rounded-xl bg-[#1a1523] text-white font-bold px-4 py-2 disabled:opacity-50"
        >
          <Icon name="save" size={16} />
          {busy ? "Preparando..." : "Exportar mis datos"}
        </button>
      </div>

      <div className="rounded-2xl border-2 border-red-300 p-4 flex flex-col gap-2">
        <h2 className="font-display text-lg font-extrabold">Borrar mi cuenta</h2>
        <p className="text-sm opacity-70">
          En la beta el borrado se procesa manualmente para no eliminar datos por
          error. Escríbenos desde el correo de tu cuenta y lo gestionamos.
        </p>
        <a
          href={`mailto:contacto@blockweb.com?subject=${encodeURIComponent("Borrar mi cuenta de BLOCKWEB")}&body=${encodeURIComponent(`Hola, quiero borrar mi cuenta: ${user?.email || ""}`)}`}
          className="w-fit flex items-center gap-2 rounded-xl border-2 border-red-500 text-red-700 font-bold px-4 py-2"
        >
          <Icon name="trash" size={16} />
          Solicitar borrado
        </a>
      </div>

      <div className="flex flex-wrap gap-3 text-sm font-bold">
        <Link href="/privacidad" className="underline">Privacidad</Link>
        <Link href="/terminos" className="underline">Términos</Link>
        <button
          onClick={async () => {
            await signOut();
            notify("Sesión cerrada", "exito");
            router.replace("/login");
          }}
          className="underline"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
