"use client";

import { PLANTILLAS } from "@/data/cursos";
import {
  deleteProjectLocal,
  getProjects,
  saveProject,
  type LocalProject,
} from "@/lib/store";
import {
  deleteProjectCloud,
  fetchMyProjects,
  updateProjectVisibility,
  type CloudProject,
  type Visibilidad,
} from "@/lib/projects";
import { useSession } from "@/lib/supabase/session";
import { useNotice } from "@/lib/notice";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

const VIS_LABEL: Record<Visibilidad, string> = {
  public: "Público",
  unlisted: "Oculto",
  private: "Privado",
};

export default function Proyectos() {
  const { notify, askDanger } = useNotice();
  const { user } = useSession();
  const [mine, setMine] = useState<LocalProject[]>(() => getProjects());
  const [cloud, setCloud] = useState<CloudProject[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  useEffect(() => {
    const h = () => setMine(getProjects());
    window.addEventListener("bw-projects", h);
    return () => window.removeEventListener("bw-projects", h);
  }, []);

  useEffect(() => {
    if (!user) return;
    let live = true;
    fetchMyProjects()
      .then((list) => {
        if (live) setCloud(list);
      })
      .finally(() => {
        if (live) setLoadedFor(user.id);
      });
    return () => {
      live = false;
    };
  }, [user]);

  const refresh = async () => {
    setMine(getProjects());
    if (user) setCloud(await fetchMyProjects());
  };

  const borrar = async (slug: string, enNube: boolean) => {
    const ok = await askDanger({
      title: "Borrar proyecto",
      body: `Se borrará /p/${slug}${enNube ? " de la nube" : " de este dispositivo"}. No se puede deshacer.`,
      confirmLabel: "Borrar",
    });
    if (!ok) return;
    if (enNube) {
      const cloudOk = await deleteProjectCloud(slug);
      if (!cloudOk) {
        notify("No se pudo borrar en la nube. Intenta de nuevo.", "error");
        return;
      }
    }
    deleteProjectLocal(slug);
    await refresh();
    notify("Proyecto borrado", "exito");
  };

  const cambiarVisibilidad = async (slug: string, actual: Visibilidad) => {
    const next: Visibilidad = actual === "private" ? "unlisted" : "private";
    const ok = await updateProjectVisibility(slug, next);
    if (!ok) {
      notify("No se pudo cambiar la privacidad", "error");
      return;
    }
    await refresh();
    notify(next === "private" ? "Proyecto privado: solo tú puedes verlo" : "Proyecto oculto: cualquiera con el link puede verlo", "exito");
  };

  const visibleCloud = user ? cloud : [];
  const loading = !!user && loadedFor !== user.id;
  const cloudSlugs = new Set(visibleCloud.map((c) => c.slug));
  const localOnly = mine.filter((m) => !cloudSlugs.has(m.slug));

  return (
    <div className="flex flex-col gap-4">
      <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold">
        <Icon name="palette" size={28} />
        Plantillas estilo WordPress
      </h1>
      <p className="text-sm opacity-70">
        Elige una, personalízala en el Playground y publícala.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        {PLANTILLAS.map((p) => (
          <div
            key={p.slug}
            className="rounded-3xl border-4 border-[#1a1523] bg-white overflow-hidden block-shadow"
          >
            <div className="h-[160px] overflow-hidden bg-white border-b-2">
              <iframe
                title={p.slug}
                sandbox=""
                srcDoc={p.html}
                className="w-full h-full pointer-events-none"
              />
            </div>
            <div className="p-4">
              <div className="font-display font-extrabold">{p.nombre}</div>
              <div className="text-sm opacity-70">{p.desc}</div>
              <div className="mt-2 flex gap-2">
                <Link
                  href={`/p/${p.slug}`}
                  className="flex-1 text-center rounded-xl border-2 font-bold py-1 text-sm"
                >
                  Ver
                </Link>
                <button
                  onClick={() => {
                    const slug = `${p.slug}-${Math.random().toString(36).slice(2, 6)}`;
                    saveProject({
                      slug,
                      nombre: p.nombre,
                      html: p.html,
                      fecha: new Date().toISOString(),
                    });
                    setMine(getProjects());
                    notify("Plantilla clonada a Mis proyectos", "exito", {
                      label: "Ver",
                      href: `/p/${slug}`,
                    });
                  }}
                  className="flex-1 rounded-xl bg-[#1a1523] text-white font-bold py-1 text-sm"
                >
                  Usar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <h2 className="font-display text-xl font-extrabold">
          Mis proyectos ({visibleCloud.length + localOnly.length})
        </h2>
        {loading && (
          <span className="flex items-center gap-1 text-xs font-bold opacity-70">
            <Icon name="hourglass" size={13} />
            Cargando nube...
          </span>
        )}
        {!user && (
          <Link href="/login?next=%2Fproyectos" className="text-sm font-bold underline">
            Inicia sesión para verlos en todos tus dispositivos
          </Link>
        )}
      </div>

      {visibleCloud.length + localOnly.length === 0 ? (
        <p className="flex items-center gap-1.5 text-sm opacity-70">
          Aún no publicas. Ve al Playground
          <Icon name="blocks" size={15} />
        </p>
      ) : (
        <div className="grid gap-2">
          {visibleCloud.map((p) => (
            <div
              key={p.slug}
              className="flex flex-wrap items-center gap-2 rounded-xl border-2 p-3 text-sm font-bold"
            >
              <Icon name="cloud" size={15} className="text-green-700" />
              <Link href={`/p/${p.slug}`} className="underline">
                {p.nombre} · /p/{p.slug}
              </Link>
              <span className="rounded-full border px-2 py-0.5 text-xs">
                {VIS_LABEL[p.visibilidad]}
              </span>
              <div className="ml-auto flex gap-2">
                <button
                  onClick={() => cambiarVisibilidad(p.slug, p.visibilidad)}
                  className="rounded-lg border-2 px-2 py-1 text-xs font-bold"
                >
                  {p.visibilidad === "private" ? "Hacer oculto" : "Hacer privado"}
                </button>
                <button
                  onClick={() => borrar(p.slug, true)}
                  className="rounded-lg border-2 border-red-500 px-2 py-1 text-xs font-bold text-red-700"
                >
                  Borrar
                </button>
              </div>
            </div>
          ))}
          {localOnly.map((p) => (
            <div
              key={p.slug}
              className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-dashed p-3 text-sm font-bold opacity-90"
            >
              <Icon name="folder" size={15} />
              <Link href={`/p/${p.slug}`} className="underline">
                {p.nombre} · /p/{p.slug}
              </Link>
              <span className="rounded-full border px-2 py-0.5 text-xs">
                Solo este dispositivo
              </span>
              <div className="ml-auto">
                <button
                  onClick={() => borrar(p.slug, false)}
                  className="rounded-lg border-2 border-red-500 px-2 py-1 text-xs font-bold text-red-700"
                >
                  Borrar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
