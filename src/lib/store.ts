"use client";

import { LECCIONES } from "@/data/cursos";
import { verifyProof } from "./verification";
import { createClient } from "./supabase/client";
import {
  getScopedItem,
  setScopedItem,
  getScopedJSON,
  setScopedJSON,
  removeScopedItem,
  legacyKeys,
  markLegacyStatus,
  removeLegacyData,
  userIdFromScope,
} from "./storage";

export type CursoSlug = "html" | "css" | "js";

const XP_KEY = "xp";
const DONE_KEY = "done";
const PROJECTS_KEY = "projects";
const CERTS_KEY = "certs";
const EXAM_XP_KEY = "exam-xp";

export function getXP(): number {
  if (typeof window === "undefined") return 0;
  return Number(getScopedItem(XP_KEY) || 0);
}

// XP que corresponden a un conjunto de lecciones (la fuente de verdad).
export function xpForDone(done: string[], examDone = getScopedItem(EXAM_XP_KEY) === "1"): number {
  const set = new Set(done);
  const base = LECCIONES.filter((l) => set.has(l.id)).reduce((s, l) => s + l.xp, 0);
  return base + (examDone ? 500 : 0);
}

async function userId(): Promise<string | null> {
  try {
    const { data } = await createClient().auth.getUser();
    return data.user?.id || null;
  } catch {
    return null;
  }
}

// Sube un avance verificado a la nube (no bloquea la UI si falla la red).
async function syncDoneToCloud(uid: string, leccionId: string, xp: number): Promise<boolean> {
  try {
    const sb = createClient();
    const { error } = await sb.from("progreso_lecciones").upsert(
      { user_id: uid, leccion_id: leccionId, completada: true, xp_ganada: xp },
      { onConflict: "user_id,leccion_id" },
    );
    if (error) {
      console.warn("[BLOCKWEB] no se pudo guardar el progreso en la nube:", error.message);
      return false;
    }
    const { error: profileError } = await sb
      .from("profiles")
      .update({ xp: getXP(), nivel: getLevel(getXP()) })
      .eq("id", uid);
    if (profileError) console.warn("[BLOCKWEB] no se pudo actualizar el XP:", profileError.message);
    return true;
  } catch (e) {
    console.warn("[BLOCKWEB] sync de progreso falló:", e);
    return false;
  }
}

function addXPInternal(n: number) {
  if (typeof window === "undefined") return 0;
  const v = getXP() + n;
  setScopedItem(XP_KEY, String(v));
  window.dispatchEvent(new Event("bw-xp"));
  return v;
}

export function getDone(): string[] {
  if (typeof window === "undefined") return [];
  const value = getScopedJSON<unknown>(DONE_KEY, []);
  return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
}

export function getProof(id: string): string | null {
  if (typeof window === "undefined") return null;
  return getScopedItem(`proof-${id}`);
}

// Llamada directa bloqueada: completar exige pasar por el verificador.
export function markDone(id: string) {
  if (typeof window === "undefined") return;
  console.warn(`[BLOCKWEB] markDone directo bloqueado para ${id}. Completa la lección con bloques + quiz.`);
}

export function markDoneVerified(id: string, input: { blockTypes: string[]; quizSeed: number; proof: string }): boolean {
  if (typeof window === "undefined") return false;
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) return false;
  if (!verifyProof(leccion, input.blockTypes, input.quizSeed, input.proof)) {
    console.warn(`[BLOCKWEB] proof inválido para ${id}. Sin XP.`);
    return false;
  }
  const done = new Set(getDone());
  if (!done.has(id)) {
    done.add(id);
    setScopedJSON(DONE_KEY, [...done]);
    setScopedItem(`proof-${id}`, input.proof);
    setScopedJSON(`blocks-${id}`, [...input.blockTypes].sort());
    addXPInternal(leccion.xp);
    window.dispatchEvent(new Event("bw-xp"));
    void userId().then((uid) => {
      if (uid) void syncDoneToCloud(uid, id, leccion.xp);
    });
  }
  return true;
}

