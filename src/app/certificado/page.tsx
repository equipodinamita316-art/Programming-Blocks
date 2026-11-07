"use client";

import { getCerts, getCloudCerts, type LocalCert } from "@/lib/store";
import { useSession } from "@/lib/supabase/session";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

type CertVista = LocalCert & { cloud?: boolean };

export default function CertificadoIndex() {
  const { user } = useSession();
  const [local, setLocal] = useState<LocalCert[]>(() => getCerts());
  const [cloud, setCloud] = useState<CertVista[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  useEffect(() => {
    const h = () => setLocal(getCerts());
    window.addEventListener("bw-certs", h);
    return () => window.removeEventListener("bw-certs", h);
  }, []);

  useEffect(() => {
    if (!user) return;
    let live = true;
    getCloudCerts()
      .then((list) => {
        if (live) setCloud(list.map((c) => ({ ...c, cloud: true })));
      })
      .finally(() => {
        if (live) setLoadedFor(user.id);
      });
    return () => {
      live = false;
    };
  }, [user]);

  const byCode = new Map<string, CertVista>();
  if (user) for (const c of cloud) byCode.set(c.codigo, c);
  for (const c of local) if (!byCode.has(c.codigo)) byCode.set(c.codigo, c);
  const certs = [...byCode.values()];
  const loading = !!user && loadedFor !== user.id;

  return (
    <div className="max-w-[640px] mx-auto flex flex-col gap-4">
      <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold">
        <Icon name="graduation" size={28} />
        Mis certificados
      </h1>
      <p className="text-sm opacity-70">
        Al aprobar las 3 fases del examen final con 90%+ generas PDF + QR verificable en /verify/[codigo].
      </p>
      {!user && (
        <p className="text-sm font-bold">
          <Link href="/login?next=%2Fcertificado" className="underline">
            Inicia sesión
          </Link>{" "}
          para recuperar tus certificados en cualquier dispositivo.
        </p>
      )}
      <Link href="/examen/final" className="flex items-center justify-center gap-2 rounded-2xl bg-[#FF6B35] text-white font-extrabold py-3 text-center block-shadow-sm">
        Ir al examen final
        <Icon name="arrowRight" size={18} />
      </Link>
      {loading && (
        <p className="flex items-center gap-1.5 text-sm opacity-70">
          <Icon name="hourglass" size={15} /> Cargando certificados...
        </p>
      )}
      {certs.length === 0 && !loading ? (
        <p className="flex items-center gap-1.5 text-sm opacity-70">
          Sin certificados aún. ¡Tú puedes!
          <Icon name="dumbbell" size={15} />
        </p>
      ) : (
        <div className="grid gap-2">
          {certs.map((c) => (
            <Link
              key={c.codigo}
              href={`/verify/${c.codigo}`}
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border-2 p-3 font-bold"
            >
              <Icon name={c.cloud ? "cloud" : "check"} size={16} />
              {c.nombre} · {c.nota}% · <span className="font-mono">{c.codigo}</span>
              {c.cloud && <span className="rounded-full border px-2 py-0.5 text-[11px]">Nube</span>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
