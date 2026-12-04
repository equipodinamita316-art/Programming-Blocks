"use client";

import { supabase } from "./supabase";
import { getAssetBlob } from "./assets";
import { deleteProjectLocal, getProjects, saveProject } from "./store";

export const MAX_LESSON_SAVES = 10;
export const MAX_PROJECT_SAVES = 5;
export type LibraryKind = "leccion" | "proyecto";

export type LibraryItem = {
  slug: string;
  nombre: string;
  html?: string;
  visibilidad: Visibilidad;
  creado: string;
  enNube: boolean;
  kind: LibraryKind;
};

export function getLibraryKind(slug: string): LibraryKind {
  return /^(?:html|css|js)-\d+(?:-|$)/i.test(slug) ? "leccion" : "proyecto";
}

export function getLibraryLimit(kind: LibraryKind): number {
  return kind === "leccion" ? MAX_LESSON_SAVES : MAX_PROJECT_SAVES;
}

export type Visibilidad = "public" | "unlisted" | "private";

export type CloudProject = {
  slug: string;
  nombre: string;
  html?: string;
  visibilidad: Visibilidad;
  creado: string;
};

// Guarda un proyecto en la biblioteca del usuario (nube Supabase + caché local).
// Si no hay sesión/nube disponible, guarda en este dispositivo como respaldo.
export async function publishProject(input: {
  slug: string;
  nombre: string;
  html: string;
  bloques?: string[];
  visibilidad?: Visibilidad;
}): Promise<{ slug: string; shared: boolean; cloud: boolean; message: string }> {
  let html = input.html;
  const assetIds = [...new Set([...html.matchAll(/data-asset="([^"]+)"/g)].map((m) => m[1]))];

  if (supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("sin-sesion");
      let missingAssets = 0;
      for (const id of assetIds) {
        const blob = await getAssetBlob(id);
        if (!blob) {
          missingAssets++;
          continue;
        }
        const ext = (blob.type.split("/")[1] || "bin").slice(0, 8);
        const path = `${user.id}/${input.slug}/${id}.${ext}`;
        const up = await supabase.storage.from("assets").upload(path, blob, { upsert: true, contentType: blob.type });
        if (up.error) throw up.error;
        const pub = supabase.storage.from("assets").getPublicUrl(path);
        const url = pub.data.publicUrl;
        html = html.split(`data-asset="${id}" src=""`).join(`data-asset="${id}" src="${url}"`);
        html = html.replace(new RegExp(`data-asset="${id}" src="blob:[^"]*"`, "g"), `data-asset="${id}" src="${url}"`);
      }
      const incomplete = html.includes('src="blob:') || missingAssets > 0;
      const { error } = await supabase.from("proyectos_bloques").insert({
        user_id: user.id,
        nombre: input.nombre,
        html_generado: html,
        bloques_json: input.bloques || [],
        publicado: true,
        visibilidad: input.visibilidad || "unlisted",
        slug_publico: input.slug,
      });
      if (error) throw error;
      // Caché local: permite ver el proyecto y contar los Boss sin volver a la nube.
      saveProject({ slug: input.slug, nombre: input.nombre, html, fecha: new Date().toISOString() });
      return {
        slug: input.slug,
        shared: !incomplete,
        cloud: true,
        message: incomplete
          ? "Guardado en Tu biblioteca (nube), pero falta alguna imagen que no está en este navegador."
          : "Guardado en Tu biblioteca y sincronizado en la nube.",
      };
    } catch (e) {
      console.warn("[BLOCKWEB] guardar en nube falló, fallback local:", e);
    }
  }

  saveProject({ slug: input.slug, nombre: input.nombre, html, fecha: new Date().toISOString() });
  return {
    slug: input.slug,
    shared: false,
    cloud: false,
    message: supabase
      ? "Guardado en Tu biblioteca en este dispositivo. No se pudo subir a la nube; revisa tu sesión."
      : "Guardado en Tu biblioteca en este dispositivo.",
  };
}

export async function fetchSharedProject(slug: string): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("proyectos_bloques")
      .select("html_generado")
      .eq("slug_publico", slug)
      .eq("publicado", true)
      .limit(1)
      .single();
    if (error) return null;
    return (data as { html_generado: string } | null)?.html_generado || null;
  } catch {
    return null;
  }
}

export async function fetchMyProjects(): Promise<CloudProject[]> {
  if (!supabase) return [];
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase
      .from("proyectos_bloques")
      .select("slug_publico, nombre, html_generado, visibilidad, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) return [];
    return ((data as { slug_publico: string; nombre: string; html_generado?: string; visibilidad: Visibilidad; created_at: string }[] | null) || []).map((r) => ({
      slug: r.slug_publico,
      nombre: r.nombre,
      html: r.html_generado,
      visibilidad: r.visibilidad,
      creado: r.created_at,
    }));
  } catch {
    return [];
  }
}

export async function fetchMyProjectSlugs(): Promise<string[]> {
  return (await fetchMyProjects()).map((p) => p.slug);
}