// Fusiona el avance local a la cuenta una sola vez por usuario.
export async function mergeLocalToCloud(): Promise<{ merged: number; already: boolean; error?: string }> {
  const uid = await userId();
  if (!uid) return { merged: 0, already: false, error: "Inicia sesión para sincronizar tu avance." };
  // Nunca fusiones si la sesión cambió mientras se resolvía el usuario.
  if (userIdFromScope() !== uid) {
    return { merged: 0, already: false, error: "La sesión cambió. Vuelve a intentarlo." };
  }
  if (typeof window !== "undefined" && getScopedItem("merged-v3") === "1") {
    return { merged: 0, already: true };
  }
  try {
    const sb = createClient();
    // 1. Baja lo de la nube y une con lo local (por si entras en otro dispositivo)
    const { data: cloud, error: readError } = await sb
      .from("progreso_lecciones")
      .select("leccion_id")
      .eq("user_id", uid);
    if (readError) throw readError;
    const cloudIds = ((cloud as { leccion_id: string }[] | null) || [])
      .map((r) => r.leccion_id)
      .filter((id) => LECCIONES.some((l) => l.id === id));
    const localDone = getDone().filter((id) => LECCIONES.some((l) => l.id === id));
    const union = new Set([...localDone, ...cloudIds]);

    // 2. Sube lo que falte. Si algo falla NO marcamos la fusión como completa.
    let failed = 0;
    for (const id of union) {
      const leccion = LECCIONES.find((l) => l.id === id);
      if (!leccion) continue;
      const { error } = await sb.from("progreso_lecciones").upsert(
        { user_id: uid, leccion_id: id, completada: true, xp_ganada: leccion.xp },
        { onConflict: "user_id,leccion_id" },
      );
      if (error) failed++;
    }

    // 3. XP = máximo entre local, nube y lo que realmente hay completado.
    const { data: profile, error: profileError } = await sb
      .from("profiles")
      .select("xp")
      .eq("id", uid)
      .maybeSingle();
    if (profileError) throw profileError;
    const cloudXp = (profile as { xp: number } | null)?.xp || 0;
    const xp = Math.max(getXP(), xpForDone([...union]), cloudXp);

    setScopedJSON(DONE_KEY, [...union]);
    setScopedItem(XP_KEY, String(xp));
    const { error: updateError } = await sb
      .from("profiles")
      .update({ xp, nivel: getLevel(xp) })
      .eq("id", uid);
    if (updateError) throw updateError;

    if (failed === 0) setScopedItem("merged-v3", "1");
    window.dispatchEvent(new Event("bw-xp"));
    return {
      merged: union.size,
      already: false,
      error:
        failed > 0
          ? `No se sincronizaron ${failed} lecciones. Revisa la migración de Supabase.`
          : undefined,
    };
  } catch (e) {
    return {
      merged: 0,
      already: false,
      error: e instanceof Error ? e.message : "No se pudo sincronizar tu avance.",
    };
  }
}

// Elegibilidad examen final: 100% lecciones + los 3 Boss publicados (uno por curso).
export function getEligibility(): { done: number; total: number; pct: number; bossProjects: number; eligible: boolean } {
  const done = getDone();
  const total = LECCIONES.length;
  const pct = total === 0 ? 0 : Math.round((done.length / total) * 100);
  const slugs = getProjects().map((p) => p.slug);
  const bossProjects = [
    ["html-20", "html-10"],
    ["css-25", "css-10"],
    ["js-30", "js-10"],
  ].filter((keys) => keys.some((b) => slugs.some((s) => s.includes(b)))).length;
  return { done: done.length, total, pct, bossProjects, eligible: done.length === total && bossProjects >= 3 };
}

// Orden del camino: cada curso exige el anterior al 100%.
const COURSE_ORDER = ["html", "css", "js"] as const;

// Progreso por curso para el candado del dashboard.
export function getCourseProgress(): { slug: string; done: number; total: number; complete: boolean }[] {
  const done = new Set(getDone());
  return ["html", "css", "js"].map((slug) => {
    const ls = LECCIONES.filter((l) => l.curso === slug);
    const n = ls.filter((l) => done.has(l.id)).length;
    return { slug, done: n, total: ls.length, complete: n === ls.length };
  });
}

