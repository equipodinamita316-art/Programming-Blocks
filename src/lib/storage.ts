"use client";

// Datos locales separados por cuenta. La nube sigue siendo la fuente de verdad;
// esto solo evita que la caché de un dispositivo se mezcle entre usuarios.

export const SCOPE_STORAGE_KEY = "bw-active-scope";
const GUEST_SCOPE = "guest";
const USER_PREFIX = "u:";
const LEGACY_STATUS_KEY = "bw-legacy-status";

export const SCOPE_EVENT = "bw-scope";

let activeScope: string | null = null;

export function scopeForUser(uid: string | null | undefined): string {
  return uid ? `${USER_PREFIX}${uid}` : GUEST_SCOPE;
}

function validScope(value: string | null | undefined): value is string {
  return value === GUEST_SCOPE || !!value?.startsWith(USER_PREFIX);
}

export function getActiveScope(): string {
  if (activeScope) return activeScope;
  if (typeof window === "undefined") return GUEST_SCOPE;
  try {
    const saved = window.localStorage.getItem(SCOPE_STORAGE_KEY);
    if (validScope(saved)) {
      activeScope = saved;
      return saved;
    }
  } catch {}
  return GUEST_SCOPE;
}

export function setActiveScope(uid: string | null): string {
  const scope = scopeForUser(uid);
  activeScope = scope;
  if (typeof window === "undefined") return scope;
  try {
    window.localStorage.setItem(SCOPE_STORAGE_KEY, scope);
  } catch {}
  window.dispatchEvent(new Event(SCOPE_EVENT));
  return scope;
}

export function userIdFromScope(scope = getActiveScope()): string | null {
  return scope.startsWith(USER_PREFIX) ? scope.slice(USER_PREFIX.length) : null;
}

export function scopedKey(name: string, scope = getActiveScope()): string {
  return `bw:${scope}:${name}`;
}

export function getScopedItem(name: string, scope = getActiveScope()): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(scopedKey(name, scope));
  } catch {
    return null;
  }
}

export function setScopedItem(name: string, value: string, scope = getActiveScope()): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(scopedKey(name, scope), value);
  } catch {}
}

export function removeScopedItem(name: string, scope = getActiveScope()): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(scopedKey(name, scope));
  } catch {}
}

export function getScopedJSON<T>(name: string, fallback: T, scope = getActiveScope()): T {
  const raw = getScopedItem(name, scope);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setScopedJSON(name: string, value: unknown, scope = getActiveScope()): void {
  setScopedItem(name, JSON.stringify(value), scope);
}

export function scopedKeys(scope = getActiveScope()): string[] {
  if (typeof window === "undefined") return [];
  const prefix = `bw:${scope}:`;
  const keys: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(prefix)) keys.push(key);
    }
  } catch {}
  return keys;
}

export function clearScoped(scope = getActiveScope()): number {
  const keys = scopedKeys(scope);
  if (typeof window === "undefined") return 0;
  try {
    for (const key of keys) window.localStorage.removeItem(key);
  } catch {}
  return keys.length;
}

// Claves de la versión anterior, sin dueño. No se leen ni se fusionan solas.
const LEGACY_EXACT = new Set([
  "bw-xp",
  "bw-done",
  "bw-projects",
  "bw-certs",
  "bw-exam-xp",
  "bw-exam-nombre",
  "bw-exam-attempts",
  "bw-assets-meta",
  "bw-blockly",
]);

const LEGACY_PREFIXES = [
  "bw-exam-f",
  "bw-proof-",
  "bw-blocks-",
  "bw-blockly-",
  "bw-step-",
];

function isLegacyKey(key: string): boolean {
  return LEGACY_EXACT.has(key) || LEGACY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function legacyKeys(): string[] {
  if (typeof window === "undefined") return [];
  const keys: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && isLegacyKey(key)) keys.push(key);
    }
  } catch {}
  return keys;
}

export function hasLegacyData(): boolean {
  return legacyKeys().length > 0;
}

export function removeLegacyData(): number {
  if (typeof window === "undefined") return 0;
  const keys = legacyKeys();
  try {
    for (const key of keys) window.localStorage.removeItem(key);
    // Flags internos de la versión anterior; ya no se usan.
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const key = window.localStorage.key(i);
      if (key?.startsWith("bw-merged-v2-")) window.localStorage.removeItem(key);
    }
  } catch {}
  return keys.length;
}

export function markLegacyStatus(status: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LEGACY_STATUS_KEY, status);
  } catch {}
}

export function legacyStatus(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LEGACY_STATUS_KEY);
  } catch {
    return null;
  }
}

// Mantén sincronizado el scope si otra pestaña inicia o cierra sesión.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== SCOPE_STORAGE_KEY) return;
    activeScope = validScope(event.newValue) ? event.newValue : GUEST_SCOPE;
    window.dispatchEvent(new Event(SCOPE_EVENT));
  });
}
