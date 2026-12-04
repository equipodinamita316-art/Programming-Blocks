"use client";

import {
  deleteProjectLocal,
  getProjects,
  type LocalProject,
} from "@/lib/store";
import {
  deleteProjectCloud,
  fetchMyProjects,
  getLibraryKind,
  MAX_LESSON_SAVES,
  MAX_PROJECT_SAVES,
  updateProjectVisibility,
  type CloudProject,
  type LibraryItem,
  type LibraryKind,
  type Visibilidad,
} from "@/lib/projects";
import { useSession } from "@/lib/supabase/session";
import { useNotice } from "@/lib/notice";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { ExplorerTableSkeleton } from "@/components/LoadingStates";

const VIS_LABEL: Record<Visibilidad, string> = {
  public: "Público",
  unlisted: "Con enlace",
  private: "Privado",
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function BibliotecaPage() {
  const { notify, askDanger } = useNotice();
  const { user } = useSession();
  const [mine, setMine] = useState<LocalProject[]>(() => getProjects());
  const [cloud, setCloud] = useState<CloudProject[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [folder, setFolder] = useState<LibraryKind>("leccion");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [query, setQuery] = useState("");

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
      title: "Borrar de Tu biblioteca",
      body: `Se borrará "${slug}"${enNube ? " de tu biblioteca en la nube" : " de este dispositivo"}. No se puede deshacer.`,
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
    notify("Archivo eliminado de Tu biblioteca", "exito");
  };

  const cambiarVisibilidad = async (slug: string, actual: Visibilidad) => {
    const next: Visibilidad = actual === "private" ? "unlisted" : "private";
    const ok = await updateProjectVisibility(slug, next);
    if (!ok) {
      notify("No se pudo cambiar la privacidad", "error");
      return;
    }
    await refresh();
    notify(
      next === "private"
        ? "Privado: solo tú puedes verlo"
        : "Con enlace: cualquiera con el link puede verlo",
      "exito",
    );
  };

  const loading = !!user && loadedFor !== user.id;

  const allItems = useMemo<LibraryItem[]>(() => {
    const visibleCloud = user ? cloud : [];
    const bySlug = new Map<string, LibraryItem>();
    for (const c of visibleCloud) {
      bySlug.set(c.slug, {
        slug: c.slug,
        nombre: c.nombre,
        html: c.html,
        visibilidad: c.visibilidad,
        creado: c.creado,
        enNube: true,
        kind: getLibraryKind(c.slug),
      });
    }
    for (const m of mine) {
      if (bySlug.has(m.slug)) {
        const cur = bySlug.get(m.slug)!;
        if (!cur.html && m.html) cur.html = m.html;
        continue;
      }
      bySlug.set(m.slug, {
        slug: m.slug,
        nombre: m.nombre,
        html: m.html,
        visibilidad: "unlisted",
        creado: m.fecha,
        enNube: false,
        kind: getLibraryKind(m.slug),
      });
    }
    return [...bySlug.values()].sort(
      (a, b) => new Date(b.creado).getTime() - new Date(a.creado).getTime(),
    );
  }, [user, cloud, mine]);

  const lessonItems = useMemo(
    () => allItems.filter((i) => i.kind === "leccion"),
    [allItems],
  );
  const projectItems = useMemo(
    () => allItems.filter((i) => i.kind === "proyecto"),
    [allItems],
  );

  const activeItems = folder === "leccion" ? lessonItems : projectItems;
  const activeLimit = folder === "leccion" ? MAX_LESSON_SAVES : MAX_PROJECT_SAVES;
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeItems;
    return activeItems.filter(
      (i) =>
        i.nombre.toLowerCase().includes(q) ||
        i.slug.toLowerCase().includes(q),
    );
  }, [activeItems, query]);

  return (
    <div className="flex flex-col gap-6">
      {/* Cabecera principal */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2.5 font-display text-3xl font-extrabold text-[#1a1523]">
          <Icon name="book" size={28} />
          Biblioteca
        </h1>
      </div>

      {/* SECCIÓN 1: EXPLORADOR DE ARCHIVOS — TU BIBLIOTECA */}
      <section className="overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-white font-display shadow-[6px_6px_0_#1a1523]">
        {/* Barra superior estilo Explorador de Archivos */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-[#1a1523] bg-[#fff8ec] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-[#FFC700] text-[#1a1523]">
              <Icon name="folderOpen" size={17} />
            </span>
            <div className="flex items-center gap-1.5 font-display text-xs font-black text-[#1a1523] sm:text-sm">
              <span>Tu biblioteca</span>
              <span className="opacity-40">/</span>
              <span className="rounded-lg bg-white px-2 py-0.5 border border-[#1a1523]/20">
                {folder === "leccion" ? "lecciones" : "proyectos"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-display">
            {loading && (
              <span className="flex items-center gap-1.5 rounded-full border-2 border-[#1a1523] bg-white px-3 py-1 text-xs font-extrabold text-[#1a1523]">
                <Icon name="hourglass" size={13} />
                Sincronizando...
              </span>
            )}
            {!user && (
              <Link
                href="/login?next=%2Fproyectos"
                className="rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-3 py-1 text-xs font-extrabold text-[#1a1523]"
              >
                Inicia sesión para nube
              </Link>
            )}
            <div className="flex items-center rounded-xl border-2 border-[#1a1523] bg-white p-0.5 font-display">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`rounded-lg px-2.5 py-1 text-xs font-black transition-colors ${
                  viewMode === "list"
                    ? "bg-[#1a1523] text-white"
                    : "text-[#1a1523]/70 hover:bg-black/5"
                }`}
              >
                Lista
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded-lg px-2.5 py-1 text-xs font-black transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1a1523] text-white"
                    : "text-[#1a1523]/70 hover:bg-black/5"
                }`}
              >
                Tarjetas
              </button>
            </div>
          </div>
        </div>

        {/* Carpetas + Buscador + Barra de espacio */}
        <div className="flex flex-col gap-3 border-b-2 border-[#1a1523]/10 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-2 font-display">
            <button
              type="button"
              onClick={() => setFolder("leccion")}
              className={`flex items-center gap-2 rounded-2xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all ${
                folder === "leccion"
                  ? "bg-[#FFC700] text-[#1a1523] shadow-[3px_3px_0_#1a1523]"
                  : "bg-[#fff8ec] text-[#3d354b] hover:bg-[#FFC700]/25"
              }`}
            >
              <Icon name="folder" size={15} />
              <span>Lecciones</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                  lessonItems.length >= MAX_LESSON_SAVES
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-[#1a1523]"
                }`}
              >
                {lessonItems.length}/{MAX_LESSON_SAVES}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setFolder("proyecto")}
              className={`flex items-center gap-2 rounded-2xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all ${
                folder === "proyecto"
                  ? "bg-[#2563EB] text-white shadow-[3px_3px_0_#1a1523]"
                  : "bg-[#fff8ec] text-[#3d354b] hover:bg-[#2563EB]/15"
              }`}
            >
              <Icon name="blocks" size={15} />
              <span>Proyectos</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                  projectItems.length >= MAX_PROJECT_SAVES
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-[#1a1523]"
                }`}
              >
                {projectItems.length}/{MAX_PROJECT_SAVES}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Buscar en ${folder === "leccion" ? "lecciones" : "proyectos"}...`}
              aria-label="Buscar archivos en Tu biblioteca"
              className="w-full rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] px-3 py-1.5 text-xs font-bold text-[#1a1523] placeholder:text-[#3d354b]/60 sm:w-56"
            />
          </div>
        </div>

        {/* Contenido de la carpeta activa */}
        <div className="p-4 sm:p-5">
          {loading && filteredItems.length === 0 ? (
            <ExplorerTableSkeleton />
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#1a1523]/25 bg-[#fff8ec] px-4 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1a1523] bg-white text-[#FF6B35]">
                <Icon name="folder" size={22} />
              </span>
              <p className="font-display text-base font-black text-[#1a1523]">
                {query.trim()
                  ? "Sin coincidencias"
                  : folder === "leccion"
                    ? "No hay resultados de lecciones guardados"
                    : "No hay proyectos guardados"}
              </p>
              <p className="max-w-md text-xs font-bold text-[#3d354b]">
                {folder === "leccion"
                  ? `Al terminar una lección puedes guardar hasta ${MAX_LESSON_SAVES} resultados en esta carpeta.`
                  : `En el Playground puedes guardar hasta ${MAX_PROJECT_SAVES} proyectos personales en esta carpeta.`}
              </p>
            </div>
          ) : viewMode === "list" ? (
            <div className="overflow-x-auto rounded-2xl border-2 border-[#1a1523]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-[#1a1523] bg-[#fff8ec] font-display text-[11px] font-black uppercase tracking-wide text-[#3d354b]">
                    <th className="px-3.5 py-2.5">Archivo</th>
                    <th className="hidden px-3 py-2.5 md:table-cell">Estado</th>
                    <th className="hidden px-3 py-2.5 sm:table-cell">Privacidad</th>
                    <th className="hidden px-3 py-2.5 lg:table-cell">Fecha</th>
                    <th className="px-3.5 py-2.5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1523]/10 bg-white">
                  {filteredItems.map((p) => (
                    <tr key={p.slug} className="hover:bg-[#fff8ec]/60">
                      <td className="px-3.5 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#1a1523] ${
                              p.kind === "leccion"
                                ? "bg-[#FFC700] text-[#1a1523]"
                                : "bg-[#2563EB] text-white"
                            }`}
                          >
                            <Icon name={p.kind === "leccion" ? "file" : "blocks"} size={15} />
                          </span>
                          <div className="min-w-0">
                            <div className="max-w-[200px] truncate font-display text-sm font-black text-[#1a1523] sm:max-w-[280px]">
                              {p.nombre}
                            </div>
                            <div className="truncate font-display text-[11px] font-bold text-[#3d354b]">
                              /p/{p.slug}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="hidden px-3 py-2.5 md:table-cell">
                        {p.enNube ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#1a1523] bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-950">
                            <Icon name="cloud" size={11} />
                            Nube
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full border border-[#1a1523] bg-[#fff8ec] px-2 py-0.5 text-[10px] font-black text-[#1a1523]">
                            Local
                          </span>
                        )}
                      </td>
                      <td className="hidden px-3 py-2.5 sm:table-cell">
                        {p.enNube ? (
                          <button
                            type="button"
                            onClick={() => cambiarVisibilidad(p.slug, p.visibilidad)}
                            className="rounded-lg border border-[#1a1523]/30 bg-[#fff8ec] px-2 py-1 text-[11px] font-extrabold text-[#1a1523] hover:bg-[#FFC700]/40"
                          >
                            {VIS_LABEL[p.visibilidad]}
                          </button>
                        ) : (
                          <span className="text-[11px] font-bold text-[#3d354b]">Solo dispositivo</span>
                        )}
                      </td>
                      <td className="hidden px-3 py-2.5 font-bold text-[#3d354b] lg:table-cell">
                        {formatDate(p.creado)}
                      </td>
                      <td className="px-3.5 py-2.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/p/${p.slug}`}
                            className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-2.5 py-1 text-xs font-extrabold text-[#1a1523] hover:bg-[#ffcf26]"
                          >
                            <Icon name="eye" size={13} />
                            Abrir
                          </Link>
                          <button
                            type="button"
                            onClick={() => borrar(p.slug, p.enNube)}
                            className="flex h-7 w-7 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-red-50 text-red-600 hover:bg-red-100"
                            aria-label={`Borrar ${p.nombre}`}
                          >
                            <Icon name="trash" size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((p) => (
                <div
                  key={p.slug}
                  className={`flex flex-col overflow-hidden rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] shadow-[4px_4px_0_#1a1523] ${
                    p.enNube ? "" : "border-dashed"
                  }`}
                >
                  {p.html ? (
                    <div className="h-[150px] overflow-hidden border-b-2 border-[#1a1523] bg-white">
                      <iframe
                        title={p.nombre}
                        sandbox=""
                        srcDoc={p.html}
                        className="h-full w-full pointer-events-none"
                      />
                    </div>
                  ) : (
                    <div className="flex h-[110px] items-center justify-center border-b-2 border-[#1a1523] bg-white text-[#1a1523]/40">
                      <Icon name="file" size={32} />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-display text-base font-black text-[#1a1523]">
                          {p.nombre}
                        </h3>
                        {p.enNube ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#1a1523] bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-950">
                            <Icon name="cloud" size={11} />
                            Nube
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-full border border-[#1a1523] bg-white px-2 py-0.5 text-[10px] font-black text-[#1a1523]">
                            Local
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px] font-bold text-[#3d354b]">
                        <span className="truncate font-display">/p/{p.slug}</span>
                        {p.enNube && (
                          <>
                            <span>·</span>
                            <span>{VIS_LABEL[p.visibilidad]}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <Link
                        href={`/p/${p.slug}`}
                        className="flex flex-1 items-center justify-center gap-1 rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-3 py-1.5 text-xs font-extrabold text-[#1a1523] hover:bg-[#ffcf26]"
                      >
                        <Icon name="eye" size={13} />
                        Abrir
                      </Link>
                      {p.enNube && (
                        <button
                          type="button"
                          onClick={() => cambiarVisibilidad(p.slug, p.visibilidad)}
                          className="rounded-xl border-2 border-[#1a1523] bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#1a1523] hover:bg-black/5"
                        >
                          {p.visibilidad === "private" ? "Hacer público" : "Hacer privado"}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => borrar(p.slug, p.enNube)}
                        className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1a1523] bg-red-50 text-red-600 hover:bg-red-100"
                        aria-label="Borrar trabajo"
                      >
                        <Icon name="trash" size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Barra inferior de capacidad de la carpeta */}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border-2 border-[#1a1523]/15 bg-[#fff8ec] px-3.5 py-2 text-xs font-bold text-[#3d354b]">
            <span>
              Capacidad de {folder === "leccion" ? "Lecciones" : "Proyectos"}:{" "}
              <strong className="text-[#1a1523]">
                {activeItems.length} / {activeLimit}
              </strong>
            </span>
            <div className="h-2.5 w-32 overflow-hidden rounded-full border border-[#1a1523] bg-white">
              <div
                style={{
                  width: `${Math.min(100, (activeItems.length / activeLimit) * 100)}%`,
                }}
                className={`h-full ${
                  activeItems.length >= activeLimit ? "bg-[#FF6B35]" : "bg-[#22C55E]"
                }`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