// ¿Curso desbloqueado? El primero siempre; los demás exigen el anterior completo.
export function isCourseUnlocked(slug: string): boolean {
  const i = COURSE_ORDER.indexOf(slug as (typeof COURSE_ORDER)[number]);
  if (i <= 0) return true;
  const done = new Set(getDone());
  const prev = LECCIONES.filter((l) => l.curso === COURSE_ORDER[i - 1]);
  return prev.every((l) => done.has(l.id));
}

// Primera lección pendiente del curso (o la primera si está completo, para repasar).
export function nextPendingLesson(slug: string): string | null {
  const ls = LECCIONES.filter((l) => l.curso === slug).sort((a, b) => a.orden - b.orden);
  if (ls.length === 0) return null;
  const done = new Set(getDone());
  return (ls.find((l) => !done.has(l.id)) || ls[0]).id;
}

// ¿Lección desbloqueada? Curso abierto + todas las anteriores del curso hechas.
export function isLessonUnlocked(id: string): boolean {
  const l = LECCIONES.find((x) => x.id === id);
  if (!l) return false;
  if (!isCourseUnlocked(l.curso)) return false;
  const done = new Set(getDone());
  return LECCIONES.filter((x) => x.curso === l.curso && x.orden < l.orden).every((x) => done.has(x.id));
}

// Lección anterior pendiente (para la pantalla de candado).
export function prevPendingLesson(id: string): string | null {
  const l = LECCIONES.find((x) => x.id === id);
  if (!l) return null;
  const done = new Set(getDone());
  const prev = LECCIONES.filter((x) => x.curso === l.curso && x.orden < l.orden && !done.has(x.id)).sort((a, b) => a.orden - b.orden);
  return prev.length > 0 ? prev[0].id : null;
}

// Examen solo otorga certificado si hay elegibilidad (se verifica al corregir).
export function awardExam(_nombre: string, force = false): boolean {
  if (typeof window === "undefined") return false;
  if (!force) {
    const { eligible } = getEligibility();
    if (!eligible) return false;
  }
  if (getScopedItem(EXAM_XP_KEY) === "1") return true;
  setScopedItem(EXAM_XP_KEY, "1");
  addXPInternal(500);
  window.dispatchEvent(new Event("bw-xp"));
  return true;
}

export function isDone(id: string) {
  return getDone().includes(id);
}

export function getLevel(xp: number) {
  if (xp >= 1200) return "Maestro Blockweb";
  if (xp >= 700) return "Hacker Web";
  if (xp >= 300) return "Constructor";
  return "Novato Bloque";
}

export type LocalProject = {
  slug: string;
  nombre: string;
  html: string;
  fecha: string;
};

export function getProjects(): LocalProject[] {
  if (typeof window === "undefined") return [];
  const value = getScopedJSON<unknown>(PROJECTS_KEY, []);
  return Array.isArray(value) ? (value as LocalProject[]) : [];
}

export function saveProject(p: LocalProject) {
  if (typeof window === "undefined") return;
  const all = [p, ...getProjects().filter((x) => x.slug !== p.slug)].slice(0, 30);
  setScopedJSON(PROJECTS_KEY, all);
  window.dispatchEvent(new Event("bw-projects"));
}

export function deleteProjectLocal(slug: string) {
  if (typeof window === "undefined") return;
  const all = getProjects().filter((p) => p.slug !== slug);
  setScopedJSON(PROJECTS_KEY, all);
  window.dispatchEvent(new Event("bw-projects"));
}

export type LocalCert = { codigo: string; nombre: string; nota: number; fecha: string };

export function getCerts(): LocalCert[] {
  if (typeof window === "undefined") return [];
  const value = getScopedJSON<unknown>(CERTS_KEY, []);
  return Array.isArray(value) ? (value as LocalCert[]) : [];
}

export function saveCert(c: LocalCert) {
  if (typeof window === "undefined") return;
  setScopedJSON(CERTS_KEY, [c, ...getCerts()]);
}

export function findCert(codigo: string): LocalCert | null {
  return getCerts().find((c) => c.codigo.toLowerCase() === codigo.toLowerCase()) || null;
}

