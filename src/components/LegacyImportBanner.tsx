"use client";

import { useState, useSyncExternalStore } from "react";
import { Icon } from "./Icon";
import { useNotice } from "@/lib/notice";
import { hasLegacyData, SCOPE_EVENT } from "@/lib/storage";
import { discardLegacyData, importLegacyData, mergeLocalToCloud } from "@/lib/store";
import { useSession } from "@/lib/supabase/session";

function subscribeLegacy(callback: () => void) {
  window.addEventListener("bw-legacy", callback);
  window.addEventListener(SCOPE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("bw-legacy", callback);
    window.removeEventListener(SCOPE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function LegacyImportBanner() {
  const { user } = useSession();
  const { notify, askDanger } = useNotice();
  const hasLegacy = useSyncExternalStore(subscribeLegacy, hasLegacyData, () => false);
  const [confirmEmail, setConfirmEmail] = useState("");
  const [busy, setBusy] = useState(false);

  if (!user || !hasLegacy) return null;

  const email = (user.email || "").trim().toLowerCase();
  const confirmed = !!email && confirmEmail.trim().toLowerCase() === email;

  const importar = async () => {
    if (!confirmed) return;
    setBusy(true);
    const result = importLegacyData();
    if (!result.ok) {
      setBusy(false);
      notify(result.error || "No se pudieron importar los datos.", "error");
      return;
    }
    const sync = await mergeLocalToCloud();
    setBusy(false);
    if (sync.error) {
      notify(
        `Datos importados en este dispositivo, pero no se sincronizaron: ${sync.error}`,
        "error",
      );
      return;
    }
    notify(
      result.imported > 0
        ? "Datos antiguos importados y sincronizados con la nube"
        : "No había datos antiguos para importar",
      "exito",
    );
  };

  const descartar = async () => {
    const ok = await askDanger({
      title: "Descartar datos antiguos",
      body: "Se borrarán de este navegador el progreso, proyectos y certificados de la versión anterior. Lo que ya está en la nube no se toca.",
      confirmLabel: "Descartar",
    });
    if (!ok) return;
    const result = discardLegacyData();
    notify(
      result.ok
        ? "Datos locales antiguos descartados"
        : "No se pudieron descartar los datos",
      result.ok ? "exito" : "error",
    );
  };

  return (
    <div className="mb-4 rounded-2xl border-4 border-[#FFC700] bg-[#fffbe8] p-4">
      <div className="flex items-start gap-2">
        <Icon name="warning" size={22} className="mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-extrabold">
            Datos de la versión anterior en este dispositivo
          </h2>
          <p className="mt-1 text-sm opacity-80">
            Hay progreso, proyectos o certificados locales que todavía no tienen
            dueño. Se importarán a <b>{user.email}</b>. Si esta no es la cuenta
            original, descártalos: no se mezclarán solos con otras cuentas.
          </p>

          <label htmlFor="legacy-email" className="mt-3 block text-xs font-extrabold">
            Escribe el email de esta cuenta para confirmar
          </label>
          <div className="mt-1 flex flex-col gap-2 sm:flex-row">
            <input
              id="legacy-email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              placeholder={user.email || "email de la cuenta"}
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-xl border-2 border-[#1a1523] bg-white px-3 py-2 text-sm font-bold"
            />
            <button
              onClick={importar}
              disabled={!confirmed || busy}
              className="rounded-xl bg-[#1a1523] px-4 py-2 text-sm font-extrabold text-white disabled:opacity-40"
            >
              {busy ? "Importando..." : "Importar a esta cuenta"}
            </button>
            <button
              onClick={descartar}
              disabled={busy}
              className="rounded-xl border-2 border-red-500 px-4 py-2 text-sm font-extrabold text-red-700 disabled:opacity-40"
            >
              Descartar
            </button>
          </div>
          <p className="mt-2 text-xs opacity-60">
            Después de importar o descartar, estas claves se eliminan del
            dispositivo para que otra cuenta no las herede.
          </p>
        </div>
      </div>
    </div>
  );
}
