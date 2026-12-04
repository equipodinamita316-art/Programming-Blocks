import { getScopedItem, SCOPE_EVENT, setScopedItem } from "./storage";
import { supabase } from "./supabase";

export type BloquiAvatarDef = {
  id: string;
  nombre: string;
  color: string;
};

export const BLOQUI_AVATARS: BloquiAvatarDef[] = [
  { id: "bloqui-oro", nombre: "Amarillo Bloqui", color: "#EAB816" },
  { id: "bloqui-naranja", nombre: "Naranja HTML", color: "#FF6B35" },
  { id: "bloqui-azul", nombre: "Azul CSS", color: "#2563EB" },
  { id: "bloqui-rojo", nombre: "Rojo Fuego", color: "#EF4444" },
  { id: "bloqui-verde", nombre: "Verde Esmeralda", color: "#22C55E" },
  { id: "bloqui-morado", nombre: "Morado Neón", color: "#A855F7" },
  { id: "bloqui-rosa", nombre: "Rosa Chicle", color: "#EC4899" },
  { id: "bloqui-cian", nombre: "Cian Eléctrico", color: "#06B6D4" },
  { id: "bloqui-lima", nombre: "Verde Lima", color: "#84CC16" },
  { id: "bloqui-turquesa", nombre: "Turquesa Menta", color: "#14B8A6" },
  { id: "bloqui-indigo", nombre: "Índigo Galaxia", color: "#6366F1" },
  { id: "bloqui-coral", nombre: "Coral Solar", color: "#FB7185" },
];

export const DEFAULT_AVATAR_ID = "bloqui-oro";

export function getAvatarById(id?: string | null): BloquiAvatarDef {
  return (
    BLOQUI_AVATARS.find((a) => a.id === id) ||
    BLOQUI_AVATARS[0]
  );
}

export function buildBloquiFaceSvgString(color: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="48" fill="#100D26"/>
    <circle cx="50" cy="50" r="36.5" fill="${color}"/>
    <circle cx="20.5" cy="50" r="14.5" fill="#100D26"/>
    <circle cx="79.5" cy="50" r="14.5" fill="#100D26"/>
    <path d="M 11.5 49.5 C 11.5 42.5 15.5 39.5 20.5 39.5 C 21.8 39.5 22.5 40.3 22.5 41.6 L 22.5 49.2 C 22.5 50.4 21.7 51.2 20.5 51.2 L 13.2 51.2 C 12.1 51.2 11.5 50.5 11.5 49.5 Z" fill="#EFEFEF"/>
    <path d="M 68.5 49.5 C 68.5 42.5 72.5 39.5 78.5 39.5 C 79.8 39.5 80.5 40.3 80.5 41.6 L 80.5 49.2 C 80.5 50.4 79.7 51.2 78.5 51.2 L 70.2 51.2 C 69.1 51.2 68.5 50.5 68.5 49.5 Z" fill="#EFEFEF"/>
    <path d="M 41 62.5 Q 50 71 59 62.5" fill="none" stroke="#100D26" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 92 58 A 42.5 42.5 0 0 1 66 89.5" fill="none" stroke="#3F3268" stroke-width="4.2" stroke-linecap="round"/>
  </svg>`;
}

export function getBloquiAvatarDataUri(color: string): string {
  const svg = buildBloquiFaceSvgString(color);
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function getSelectedAvatarId(fallbackMetaId?: string | null): string {
  if (typeof window === "undefined") {
    return fallbackMetaId && BLOQUI_AVATARS.some((a) => a.id === fallbackMetaId)
      ? fallbackMetaId
      : DEFAULT_AVATAR_ID;
  }
  const local = getScopedItem("avatar-id");
  if (local && BLOQUI_AVATARS.some((a) => a.id === local)) {
    return local;
  }
  if (fallbackMetaId && BLOQUI_AVATARS.some((a) => a.id === fallbackMetaId)) {
    return fallbackMetaId;
  }
  return DEFAULT_AVATAR_ID;
}

export async function saveSelectedAvatarId(id: string): Promise<void> {
  const valid = getAvatarById(id).id;
  setScopedItem("avatar-id", valid);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("bw-avatar"));
  }
  if (supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({
          data: { avatar_id: valid },
        });
        await supabase
          .from("profiles")
          .update({ avatar: valid })
          .eq("id", user.id);
      }
    } catch {}
  }
}

export function subscribeAvatar(callback: () => void): () => void {
  window.addEventListener("bw-avatar", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(SCOPE_EVENT, callback);
  return () => {
    window.removeEventListener("bw-avatar", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(SCOPE_EVENT, callback);
  };
}