export async function deleteProjectCloud(slug: string): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const prefix = `${user.id}/${slug}`;
    // Borra también las imágenes del proyecto (best effort).
    try {
      const { data: files } = await supabase.storage.from("assets").list(prefix);
      if (files?.length) {
        await supabase.storage.from("assets").remove(files.map((f) => `${prefix}/${f.name}`));
      }
    } catch {}
    const { error } = await supabase
      .from("proyectos_bloques")
      .delete()
      .eq("slug_publico", slug)
      .eq("user_id", user.id);
    return !error;
  } catch {
    return false;
  }
}

export async function updateProjectVisibility(slug: string, visibilidad: Visibilidad): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { error } = await supabase
      .from("proyectos_bloques")
      .update({ visibilidad, updated_at: new Date().toISOString() })
      .eq("slug_publico", slug)
      .eq("user_id", user.id);
    return !error;
  } catch {
    return false;
  }
}

export async function reportProject(slug: string, motivo: string, detalle = ""): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data: row, error: findError } = await supabase
      .from("proyectos_bloques")
      .select("id")
      .eq("slug_publico", slug)
      .limit(1)
      .single();
    if (findError || !row) return false;
    const { error } = await supabase.from("reportes_proyectos").insert({
      proyecto_id: (row as { id: string }).id,
      user_id: user.id,
      motivo,
      detalle: detalle.slice(0, 500),
    });
    return !error;
  } catch {
    return false;
  }
}

export async function verifyCertRemote(codigo: string): Promise<{ nombre: string; nota: number; fecha: string; codigo: string } | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.rpc("verify_cert", { p_codigo: codigo });
    if (error) return null;
    const row = (data as unknown[])?.[0] as { nombre: string; nota: number; fecha: string; codigo: string } | undefined;
    return row || null;
  } catch {
    return null;
  }
}

export async function listLibraryByKind(kind: LibraryKind): Promise<LibraryItem[]> {
  const cloud = await fetchMyProjects();
  const local = getProjects();
  const bySlug = new Map<string, LibraryItem>();
  for (const c of cloud) {
    if (getLibraryKind(c.slug) !== kind) continue;
    bySlug.set(c.slug, {
      slug: c.slug,
      nombre: c.nombre,
      html: c.html,
      visibilidad: c.visibilidad,
      creado: c.creado,
      enNube: true,
      kind,
    });
  }
  for (const l of local) {
    if (getLibraryKind(l.slug) !== kind) continue;
    if (bySlug.has(l.slug)) {
      const existing = bySlug.get(l.slug)!;
      if (!existing.html && l.html) existing.html = l.html;
      continue;
    }
    bySlug.set(l.slug, {
      slug: l.slug,
      nombre: l.nombre,
      html: l.html,
      visibilidad: "unlisted",
      creado: l.fecha,
      enNube: false,
      kind,
    });
  }
  return [...bySlug.values()].sort(
    (a, b) => new Date(b.creado).getTime() - new Date(a.creado).getTime(),
  );
}

export async function saveToLibraryWithLimit(input: {
  slug: string;
  nombre: string;
  html: string;
  bloques?: string[];
  visibilidad?: Visibilidad;
  replaceSlug?: string;
}): Promise<{
  ok: boolean;
  limitReached?: boolean;
  existing?: LibraryItem[];
  limit: number;
  count: number;
  kind: LibraryKind;
  slug: string;
  shared?: boolean;
  cloud?: boolean;
  message: string;
}> {
  const kind = getLibraryKind(input.slug);
  const limit = getLibraryLimit(kind);
  const existing = await listLibraryByKind(kind);

  if (input.replaceSlug) {
    const target = existing.find((x) => x.slug === input.replaceSlug);
    if (target?.enNube) {
      const deleted = await deleteProjectCloud(input.replaceSlug);
      if (!deleted) {
        return {
          ok: false,
          limit,
          count: existing.length,
          kind,
          slug: input.slug,
          message: "No se pudo reemplazar el archivo en la nube. Intenta de nuevo.",
        };
      }
    }
    deleteProjectLocal(input.replaceSlug);
  } else if (existing.length >= limit) {
    return {
      ok: false,
      limitReached: true,
      existing,
      limit,
      count: existing.length,
      kind,
      slug: input.slug,
      message:
        kind === "leccion"
          ? `Has alcanzado el límite de ${limit} resultados de lección guardados.`
          : `Has alcanzado el límite de ${limit} proyectos guardados.`,
    };
  }

  const res = await publishProject({
    slug: input.slug,
    nombre: input.nombre,
    html: input.html,
    bloques: input.bloques,
    visibilidad: input.visibilidad,
  });
  const newCount = input.replaceSlug ? existing.length : Math.min(limit, existing.length + 1);
  return {
    ok: true,
    limit,
    count: newCount,
    kind,
    slug: res.slug,
    shared: res.shared,
    cloud: res.cloud,
    message: res.message,
  };
}
