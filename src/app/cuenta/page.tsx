"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Bloqui } from "@/components/Bloqui";
import { Icon } from "@/components/Icon";
import {
  BLOQUI_AVATARS,
  getAvatarById,
  getSelectedAvatarId,
  saveSelectedAvatarId,
  subscribeAvatar,
} from "@/lib/avatars";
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

  const selectedAvatarId = useSyncExternalStore(
    subscribeAvatar,
    () =>
      getSelectedAvatarId(
        user?.user_metadata?.avatar_id as string | undefined,
      ),
    () => "bloqui-oro",
  );
  const currentAvatar = getAvatarById(selectedAvatarId);

  const elegirAvatar = async (id: string) => {
    const picked = getAvatarById(id);
    await saveSelectedAvatarId(picked.id);
    notify(`Avatar cambiado a ${picked.nombre}`, "exito");
  };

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
        cuenta: { id: user?.id, email: user?.email, avatar: selectedAvatarId },
        scope: getActiveScope(),
        local,
        nube: {
          proyectos: await fetchMyProjects(),
          certificados: await getCloudCerts(),
          examen: await getExamCloud(),
        },
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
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
    <div className="mx-auto flex max-w-[680px] flex-col gap-5 font-display">
      <h1 className="flex items-center gap-2 text-3xl font-extrabold text-[#1a1523]">
        <Icon name="user" size={28} />
        Mi cuenta
      </h1>

      {/* Tarjeta de perfil actual */}
      <div className="flex items-center gap-4 rounded-3xl border-4 border-[#1a1523] bg-white p-4 shadow-[6px_6px_0_#1a1523]">
        <div className="shrink-0">
          <Bloqui size={68} color={currentAvatar.color} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xl font-black text-[#1a1523]">
            {user?.user_metadata?.nombre || user?.email || "Invitado"}
          </p>
          <p className="truncate text-sm font-bold text-[#3d354b]">
            {user?.email}
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black text-[#1a1523]">
            <span
              className="h-2.5 w-2.5 rounded-full border border-[#1a1523]"
              style={{ backgroundColor: currentAvatar.color }}
            />
            Avatar activo: {currentAvatar.nombre}
          </span>
        </div>
      </div>

      {/* Selector de 12 avatares con la cara de Blocky */}
      <section className="rounded-3xl border-4 border-[#1a1523] bg-white p-5 shadow-[6px_6px_0_#1a1523]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#1a1523]">
              Elige tu avatar de Blocky (12 colores)
            </h2>
            <p className="text-xs font-bold text-[#3d354b]">
              Selecciona el color de tu Blocky para tu icono de perfil en la
              barra superior.
            </p>
          </div>
          <span className="rounded-full border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-0.5 text-xs font-black text-white">
            12 estilos
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {BLOQUI_AVATARS.map((av) => {
            const isSelected = av.id === currentAvatar.id;
            return (
              <button
                key={av.id}
                type="button"
                onClick={() => elegirAvatar(av.id)}
                aria-pressed={isSelected}
                className={`group relative flex flex-col items-center gap-1.5 rounded-2xl border-3 p-2.5 transition-all ${
                  isSelected
                    ? "border-[#1a1523] bg-[#fff8ec] shadow-[4px_4px_0_#1a1523] -translate-y-0.5"
                    : "border-[#1a1523]/25 bg-white hover:border-[#1a1523] hover:bg-[#fff8ec]/60"
                }`}
              >
                {isSelected && (
                  <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#1a1523] bg-[#FF6B35] text-white">
                    <Icon name="check" size={12} />
                  </span>
                )}
                <div className="transition-transform group-hover:scale-105">
                  <Bloqui size={54} color={av.color} />
                </div>
                <span className="w-full truncate text-center text-[11px] font-black text-[#1a1523]">
                  {av.nombre}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex flex-col gap-2 rounded-2xl border-2 border-[#1a1523] bg-white p-4">
        <h2 className="text-lg font-extrabold">Tus datos</h2>
        <p className="text-sm font-bold opacity-70">
          Descarga un JSON con tu progreso local, proyectos, certificados y
          resultados del examen.
        </p>
        <button
          onClick={exportar}
          disabled={busy}
          className="flex w-fit items-center gap-2 rounded-xl bg-[#1a1523] px-4 py-2 font-bold text-white disabled:opacity-50"
        >
          <Icon name="save" size={16} />
          {busy ? "Preparando..." : "Exportar mis datos"}
        </button>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border-2 border-red-300 bg-white p-4">
        <h2 className="text-lg font-extrabold">Borrar mi cuenta</h2>
        <p className="text-sm font-bold opacity-70">
          En la beta el borrado se procesa manualmente para no eliminar datos por
          error. Escríbenos desde el correo de tu cuenta y lo gestionamos.
        </p>
        <a
          href={`mailto:contacto@blockweb.com?subject=${encodeURIComponent("Borrar mi cuenta de BLOCKWEB")}&body=${encodeURIComponent(`Hola, quiero borrar mi cuenta: ${user?.email || ""}`)}`}
          className="flex w-fit items-center gap-2 rounded-xl border-2 border-red-500 px-4 py-2 font-bold text-red-700"
        >
          <Icon name="trash" size={16} />
          Solicitar borrado
        </a>
      </div>

      <div className="flex flex-wrap gap-3 text-sm font-bold">
        <Link href="/privacidad" className="underline">
          Privacidad
        </Link>
        <Link href="/terminos" className="underline">
          Términos
        </Link>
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