// Certificados de la cuenta (multidispositivo).
export async function getCloudCerts(): Promise<LocalCert[]> {
  try {
    const sb = createClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return [];
    const { data: profile } = await sb
      .from("profiles")
      .select("nombre")
      .eq("id", user.id)
      .maybeSingle();
    const nombre = (profile as { nombre: string | null } | null)?.nombre
      || user.user_metadata?.nombre
      || user.email
      || "Graduado Blockweb";
    const { data, error } = await sb
      .from("certificados")
      .select("codigo_unico, nota, created_at")
      .order("created_at", { ascending: false });
    if (error) return [];
    return ((data as { codigo_unico: string; nota: number; created_at: string }[] | null) || []).map((r) => ({
      codigo: r.codigo_unico,
      nombre,
      nota: r.nota,
      fecha: r.created_at,
    }));
  } catch {
    return [];
  }
}

export type ExamCloud = { f1: number | null; f2: number | null; f3: number | null; nota: number | null };

export async function getExamCloud(): Promise<ExamCloud | null> {
  try {
    const sb = createClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return null;
    const { data, error } = await sb
      .from("examen_resultados")
      .select("f1, f2, f3, nota")
      .eq("user_id", user.id)
      .maybeSingle();
    if (error) return null;
    return (data as ExamCloud | null) || null;
  } catch {
    return null;
  }
}

// Guarda los resultados del examen en la nube (la RPC issue_cert los exige).
export async function saveExamCloud(f1: number | null, f2: number | null, f3: number | null): Promise<boolean> {
  try {
    const sb = createClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return false;
    // No borres una fase ya aprobada en otro dispositivo al guardar una parcial.
    const { data: prev } = await sb
      .from("examen_resultados")
      .select("f1, f2, f3")
      .eq("user_id", user.id)
      .maybeSingle();
    const row = (prev as { f1: number | null; f2: number | null; f3: number | null } | null);
    const nf1 = f1 ?? row?.f1 ?? null;
    const nf2 = f2 ?? row?.f2 ?? null;
    const nf3 = f3 ?? row?.f3 ?? null;
    const nota = nf1 != null && nf2 != null && nf3 != null
      ? Math.round(nf1 * 0.4 + nf2 * 0.3 + nf3 * 0.3)
      : null;
    const { error } = await sb.from("examen_resultados").upsert(
      { user_id: user.id, f1: nf1, f2: nf2, f3: nf3, nota, updated_at: new Date().toISOString() },
      { onConflict: "user_id" },
    );
    if (error) console.warn("[BLOCKWEB] no se guardó el examen:", error.message);
    return !error;
  } catch {
    return false;
  }
}

// Emite el certificado desde el servidor (valida progreso, bosses y examen).
export async function issueCertCloud(): Promise<{ codigo: string; nota: number; nombre: string } | null> {
  try {
    const { data, error } = await createClient().rpc("issue_cert");
    if (error) {
      console.warn("[BLOCKWEB] issue_cert falló:", error.message);
      return null;
    }
    const row = (Array.isArray(data) ? data[0] : data) as
      | { codigo: string; nota: number; nombre: string }
      | undefined;
    return row || null;
  } catch {
    return null;
  }
}

export function appUrl() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

// ---------------------------------------------------------------------------
// Importación única de datos de la versión anterior. Nunca es automática:
// el usuario debe confirmar que está en la cuenta correcta.
// ---------------------------------------------------------------------------

type LegacyFase = { score?: number } | null;

