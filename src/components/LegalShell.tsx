import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-[760px] mx-auto flex flex-col gap-4">
      <Link href="/" className="flex items-center gap-1.5 text-sm font-bold underline">
        <Icon name="arrowLeft" size={15} />
        Volver a BLOCKWEB
      </Link>
      <h1 className="font-display text-3xl font-extrabold">{title}</h1>
      <p className="text-xs opacity-60">
        Última actualización: 27 de octubre de 2026 · Beta privada
      </p>
      <div className="flex flex-col gap-3 text-sm leading-relaxed">{children}</div>
      <p className="rounded-xl border-2 border-dashed p-3 text-xs opacity-70">
        Este texto es una base para la beta. Se revisará con asesoría legal antes
        del lanzamiento público.
      </p>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-1">
      <h2 className="font-display text-lg font-extrabold">{title}</h2>
      {children}
    </section>
  );
}
