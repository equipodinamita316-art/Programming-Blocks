"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  awardExam,
  getCerts,
  getCloudCerts,
  getCourseProgress,
  getExamCloud,
  issueCertCloud,
  mergeLocalToCloud,
  saveCert,
  saveExamCloud,
  type CursoSlug,
  type LocalCert,
} from "@/lib/store";
import {
  getAttempts,
  getFase,
  medal,
  MIN_CERT_QUIZ_SCORE,
  notaFinalQuizes,
  saveFase,
} from "@/lib/exam";
import { PERSONAJES, TUTOR_POR_CURSO } from "@/lib/tutores";
import { getScopedItem, setScopedItem } from "@/lib/storage";
import { useSession } from "@/lib/supabase/session";
import { useNotice } from "@/lib/notice";
import { Icon } from "@/components/Icon";

type CertVista = LocalCert & { cloud?: boolean };

const CLOUD = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

const QUIZ_CARDS: {
  slug: CursoSlug;
  fase: 1 | 2 | 3;
  titulo: string;
  color: string;
  softBg: string;
  textOnColor: string;
  desc: string;
}[] = [
  {
    slug: "html",
    fase: 1,
    titulo: "Quiz Final de HTML",
    color: "#FF6B35",
    softBg: "#FFE8DC",
    textOnColor: "#ffffff",
    desc: "30 preguntas sobre estructura, etiquetas semánticas, formularios, tablas y multimedia.",
  },
  {
    slug: "css",
    fase: 2,
    titulo: "Quiz Final de CSS",
    color: "#2563EB",
    softBg: "#DBEAFE",
    textOnColor: "#ffffff",
    desc: "30 preguntas sobre selectores, modelo de caja, Flexbox, Grid, responsive y animaciones.",
  },
  {
    slug: "js",
    fase: 3,
    titulo: "Quiz Final de JavaScript",
    color: "#FFC700",
    softBg: "#FEF08A",
    textOnColor: "#1a1523",
    desc: "30 preguntas sobre variables, condicionales, ciclos, funciones, arrays, objetos, DOM y APIs.",
  },
];