function legacyRaw(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function legacyJSON<T>(key: string, fallback: T): T {
  const raw = legacyRaw(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function legacyArray<T>(key: string): T[] {
  const value = legacyJSON<unknown>(key, []);
  return Array.isArray(value) ? (value as T[]) : [];
}

export function importLegacyData(): { ok: boolean; imported: number; error?: string } {
  if (typeof window === "undefined") {
    return { ok: false, imported: 0, error: "Solo disponible en el navegador." };
  }
  const uid = userIdFromScope();
  if (!uid) return { ok: false, imported: 0, error: "Inicia sesión para importar los datos." };

  const keys = legacyKeys();
  if (keys.length === 0) return { ok: true, imported: 0 };

  try {
    const done = new Set(getDone());
    for (const id of legacyArray<string>("bw-done")) {
      if (LECCIONES.some((l) => l.id === id)) done.add(id);
    }
    setScopedJSON(DONE_KEY, [...done]);

    const projects = getProjects();
    const projectSlugs = new Set(projects.map((p) => p.slug));
    for (const project of legacyArray<LocalProject>("bw-projects")) {
      if (project?.slug && !projectSlugs.has(project.slug)) {
        projects.push(project);
        projectSlugs.add(project.slug);
      }
    }
    setScopedJSON(PROJECTS_KEY, projects.slice(0, 30));

    const certs = getCerts();
    const certCodes = new Set(certs.map((c) => c.codigo));
    for (const cert of legacyArray<LocalCert>("bw-certs")) {
      if (cert?.codigo && !certCodes.has(cert.codigo)) {
        certs.push(cert);
        certCodes.add(cert.codigo);
      }
    }
    setScopedJSON(CERTS_KEY, certs);

    if (legacyRaw("bw-exam-xp") === "1") setScopedItem(EXAM_XP_KEY, "1");

    const nombre = legacyRaw("bw-exam-nombre");
    if (nombre && !getScopedItem("exam-nombre")) setScopedItem("exam-nombre", nombre);

    const attempts = Math.max(
      Number(getScopedItem("exam-attempts") || 0),
      Number(legacyRaw("bw-exam-attempts") || 0),
    );
    if (Number.isFinite(attempts) && attempts > 0) {
      setScopedItem("exam-attempts", String(attempts));
    }

    for (const n of [1, 2, 3] as const) {
      const key = `exam-f${n}`;
      const current = getScopedJSON<LegacyFase>(key, null);
      const legacy = legacyJSON<LegacyFase>(`bw-exam-f${n}`, null);
      if (legacy && (legacy.score ?? -1) > (current?.score ?? -1)) {
        setScopedJSON(key, legacy);
      }
    }

    const assets = getScopedJSON<{ id: string }[]>("assets-meta", []);
    const assetIds = new Set(assets.map((a) => a.id));
    for (const asset of legacyArray<{ id: string }>("bw-assets-meta")) {
      if (asset?.id && !assetIds.has(asset.id)) {
        assets.push(asset);
        assetIds.add(asset.id);
      }
    }
    setScopedJSON("assets-meta", assets.slice(-60));

    for (const key of keys) {
      if (!/^bw-(proof-|blocks-|blockly|step-)/.test(key)) continue;
      const name = key.slice(3);
      const value = legacyRaw(key);
      if (!value) continue;
      if (name.startsWith("step-")) {
        const current = Number(getScopedItem(name) || 0);
        const legacy = Number(value);
        if (Number.isFinite(legacy)) {
          setScopedItem(name, String(Math.max(current, legacy)));
        }
      } else if (!getScopedItem(name)) {
        setScopedItem(name, value);
      }
    }

    const legacyXp = Number(legacyRaw("bw-xp") || 0);
    const xp = Math.max(
      Number(getScopedItem(XP_KEY) || 0),
      Number.isFinite(legacyXp) ? legacyXp : 0,
      xpForDone([...done], getScopedItem(EXAM_XP_KEY) === "1"),
    );
    setScopedItem(XP_KEY, String(xp));

    // Fuerza un nuevo merge: si la cuenta ya había sincronizado antes de
    // importar, el flag impediría subir este progreso recién adoptado.
    removeScopedItem("merged-v3");
    removeLegacyData();
    markLegacyStatus(`imported:${uid}:${Date.now()}`);

    window.dispatchEvent(new Event("bw-xp"));
    window.dispatchEvent(new Event("bw-projects"));
    window.dispatchEvent(new Event("bw-certs"));
    window.dispatchEvent(new Event("bw-assets"));
    window.dispatchEvent(new Event("bw-step-change"));
    window.dispatchEvent(new Event("bw-legacy"));

    return { ok: true, imported: keys.length };
  } catch (e) {
    return {
      ok: false,
      imported: 0,
      error: e instanceof Error ? e.message : "No se pudieron importar los datos.",
    };
  }
}

export function discardLegacyData(): { ok: boolean; removed: number } {
  const uid = userIdFromScope();
  if (!uid) return { ok: false, removed: 0 };
  const removed = removeLegacyData();
  markLegacyStatus(`discarded:${uid}:${Date.now()}`);
  window.dispatchEvent(new Event("bw-legacy"));
  return { ok: true, removed };
}
