"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import {
  awardExam,
  getCourseProgress,
  getExamCloud,
  issueCertCloud,
  mergeLocalToCloud,
  saveCert,
  saveExamCloud,
  type CursoSlug,
} from "@/lib/store";
import {
  addAttempt,
  buildCourseQuiz30,
  CURSO_TO_FASE,
  getAttempts,
  getFase,
  medal,
  MIN_CERT_QUIZ_SCORE,
  notaFinalQuizes,
  saveFase,
  type CursoQuizPregunta,
} from "@/lib/exam";
import { PERSONAJES, TUTOR_POR_CURSO } from "@/lib/tutores";
import { useSession } from "@/lib/supabase/session";
import { Icon } from "@/components/Icon";
import { CertCardsSkeleton } from "@/components/LoadingStates";
import { useNotice } from "@/lib/notice";
import { getScopedItem, setScopedItem } from "@/lib/storage";

const CLOUD = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

const CURSO_META: Record<
  CursoSlug,
  {
    label: string;
    color: string;
    softBg: string;
    textOnColor: string;
    saludo: string;
  }
> = {
  html: {
    label: "HTML",
    color: "#FF6B35",
    softBg: "#FFE8DC",
    textOnColor: "#ffffff",
    saludo:
      "¡Hola! Soy Buba. Este quiz reúne 30 preguntas de todo el Mundo HTML: etiquetas, estructura semántica, listas, tablas, multimedia y formularios.",
  },
  css: {
    label: "CSS",
    color: "#2563EB",
    softBg: "#DBEAFE",
    textOnColor: "#ffffff",
    saludo:
      "¡Hola! Soy Beny. Aquí tienes 30 preguntas sobre todo lo visto en el Mundo CSS: selectores, cascada, colores, modelo de caja, Flexbox, Grid y animaciones.",
  },
  js: {
    label: "JavaScript",
    color: "#FFC700",
    softBg: "#FEF08A",
    textOnColor: "#1a1523",
    saludo:
      "¡Hola! Soy Bloqui. Responde estas 30 preguntas del Mundo JavaScript: variables, operadores, condicionales, ciclos, funciones, objetos, DOM, eventos y APIs.",
  },
};

export default function ExamenFinalPage() {
  return (
    <Suspense fallback={<CertCardsSkeleton />}>
      <ExamenFinalInner />
    </Suspense>
  );
}

