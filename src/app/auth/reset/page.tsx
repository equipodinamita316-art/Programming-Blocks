"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useNotice } from "@/lib/notice";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { notify } = useNotice();
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const guardar = async () => {
    if (pass.length < 6) {
      setError("La contraseña necesita 6+ caracteres.");
      return;
    }
    if (pass !== pass2) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { error } = await createClient().auth.updateUser({ password: pass });
      if (error) throw error;
      notify("Contraseña actualizada", "exito");
      router.replace("/dashboard");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "No se pudo cambiar la contraseña.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-[440px] mx-auto rounded-3xl border-4 border-[#1a1523] bg-white p-6 block-shadow">
      <h1 className="flex items-center gap-2 font-display text-2xl font-extrabold">
        <Icon name="key" size={24} />
        Nueva contraseña
      </h1>
      <p className="mt-1 text-sm opacity-70">
        Elige una contraseña nueva para tu cuenta.
      </p>
      <input
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        placeholder="Contraseña nueva (6+ caracteres)"
        type="password"
        className="mt-4 w-full rounded-xl border-2 px-3 py-2 text-sm font-bold bg-transparent"
      />
      <input
        value={pass2}
        onChange={(e) => setPass2(e.target.value)}
        placeholder="Repite la contraseña"
        type="password"
        className="mt-2 w-full rounded-xl border-2 px-3 py-2 text-sm font-bold bg-transparent"
      />
      {error && (
        <p className="mt-2 flex items-start gap-1.5 text-sm font-bold text-red-700">
          <Icon name="warning" size={15} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
      <button
        onClick={guardar}
        disabled={busy}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B35] text-white font-extrabold py-3 disabled:opacity-50"
      >
        {busy ? <Icon name="hourglass" size={18} /> : <Icon name="save" size={18} />}
        Guardar contraseña
      </button>
      <p className="mt-3 text-xs opacity-70">
        Si el enlace ya expiró,{" "}
        <Link href="/login" className="underline font-bold">
          pide otro desde el login
        </Link>
        .
      </p>
    </div>
  );
}