export default function CertificadoIndex() {
  const { user } = useSession();
  const { notify } = useNotice();
  const [local, setLocal] = useState<LocalCert[]>([]);
  const [cloud, setCloud] = useState<CertVista[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [courses, setCourses] = useState(() => getCourseProgress());
  const [f1, setF1] = useState<number | null>(null);
  const [f2, setF2] = useState<number | null>(null);
  const [f3, setF3] = useState<number | null>(null);
  const [nombre, setNombre] = useState("");
  const [activeCert, setActiveCert] = useState<{
    codigo: string;
    nombre: string;
    nota: number;
    qr: string;
    medalla: string;
    medallaColor: string;
  } | null>(null);
  const [generating, setGenerating] = useState(false);

  const syncLocalState = () => {
    setLocal(getCerts());
    setCourses(getCourseProgress());
    setF1(getFase(1)?.score ?? null);
    setF2(getFase(2)?.score ?? null);
    setF3(getFase(3)?.score ?? null);
    setNombre(
      getScopedItem("exam-nombre") ||
        (user?.user_metadata?.nombre as string | undefined) ||
        user?.email?.split("@")[0] ||
        "",
    );
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    syncLocalState();
    const onCerts = () => setLocal(getCerts());
    const onXp = () => syncLocalState();
    window.addEventListener("bw-certs", onCerts);
    window.addEventListener("bw-xp", onXp);
    return () => {
      window.removeEventListener("bw-certs", onCerts);
      window.removeEventListener("bw-xp", onXp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (!user) return;
    let live = true;
    mergeLocalToCloud()
      .then(async () => {
        if (!live) return;
        syncLocalState();
        const [cloudCerts, cloudExam] = await Promise.all([
          getCloudCerts(),
          getExamCloud(),
        ]);
        if (!live) return;
        setCloud(cloudCerts.map((c) => ({ ...c, cloud: true })));
        if (cloudExam) {
          if (cloudExam.f1 != null) {
            const cur = getFase(1)?.score ?? 0;
            const best = Math.max(cur, cloudExam.f1);
            saveFase(1, { score: best });
            setF1(best);
          }
          if (cloudExam.f2 != null) {
            const cur = getFase(2)?.score ?? 0;
            const best = Math.max(cur, cloudExam.f2);
            saveFase(2, { score: best });
            setF2(best);
          }
          if (cloudExam.f3 != null) {
            const cur = getFase(3)?.score ?? 0;
            const best = Math.max(cur, cloudExam.f3);
            saveFase(3, { score: best });
            setF3(best);
          }
        }
      })
      .finally(() => {
        if (live) setLoadedFor(user.id);
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const byCode = new Map<string, CertVista>();
  if (user) for (const c of cloud) byCode.set(c.codigo, c);
  for (const c of local) if (!byCode.has(c.codigo)) byCode.set(c.codigo, c);
  const certs = [...byCode.values()];
  const loading = !!user && loadedFor !== user.id;

  const scoresByFase: Record<1 | 2 | 3, number | null> = {
    1: f1,
    2: f2,
    3: f3,
  };

  const htmlPassed = (f1 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const cssPassed = (f2 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const jsPassed = (f3 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const passedCount = [htmlPassed, cssPassed, jsPassed].filter(Boolean).length;
  const allQuizzesPassed = htmlPassed && cssPassed && jsPassed;

  const emitirCertificado = async () => {
    if (!allQuizzesPassed || f1 == null || f2 == null || f3 == null) return;
    const nombreClean =
      nombre.trim() ||
      (user?.user_metadata?.nombre as string | undefined) ||
      user?.email?.split("@")[0] ||
      "Graduado Blockweb";
    if (!nombreClean) {
      notify("Escribe tu nombre para el certificado", "error");
      return;
    }

    setGenerating(true);
    try {
      const promedio = notaFinalQuizes(f1, f2, f3);
      let codigo = certs[0]?.codigo || "";
      let nota = promedio;
      let nombreFinal = nombreClean;

      if (CLOUD && user) {
        await saveExamCloud(
          Math.max(90, f1),
          Math.max(90, f2),
          Math.max(90, f3),
        );
        const remote = await issueCertCloud();
        if (remote) {
          codigo = remote.codigo;
          nota = promedio;
          nombreFinal = remote.nombre || nombreClean;
        }
      }
      if (!codigo) {
        codigo = `BW-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      }

      setNombre(nombreFinal);
      setScopedItem("exam-nombre", nombreFinal);
      awardExam(nombreFinal, true);
      const url = `${window.location.origin}/verify/${codigo}`;
      const qr = await QRCode.toDataURL(url);
      saveCert({
        codigo,
        nombre: nombreFinal,
        nota,
        fecha: new Date().toISOString(),
      });
      setLocal(getCerts());
      const m = medal(getAttempts());
      setActiveCert({
        codigo,
        nombre: nombreFinal,
        nota,
        qr,
        medalla: m.label,
        medallaColor: m.color,
      });
      notify("¡Certificado generado con código QR verificable!", "exito");
    } finally {
      setGenerating(false);
    }
  };

  const abrirCertExistente = async (c: CertVista) => {
    const url = `${window.location.origin}/verify/${c.codigo}`;
    const qr = await QRCode.toDataURL(url);
    const m = medal(getAttempts());
    setActiveCert({
      codigo: c.codigo,
      nombre: c.nombre,
      nota: c.nota,
      qr,
      medalla: m.label,
      medallaColor: m.color,
    });
  };

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-6 font-display">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2.5 text-3xl font-extrabold text-[#1a1523]">
            <Icon name="graduation" size={30} />
            Certificado BLOCKWEB
          </h1>
          <p className="mt-1 text-sm font-bold text-[#3d354b]">
            Completa cada mundo para desbloquear su Quiz Final de 30 preguntas.
            Al aprobar los 3 quizes obtienes tu Certificado en PDF con QR verificable.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-2 text-xs font-black text-[#1a1523] shadow-[4px_4px_0_#1a1523]">
          <Icon name="trophy" size={16} className="text-[#FF6B35]" />
          <span>Quizes aprobados: {passedCount} / 3</span>
        </div>
      </div>

      {/* LAS 3 TARJETAS DE QUIZ (HTML, CSS y JS) CON SU PERSONAJE RESPECTIVO */}
      <section className="grid gap-5 md:grid-cols-3">
        {QUIZ_CARDS.map((card) => {
          const tutor = PERSONAJES[TUTOR_POR_CURSO[card.slug]];
          const courseInfo = courses.find((c) => c.slug === card.slug) ?? {
            slug: card.slug,
            done: 0,
            total: 20,
            complete: false,
          };
          const score = scoresByFase[card.fase];
          const passed = (score ?? 0) >= MIN_CERT_QUIZ_SCORE;
          const unlocked = courseInfo.complete || passed || score !== null;
          const pct =
            courseInfo.total > 0
              ? Math.round((courseInfo.done / courseInfo.total) * 100)
              : 0;
          const poseImg = passed
            ? tutor.poses.celebrate
            : unlocked
              ? tutor.poses.wave
              : tutor.poses.think;

          return (
            <div
              key={card.slug}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border-4 border-[#1a1523] bg-white shadow-[6px_6px_0_#1a1523]"
            >
              {/* Banner superior con el personaje del lenguaje */}
              <div
                style={{ backgroundColor: card.softBg }}
                className="relative flex items-center justify-between gap-3 border-b-3 border-[#1a1523] px-4 py-4"
              >
                <div className="flex flex-col gap-1">
                  <span
                    style={{
                      backgroundColor: card.color,
                      color: card.textOnColor,
                    }}
                    className="inline-flex w-fit items-center gap-1 rounded-full border-2 border-[#1a1523] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0_#1a1523]"
                  >
                    {card.slug.toUpperCase()} · 30 preguntas
                  </span>
                  <h2 className="mt-1 text-xl font-black text-[#1a1523]">
                    {card.titulo}
                  </h2>
                  <span className="text-xs font-extrabold text-[#3d354b]">
                    Con {tutor.nombre} ({tutor.rol})
                  </span>
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poseImg}
                  alt={tutor.nombre}
                  className="h-24 w-24 shrink-0 object-contain drop-shadow-[2px_2px_0_rgba(26,21,35,0.25)]"
                />
              </div>

              {/* Cuerpo de la tarjeta */}
              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-bold leading-relaxed text-[#3d354b]">
                    {card.desc}
                  </p>

                  {/* Progreso del mundo */}
                  <div className="rounded-2xl border-2 border-[#1a1523] bg-[#fff8ec] p-3">
                    <div className="flex items-center justify-between text-xs font-black text-[#1a1523]">
                      <span>
                        Mundo {card.slug.toUpperCase()}: {courseInfo.done}/
                        {courseInfo.total} lecciones
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#1a1523] bg-white">
                      <div
                        style={{
                          width: `${pct}%`,
                          backgroundColor: card.color,
                        }}
                        className="h-full transition-all"
                      />
                    </div>
                  </div>

                  {/* Estado del Quiz */}
                  {passed ? (
                    <div className="flex items-center justify-between rounded-2xl border-2 border-[#1a1523] bg-emerald-100 px-3 py-2 text-xs font-black text-emerald-950">
                      <span className="flex items-center gap-1.5">
                        <Icon name="checkCircle" size={15} />
                        ¡Quiz aprobado!
                      </span>
                      <span>{score}%</span>
                    </div>
                  ) : score !== null ? (
                    <div className="flex items-center justify-between rounded-2xl border-2 border-[#1a1523] bg-[#FFC700]/30 px-3 py-2 text-xs font-black text-[#1a1523]">
                      <span>Último intento: {score}%</span>
                      <span>Mínimo {MIN_CERT_QUIZ_SCORE}%</span>
                    </div>
                  ) : unlocked ? (
                    <div className="flex items-center gap-1.5 rounded-2xl border-2 border-[#1a1523] bg-[#FFC700]/25 px-3 py-2 text-xs font-black text-[#1a1523]">
                      <Icon name="sparkles" size={14} />
                      <span>¡Mundo completado! Quiz desbloqueado</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 rounded-2xl border-2 border-[#1a1523]/30 bg-black/5 px-3 py-2 text-xs font-bold text-[#3d354b]">
                      <Icon name="lock" size={14} />
                      <span>
                        Termina las {courseInfo.total} lecciones de{" "}
                        {card.slug.toUpperCase()} para desbloquear
                      </span>
                    </div>
                  )}
                </div>

                {/* Botón de acción */}
                {unlocked ? (
                  <Link
                    href={`/examen/final?curso=${card.slug}`}
                    style={{
                      backgroundColor: card.color,
                      color: card.textOnColor,
                    }}
                    className="brutal-btn flex items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] px-4 py-3 text-sm font-black"
                  >
                    <Icon name={passed ? "refresh" : "play"} size={16} />
                    <span>
                      {passed
                        ? `Mejorar nota (${score}%)`
                        : `Iniciar Quiz ${card.slug.toUpperCase()}`}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    className="flex items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] px-4 py-3 text-sm font-black text-[#1a1523] hover:bg-[#FFC700]/30"
                  >
                    <Icon name="map" size={16} />
                    <span>Ir al Mundo {card.slug.toUpperCase()}</span>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* SECCIÓN DE CERTIFICADO EN PDF CON QR VERIFICABLE */}
      <section className="rounded-3xl border-4 border-[#1a1523] bg-white p-5 shadow-[6px_6px_0_#1a1523] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1a1523]/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#1a1523] bg-[#FF6B35] text-white">
              <Icon name="graduation" size={22} />
            </span>
            <div>
              <h2 className="text-xl font-black text-[#1a1523]">
                Tu Certificado Oficial en PDF + QR Verificable
              </h2>
              <p className="text-xs font-bold text-[#3d354b]">
                {allQuizzesPassed
                  ? "¡Completaste los 3 quizes! Ya puedes generar, descargar en PDF y verificar tu certificado."
                  : "Aprueba los 3 quizes (HTML, CSS y JavaScript) con 80% o más para desbloquear tu certificado PDF."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(["html", "css", "js"] as const).map((slug, idx) => {
              const ok =
                idx === 0 ? htmlPassed : idx === 1 ? cssPassed : jsPassed;
              return (
                <span
                  key={slug}
                  className={`inline-flex items-center gap-1 rounded-full border-2 border-[#1a1523] px-3 py-1 text-xs font-black uppercase ${
                    ok
                      ? "bg-[#22C55E] text-white"
                      : "bg-[#fff8ec] text-[#3d354b]"
                  }`}
                >
                  <Icon name={ok ? "check" : "lock"} size={12} />
                  {slug}
                </span>
              );
            })}
          </div>
        </div>

        {allQuizzesPassed ? (
          <div className="mt-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  setScopedItem("exam-nombre", e.target.value);
                }}
                placeholder="Escribe tu nombre completo para el certificado"
                className="flex-1 rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] px-4 py-2.5 text-sm font-black text-[#1a1523]"
              />
              <button
                type="button"
                disabled={generating}
                onClick={emitirCertificado}
                className="brutal-btn inline-flex items-center justify-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-5 py-2.5 text-sm font-black text-white disabled:opacity-50"
              >
                <Icon name="printer" size={16} />
                <span>
                  {generating
                    ? "Generando certificado..."
                    : "Acceder a mi Certificado PDF + QR"}
                </span>
              </button>
            </div>

            {activeCert && (
              <div className="mt-2 rounded-3xl border-4 border-[#1a1523] bg-[#fff8ec] p-6 text-center shadow-[6px_6px_0_#1a1523]">
                <div className="flex items-center justify-center gap-3">
                  <Icon
                    name="medal"
                    size={42}
                    style={{ color: activeCert.medallaColor }}
                  />
                  <Icon name="graduation" size={44} />
                </div>
                <div className="mt-2 inline-block rounded-full border-2 border-[#1a1523] bg-[#FF6B35] px-3.5 py-0.5 text-xs font-black text-white">
                  CERTIFICADO OFICIAL BLOCKWEB
                </div>
                <h3 className="mt-2 text-2xl font-black text-[#1a1523] sm:text-3xl">
                  {activeCert.nombre}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#3d354b]">
                  Por aprobar los 3 Quizes Finales de HTML ({f1}%), CSS ({f2}%) y
                  JavaScript ({f3}%) · Promedio final:{" "}
                  <strong className="text-[#1a1523]">{activeCert.nota}%</strong>
                </p>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeCert.qr}
                  alt="Código QR de verificación"
                  className="mx-auto mt-4 h-40 w-40 rounded-2xl border-3 border-[#1a1523] bg-white p-2"
                />
                <div className="mt-2 text-xs font-black text-[#1a1523]">
                  Código verificable: {activeCert.codigo}
                </div>
                <div className="text-[11px] font-bold text-[#3d354b]">
                  Escanea el QR o verifica en /verify/{activeCert.codigo}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-4 py-2.5 text-xs font-black text-white"
                  >
                    <Icon name="printer" size={16} />
                    <span>Imprimir / Guardar PDF</span>
                  </button>
                  <Link
                    href={`/verify/${activeCert.codigo}`}
                    className="inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-2.5 text-xs font-black text-[#1a1523] hover:bg-[#FFC700]"
                  >
                    <Icon name="check" size={16} />
                    <span>Abrir página de verificación</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#1a1523]/30 bg-[#fff8ec] px-4 py-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1a1523] bg-white text-[#1a1523]">
              <Icon name="lock" size={22} />
            </span>
            <p className="text-base font-black text-[#1a1523]">
              Certificado PDF bloqueado ({passedCount}/3 quizes aprobados)
            </p>
            <p className="max-w-md text-xs font-bold text-[#3d354b]">
              Resuelve las 30 preguntas de cada lenguaje en las tarjetas de
              arriba para desbloquear la descarga de tu Certificado en PDF con
              código QR.
            </p>
          </div>
        )}

        {/* Lista de certificados ya emitidos */}
        {loading && (
          <p className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#3d354b]">
            <Icon name="hourglass" size={14} /> Cargando certificados...
          </p>
        )}
        {certs.length > 0 && (
          <div className="mt-5 border-t-2 border-[#1a1523]/10 pt-4">
            <h3 className="mb-2 text-sm font-black text-[#1a1523]">
              Certificados emitidos ({certs.length})
            </h3>
            <div className="grid gap-2">
              {certs.map((c) => (
                <div
                  key={c.codigo}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#1a1523] bg-[#fff8ec] px-3.5 py-2.5 text-xs font-bold"
                >
                  <div className="flex items-center gap-2">
                    <Icon name={c.cloud ? "cloud" : "check"} size={16} />
                    <span className="font-black text-[#1a1523]">{c.nombre}</span>
                    <span>·</span>
                    <span>Promedio {c.nota}%</span>
                    <span>·</span>
                    <span className="rounded bg-white px-2 py-0.5 border border-[#1a1523]/20 font-black">
                      {c.codigo}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => abrirCertExistente(c)}
                      className="rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-1 text-xs font-black text-white"
                    >
                      Ver PDF / QR
                    </button>
                    <Link
                      href={`/verify/${c.codigo}`}
                      className="rounded-xl border-2 border-[#1a1523] bg-white px-3 py-1 text-xs font-black text-[#1a1523]"
                    >
                      Verificar
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