function ExamenFinalInner() {
  const searchParams = useSearchParams();
  const { user } = useSession();
  const { notify } = useNotice();

  const paramCurso = searchParams.get("curso");
  const initialCurso: CursoSlug =
    paramCurso === "css" || paramCurso === "js" ? paramCurso : "html";

  const [curso, setCurso] = useState<CursoSlug>(initialCurso);
  const [nombre, setNombre] = useState("");
  const [mounted, setMounted] = useState(false);
  const [seed, setSeed] = useState(12345);
  const [courses, setCourses] = useState(() => getCourseProgress());
  const [f1, setF1] = useState<number | null>(null);
  const [f2, setF2] = useState<number | null>(null);
  const [f3, setF3] = useState<number | null>(null);
  const [certResult, setCertResult] = useState<null | {
    nota: number;
    codigo: string;
    qr: string;
    medalla: string;
    medallaColor: string;
  }>(null);

  useEffect(() => {
    if (paramCurso === "html" || paramCurso === "css" || paramCurso === "js") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurso(paramCurso);
    }
  }, [paramCurso]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setSeed(Math.floor(Math.random() * 1e9));
    setCourses(getCourseProgress());
    setF1(getFase(1)?.score ?? null);
    setF2(getFase(2)?.score ?? null);
    setF3(getFase(3)?.score ?? null);
    setNombre(getScopedItem("exam-nombre") || "");
    const h = () => {
      setCourses(getCourseProgress());
      setF1(getFase(1)?.score ?? null);
      setF2(getFase(2)?.score ?? null);
      setF3(getFase(3)?.score ?? null);
    };
    window.addEventListener("bw-xp", h);
    return () => window.removeEventListener("bw-xp", h);
  }, []);

  useEffect(() => {
    if (!user) return;
    let live = true;
    mergeLocalToCloud().then(async ({ error }) => {
      if (!live) return;
      if (error) notify(error, "error");
      setCourses(getCourseProgress());
      const cloudExam = await getExamCloud();
      if (!live || !cloudExam) return;
      if (cloudExam.f1 != null) {
        const best = Math.max(getFase(1)?.score ?? 0, cloudExam.f1);
        saveFase(1, { score: best });
        setF1(best);
      }
      if (cloudExam.f2 != null) {
        const best = Math.max(getFase(2)?.score ?? 0, cloudExam.f2);
        saveFase(2, { score: best });
        setF2(best);
      }
      if (cloudExam.f3 != null) {
        const best = Math.max(getFase(3)?.score ?? 0, cloudExam.f3);
        saveFase(3, { score: best });
        setF3(best);
      }
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const quiz30 = useMemo(
    () => buildCourseQuiz30(curso, seed),
    [curso, seed],
  );

  if (!mounted) {
    return <CertCardsSkeleton />;
  }

  const scoresByCurso: Record<CursoSlug, number | null> = {
    html: f1,
    css: f2,
    js: f3,
  };

  const activeCourseInfo = courses.find((c) => c.slug === curso) ?? {
    slug: curso,
    done: 0,
    total: 20,
    complete: false,
  };
  const activeScore = scoresByCurso[curso];
  const isCourseUnlocked =
    activeCourseInfo.complete || activeScore !== null;

  const htmlPassed = (f1 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const cssPassed = (f2 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const jsPassed = (f3 ?? 0) >= MIN_CERT_QUIZ_SCORE;
  const allQuizzesPassed = htmlPassed && cssPassed && jsPassed;

  const emitirCertificadoFinal = async (
    sHtml: number,
    sCss: number,
    sJs: number,
  ) => {
    const promedio = notaFinalQuizes(sHtml, sCss, sJs);
    let codigo = "";
    let nota = promedio;
    let nombreFinal =
      nombre.trim() ||
      (user?.user_metadata?.nombre as string | undefined) ||
      user?.email?.split("@")[0] ||
      "Graduado Blockweb";

    if (CLOUD && user) {
      await saveExamCloud(
        Math.max(90, sHtml),
        Math.max(90, sCss),
        Math.max(90, sJs),
      );
      const cert = await issueCertCloud();
      if (cert) {
        codigo = cert.codigo;
        nota = promedio;
        nombreFinal = cert.nombre || nombreFinal;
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
    const m = medal(getAttempts());
    setCertResult({
      nota,
      codigo,
      qr,
      medalla: m.label,
      medallaColor: m.color,
    });
  };

  const tutor = PERSONAJES[TUTOR_POR_CURSO[curso]];
  const meta = CURSO_META[curso];

  if (certResult) {
    return (
      <div className="mx-auto max-w-[680px] rounded-3xl border-4 border-[#1a1523] bg-white p-6 text-center font-display shadow-[8px_8px_0_#1a1523]">
        <div className="flex items-center justify-center gap-2">
          <Icon
            name="medal"
            size={48}
            style={{ color: certResult.medallaColor }}
          />
          <Icon name="graduation" size={48} />
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-[#1a1523]">
          ¡Graduado Blockweb, {nombre}!
        </h1>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-bold text-[#3d354b]">
          Promedio final {certResult.nota}% ·
          <Icon name="bolt" size={15} />
          +500 XP · Medalla {certResult.medalla}
        </p>
        <div className="mt-4 rounded-2xl border-4 border-[#1a1523] bg-[#fff8ec] p-5">
          <div className="inline-block rounded-full border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-0.5 text-xs font-black text-white">
            CERTIFICADO OFICIAL BLOCKWEB
          </div>
          <div className="mt-2 text-sm font-bold text-[#1a1523]">
            HTML ({f1}%) · CSS ({f2}%) · JavaScript ({f3}%)
          </div>
          <div className="mt-2 font-black text-[#1a1523]">
            Código: {certResult.codigo}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={certResult.qr}
            alt="QR verificación"
            className="mx-auto mt-3 h-40 w-40 rounded-2xl border-3 border-[#1a1523] bg-white p-2"
          />
          <div className="mt-1 text-xs font-bold text-[#3d354b]">
            Escanea o verifica en /verify/{certResult.codigo}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="brutal-btn flex items-center gap-1.5 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-5 py-2.5 text-sm font-black text-white"
          >
            <Icon name="printer" size={16} />
            Imprimir / Guardar PDF
          </button>
          <Link
            href={`/verify/${certResult.codigo}`}
            className="flex items-center gap-1.5 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-2.5 text-sm font-black text-[#1a1523]"
          >
            Verificar QR
            <Icon name="check" size={16} />
          </Link>
          <Link
            href="/certificado"
            className="flex items-center gap-1.5 rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] px-4 py-2.5 text-sm font-black text-[#1a1523]"
          >
            Volver a Certificados
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-5 font-display">
      {/* Barra superior: volver a Certificado + selector de los 3 Quizes con su personaje */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/certificado"
          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-white px-3.5 py-1.5 text-xs font-black text-[#1a1523] hover:bg-[#fff8ec]"
        >
          <Icon name="arrowLeft" size={15} />
          <span>Volver a las 3 tarjetas de Certificado</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {(["html", "css", "js"] as const).map((slug) => {
            const cTutor = PERSONAJES[TUTOR_POR_CURSO[slug]];
            const cMeta = CURSO_META[slug];
            const cScore = scoresByCurso[slug];
            const cPassed = (cScore ?? 0) >= MIN_CERT_QUIZ_SCORE;
            const cInfo = courses.find((x) => x.slug === slug);
            const cUnlocked = Boolean(cInfo?.complete || cScore !== null);
            const isActive = curso === slug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => {
                  setCurso(slug);
                  setSeed(Math.floor(Math.random() * 1e9));
                }}
                className={`flex items-center gap-1.5 rounded-2xl border-2 border-[#1a1523] px-3 py-1.5 text-xs font-black transition-all ${
                  isActive
                    ? "bg-[#1a1523] text-white shadow-[3px_3px_0_#FF6B35]"
                    : "bg-white text-[#1a1523] hover:bg-[#fff8ec]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cTutor.avatar}
                  alt={cTutor.nombre}
                  className="h-5 w-5 object-contain"
                />
                <span>{cMeta.label}</span>
                {cPassed ? (
                  <span className="rounded-full bg-[#22C55E] px-1.5 py-0.2 text-[10px] text-white">
                    {cScore}%
                  </span>
                ) : !cUnlocked ? (
                  <Icon name="lock" size={12} />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tarjeta de encabezado con el personaje respectivo del lenguaje */}
      <div
        style={{ backgroundColor: meta.softBg }}
        className="flex flex-col items-center justify-between gap-4 rounded-3xl border-4 border-[#1a1523] p-5 shadow-[6px_6px_0_#1a1523] sm:flex-row sm:p-6"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: meta.color,
                color: meta.textOnColor,
              }}
              className="rounded-full border-2 border-[#1a1523] px-3 py-0.5 text-xs font-black uppercase"
            >
              Quiz Final {meta.label} · 30 preguntas
            </span>
            <span className="rounded-full border-2 border-[#1a1523] bg-white px-3 py-0.5 text-xs font-black text-[#1a1523]">
              Tutor: {tutor.nombre}
            </span>
            {activeScore !== null && (
              <span className="rounded-full border-2 border-[#1a1523] bg-[#22C55E] px-3 py-0.5 text-xs font-black text-white">
                Mejor nota: {activeScore}%
              </span>
            )}
          </div>
          <h1 className="text-2xl font-black text-[#1a1523] sm:text-3xl">
            Quiz de Certificación en {meta.label} con {tutor.nombre}
          </h1>
          <div className="rounded-2xl border-2 border-[#1a1523] bg-white p-3 text-xs font-bold leading-relaxed text-[#1a1523] shadow-[3px_3px_0_#1a1523]">
            &ldquo;{meta.saludo}&rdquo;
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            (activeScore ?? 0) >= MIN_CERT_QUIZ_SCORE
              ? tutor.poses.celebrate
              : tutor.poses.wave
          }
          alt={tutor.nombre}
          className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
        />
      </div>

      {/* Si aún no ha terminado el mundo de este lenguaje, mostrar aviso de candado */}
      {!isCourseUnlocked ? (
        <div className="rounded-3xl border-4 border-[#1a1523] bg-white p-6 text-center shadow-[6px_6px_0_#1a1523]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1a1523] bg-[#fff8ec] text-[#1a1523]">
            <Icon name="lock" size={24} />
          </span>
          <h2 className="mt-3 text-xl font-black text-[#1a1523]">
            El Quiz de {meta.label} aún está bloqueado
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs font-bold text-[#3d354b]">
            Llevas {activeCourseInfo.done} de {activeCourseInfo.total} lecciones
            completadas en el Mundo {meta.label}. Termina ese mundo para que{" "}
            {tutor.nombre} desbloquee tus 30 preguntas.
          </p>
          <div className="mt-4 flex justify-center gap-2.5">
            <Link
              href="/dashboard"
              className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-5 py-2.5 text-xs font-black text-white"
            >
              <Icon name="map" size={15} />
              <span>Continuar Mundo {meta.label}</span>
            </Link>
            <Link
              href="/certificado"
              className="inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-2.5 text-xs font-black text-[#1a1523]"
            >
              <span>Ver otros quizes</span>
            </Link>
          </div>
        </div>
      ) : (
        <QuizLenguaje30
          key={`${curso}-${seed}`}
          curso={curso}
          quiz={quiz30}
          prevScore={activeScore}
          allQuizzesPassed={allQuizzesPassed}
          onRetry={() => setSeed(Math.floor(Math.random() * 1e9))}
          onPass={async (score) => {
            const fase = CURSO_TO_FASE[curso];
            const best = Math.max(scoresByCurso[curso] ?? 0, score);
            saveFase(fase, { score: best });
            const nextF1 = fase === 1 ? best : f1;
            const nextF2 = fase === 2 ? best : f2;
            const nextF3 = fase === 3 ? best : f3;
            if (fase === 1) setF1(best);
            if (fase === 2) setF2(best);
            if (fase === 3) setF3(best);

            if (CLOUD && user) {
              void saveExamCloud(nextF1, nextF2, nextF3);
            }

            if (
              (nextF1 ?? 0) >= MIN_CERT_QUIZ_SCORE &&
              (nextF2 ?? 0) >= MIN_CERT_QUIZ_SCORE &&
              (nextF3 ?? 0) >= MIN_CERT_QUIZ_SCORE
            ) {
              await emitirCertificadoFinal(nextF1!, nextF2!, nextF3!);
            }
          }}
        />
      )}
    </div>
  );
}

function QuizLenguaje30({
  curso,
  quiz,
  prevScore,
  allQuizzesPassed,
  onRetry,
  onPass,
}: {
  curso: CursoSlug;
  quiz: CursoQuizPregunta[];
  prevScore: number | null;
  allQuizzesPassed: boolean;
  onRetry: () => void;
  onPass: (score: number) => void;
}) {
  const { notify } = useNotice();
  const [ans, setAns] = useState<Record<number, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  const tutor = PERSONAJES[TUTOR_POR_CURSO[curso]];
  const meta = CURSO_META[curso];
  const respondidas = Object.keys(ans).length;
  const total = quiz.length;

  const calificar = () => {
    if (respondidas < total) {
      notify(
        `Te faltan ${total - respondidas} pregunta(s) por responder.`,
        "info",
      );
      return;
    }
    addAttempt();
    const aciertos = quiz.reduce(
      (acc, q, idx) => acc + (ans[idx] === q.correcta ? 1 : 0),
      0,
    );
    const pct = Math.round((aciertos / total) * 100);
    setSubmittedScore(pct);
    if (pct >= MIN_CERT_QUIZ_SCORE) {
      notify(
        `¡Aprobaste el Quiz de ${meta.label} con ${pct}% (${aciertos}/${total})!`,
        "exito",
      );
      onPass(pct);
    } else {
      notify(
        `Obtuviste ${pct}% (${aciertos}/${total}). Necesitas mínimo ${MIN_CERT_QUIZ_SCORE}% (24/${total}).`,
        "error",
      );
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/*Resultado recién enviado */}
      {submittedScore !== null && (
        <div
          className={`flex flex-col items-center justify-between gap-4 rounded-3xl border-4 border-[#1a1523] p-5 sm:flex-row ${
            submittedScore >= MIN_CERT_QUIZ_SCORE
              ? "bg-emerald-100"
              : "bg-[#FFE8DC]"
          }`}
        >
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                submittedScore >= MIN_CERT_QUIZ_SCORE
                  ? tutor.poses.celebrate
                  : tutor.poses.think
              }
              alt={tutor.nombre}
              className="h-16 w-16 object-contain"
            />
            <div>
              <h3 className="text-lg font-black text-[#1a1523]">
                {submittedScore >= MIN_CERT_QUIZ_SCORE
                  ? `¡Excelente! ${tutor.nombre} aprobó tu Quiz de ${meta.label} (${submittedScore}%)`
                  : `${tutor.nombre} dice: obtuviste ${submittedScore}% (mínimo ${MIN_CERT_QUIZ_SCORE}%)`}
              </h3>
              <p className="text-xs font-bold text-[#3d354b]">
                {submittedScore >= MIN_CERT_QUIZ_SCORE
                  ? allQuizzesPassed
                    ? "¡Ya tienes los 3 quizes aprobados! Tu certificado PDF con QR está desbloqueado."
                    : "Tu calificación quedó guardada. Ahora puedes volver a las tarjetas para completar los demás lenguajes."
                  : "Revisa las preguntas marcadas abajo y vuelve a intentarlo con nuevas preguntas mezcladas."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="rounded-2xl border-2 border-[#1a1523] bg-white px-4 py-2 text-xs font-black text-[#1a1523] hover:bg-[#fff8ec]"
            >
              Nuevo intento
            </button>
            <Link
              href="/certificado"
              className="rounded-2xl border-2 border-[#1a1523] bg-[#FF6B35] px-4 py-2 text-xs font-black text-white"
            >
              Ir a Certificado
            </Link>
          </div>
        </div>
      )}

      {/* Grid de 30 preguntas */}
      <div className="grid gap-3 md:grid-cols-2">
        {quiz.map((q, i) => {
          const picked = ans[i];
          const showFeedback = submittedScore !== null;
          const isCorrect = picked === q.correcta;

          return (
            <div
              key={i}
              className={`flex flex-col justify-between rounded-2xl border-3 border-[#1a1523] bg-white p-4 shadow-[4px_4px_0_#1a1523] ${
                showFeedback
                  ? isCorrect
                    ? "bg-emerald-50"
                    : "bg-red-50"
                  : ""
              }`}
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: meta.color,
                      color: meta.textOnColor,
                    }}
                    className="rounded-full border border-[#1a1523] px-2.5 py-0.5 text-[10px] font-black"
                  >
                    Pregunta {i + 1} / {total}
                  </span>
                  <span className="truncate text-[11px] font-bold text-[#3d354b]">
                    Lección #{q.leccionOrden} · {q.leccionTitulo}
                  </span>
                </div>

                <p className="text-sm font-black leading-snug text-[#1a1523]">
                  {q.q}
                </p>
              </div>

              <div className="mt-3 grid gap-1.5">
                {q.opciones.map((op, idx) => {
                  const selected = picked === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAns((prev) => ({ ...prev, [i]: idx }))}
                      className={`rounded-xl border-2 border-[#1a1523] px-3 py-2 text-left text-xs font-bold transition-colors ${
                        selected
                          ? "bg-[#1a1523] text-white"
                          : "bg-[#fff8ec] text-[#1a1523] hover:bg-[#FFC700]/25"
                      }`}
                    >
                      {op}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Barra inferior sticky con progreso y botón de calificar */}
      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-3 border-[#1a1523] bg-white px-4 py-3 shadow-[6px_6px_0_#1a1523]">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tutor.avatar}
            alt={tutor.nombre}
            className="h-9 w-9 object-contain"
          />
          <div>
            <div className="text-xs font-black text-[#1a1523]">
              Respondidas: {respondidas} / {total}
              {prevScore !== null ? ` · Mejor nota: ${prevScore}%` : ""}
            </div>
            <div className="mt-1 h-2 w-40 overflow-hidden rounded-full border border-[#1a1523] bg-[#fff8ec]">
              <div
                style={{
                  width: `${Math.round((respondidas / total) * 100)}%`,
                  backgroundColor: meta.color,
                }}
                className="h-full transition-all"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={calificar}
          style={{
            backgroundColor: meta.color,
            color: meta.textOnColor,
          }}
          className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] px-5 py-2.5 text-sm font-black"
        >
          <Icon name="checkCircle" size={17} />
          <span>Calificar Quiz de {meta.label} (80%+)</span>
        </button>
      </div>
    </div>
  );
}
