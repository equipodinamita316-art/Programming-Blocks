"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { Bloqui } from "@/components/Bloqui";
import { Icon } from "@/components/Icon";
import { createClient } from "@/lib/supabase/client";
import { appUrl } from "@/lib/supabase/session";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const rawNext = params.get("next") || "/dashboard";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard";
  const [mode, setMode] = useState<"login" | "registro" | "reset">("login");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [acepto, setAcepto] = useState(false);
  const paramError = params.get("error");
  const [msg, setMsg] = useState(
    paramError
      ? paramError === "auth"
        ? "No pudimos completar el inicio de sesión. Intenta de nuevo."
        : paramError
      : "",
  );
  const [msgKind, setMsgKind] = useState<"error" | "ok">("error");
  const [busy, setBusy] = useState(false);

  const go = () => {
    if (typeof window !== "undefined") {
      window.location.assign(next);
    } else {
      router.replace(next);
    }
  };

  const submitEmail = async () => {
    if (!email.includes("@")) {
      setMsgKind("error");
      setMsg("Escribe un email válido.");
      return;
    }
    if (mode !== "reset" && pass.length < 6) {
      setMsgKind("error");
      setMsg("La contraseña necesita 6+ caracteres.");
      return;
    }
    if (mode === "registro" && !acepto) {
      setMsgKind("error");
      setMsg("Acepta los términos y la privacidad para crear tu cuenta.");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const supabase = createClient();
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${appUrl()}/auth/callback?next=${encodeURIComponent("/auth/reset")}`,
        });
        if (error) throw error;
        setMsgKind("ok");
        setMsg("Te enviamos un enlace para cambiar la contraseña. Revisa tu correo.");
        return;
      }
      if (mode === "registro") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: pass,
          options: {
            data: { nombre: nombre.trim() || email.split("@")[0], terminos: true },
            emailRedirectTo: `${appUrl()}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setMsgKind("ok");
          setMsg("Cuenta creada. Revisa tu correo para confirmarla y luego entra.");
          setMode("login");
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password: pass,
        });
        if (error) throw error;
      }
      go();
    } catch (e: unknown) {
      setMsgKind("error");
      setMsg(e instanceof Error ? e.message : "No se pudo entrar");
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setBusy(true);
    setMsg("");
    try {
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${appUrl()}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) throw error;
    } catch (e: unknown) {
      setBusy(false);
      setMsgKind("error");
      setMsg(
        "No se pudo conectar con Google. Intenta de nuevo o usa email. " +
          (e instanceof Error ? e.message : ""),
      );
    }
  };

  return (
    <div className="max-w-[440px] mx-auto rounded-3xl border-4 border-[#1a1523] bg-white p-6 block-shadow">
      <div className="flex items-center gap-3">
        <Bloqui size={52} />
        <div>
          <h1 className="font-display text-3xl font-extrabold">
            Entra a BLOCKWEB
          </h1>
          <p className="flex items-center gap-1.5 text-sm opacity-70">
            Login obligatorio para guardar tu avance en la nube
            <Icon name="cloud" size={15} />
          </p>
        </div>
      </div>
      {mode !== "reset" && (
        <>
          <button
            onClick={google}
            disabled={busy}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-4 border-[#1a1523] font-extrabold py-3 disabled:opacity-50"
          >
            <Icon name="globe" size={18} />
            Continuar con Google
          </button>
          <p className="mt-1 text-center text-[11px] opacity-60">
            Al continuar aceptas los{" "}
            <Link href="/terminos" className="underline">términos</Link> y la{" "}
            <Link href="/privacidad" className="underline">privacidad</Link>.
          </p>
          <div className="my-3 text-center text-xs font-bold opacity-60">
            — o con email —
          </div>
        </>
      )}
      <div className="grid grid-cols-2 gap-2 mb-2">
        {mode === "reset" ? (
          <button
            onClick={() => setMode("login")}
            className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border-2 py-2 text-sm font-bold"
          >
            <Icon name="arrowLeft" size={15} />
            Volver a entrar
          </button>
        ) : (
          (["login", "registro"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border-2 py-2 text-sm font-bold ${mode === m ? "bg-[#1a1523] text-white" : ""}`}
            >
              <Icon name={m === "login" ? "key" : "pencil"} size={15} />
              {m === "login" ? "Entrar" : "Registrarme"}
            </button>
          ))
        )}
      </div>
      {mode === "reset" && (
        <p className="mb-2 text-sm font-bold">
          Escribe tu email y te enviamos un enlace para crear una contraseña nueva.
        </p>
      )}
      {mode === "registro" && (
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre / nick"
          className="w-full rounded-xl border-2 px-3 py-2 text-sm font-bold mb-2 bg-transparent"
        />
      )}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@mail.com"
        type="email"
        className="w-full rounded-xl border-2 px-3 py-2 text-sm font-bold mb-2 bg-transparent"
      />
      {mode !== "reset" && (
        <input
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Contraseña (6+ caracteres)"
          type="password"
          className="w-full rounded-xl border-2 px-3 py-2 text-sm font-bold mb-2 bg-transparent"
        />
      )}
      {mode === "login" && (
        <button
          onClick={() => {
            setMode("reset");
            setMsg("");
          }}
          className="mb-2 text-xs font-bold underline opacity-70"
        >
          ¿Olvidaste tu contraseña?
        </button>
      )}
      {mode === "registro" && (
        <label className="mb-2 flex items-start gap-2 text-xs font-bold">
          <input
            type="checkbox"
            checked={acepto}
            onChange={(e) => setAcepto(e.target.checked)}
            className="mt-0.5"
          />
          <span>
            Acepto los{" "}
            <Link href="/terminos" className="underline">
              términos
            </Link>{" "}
            y la{" "}
            <Link href="/privacidad" className="underline">
              privacidad
            </Link>
            . Si soy menor, tengo permiso de mi madre, padre o tutor.
          </span>
        </label>
      )}
      <button
        onClick={submitEmail}
        disabled={busy}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B35] text-white font-extrabold py-3 disabled:opacity-50"
      >
        {busy ? (
          <Icon name="hourglass" size={18} />
        ) : mode === "login" ? (
          <>
            Entrar
            <Icon name="rocket" size={16} />
          </>
        ) : mode === "registro" ? (
          <>
            Crear cuenta
            <Icon name="party" size={16} />
          </>
        ) : (
          <>
            Enviar enlace
            <Icon name="arrowRight" size={16} />
          </>
        )}
      </button>
      {msg && (
        <p className="mt-2 flex items-start gap-1.5 text-sm font-bold">
          <Icon
            name={msgKind === "error" ? "warning" : "checkCircle"}
            size={15}
            className="mt-0.5 shrink-0"
          />
          <span>{msg}</span>
        </p>
      )}
      <p className="mt-3 text-[11px] opacity-60">
        Al entrar, tu XP y lecciones de este navegador se fusionan a tu cuenta
        una sola vez.
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <p className="flex items-center gap-2 font-bold">
          <Icon name="hourglass" size={16} />
          Cargando login...
        </p>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
