"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { PERSONAJES, type TutorId } from "@/lib/tutores";

const HERO_CHARACTERS: {
  id: TutorId;
  src: string;
  left: string;
  top: string;
  width: string;
  height: string;
  delayMs: number;
  floatDelayMs: number;
  badge: string;
  badgeColor: string;
  badgeText: string;
}[] = [
  {
    id: "rocket",
    src: "/blokis/web/hero/rocket.png",
    left: "0%",
    top: "73.131%",
    width: "11.229%",
    height: "26.869%",
    delayMs: 440,
    floatDelayMs: 900,
    badge: "Rocket · Boss",
    badgeColor: "#EF4444",
    badgeText: "#ffffff",
  },
  {
    id: "bloqui",
    src: "/blokis/web/hero/bloqui.png",
    left: "13.078%",
    top: "63.164%",
    width: "14.179%",
    height: "29.144%",
    delayMs: 340,
    floatDelayMs: 600,
    badge: "Bloqui · JS",
    badgeColor: "#FFC700",
    badgeText: "#1a1523",
  },
  {
    id: "blady",
    src: "/blokis/web/hero/blady.png",
    left: "29.106%",
    top: "57.313%",
    width: "9.863%",
    height: "30.336%",
    delayMs: 250,
    floatDelayMs: 300,
    badge: "Blady · Lab",
    badgeColor: "#34D399",
    badgeText: "#1a1523",
  },
  {
    id: "blilie",
    src: "/blokis/web/hero/blilie.png",
    left: "40.819%",
    top: "55.255%",
    width: "15.5%",
    height: "30.878%",
    delayMs: 160,
    floatDelayMs: 0,
    badge: "Blilie · Misión",
    badgeColor: "#F472B6",
    badgeText: "#1a1523",
  },
  {
    id: "beny",
    src: "/blokis/web/hero/beny.png",
    left: "58.168%",
    top: "57.205%",
    width: "14.091%",
    height: "30.444%",
    delayMs: 250,
    floatDelayMs: 450,
    badge: "Beny · CSS",
    badgeColor: "#2563EB",
    badgeText: "#ffffff",
  },
  {
    id: "baggy",
    src: "/blokis/web/hero/baggy.png",
    left: "74.108%",
    top: "63.164%",
    width: "12.99%",
    height: "29.144%",
    delayMs: 340,
    floatDelayMs: 750,
    badge: "Baggy · Misión",
    badgeColor: "#A855F7",
    badgeText: "#ffffff",
  },
  {
    id: "buba",
    src: "/blokis/web/hero/buba.png",
    left: "88.948%",
    top: "73.131%",
    width: "11.052%",
    height: "26.869%",
    delayMs: 440,
    floatDelayMs: 1050,
    badge: "Buba · HTML",
    badgeColor: "#FF6B35",
    badgeText: "#1a1523",
  },
];

const CURSOS_INTRO: {
  slug: "html" | "css" | "js";
  titulo: string;
  color: string;
  textOnColor: string;
  tutorId: TutorId;
  resumen: string;
  href: string;
}[] = [
  {
    slug: "html",
    titulo: "HTML",
    color: "#FF6B35",
    textOnColor: "#1a1523",
    tutorId: "buba",
    resumen: "Construye la estructura: títulos, imágenes, listas y formularios.",
    href: "/aprender/html/html-1",
  },
  {
    slug: "css",
    titulo: "CSS",
    color: "#2563EB",
    textOnColor: "#ffffff",
    tutorId: "beny",
    resumen: "Diseña con color, tipografía, Flexbox, Grid y animaciones.",
    href: "/dashboard",
  },
  {
    slug: "js",
    titulo: "JavaScript",
    color: "#FFC700",
    textOnColor: "#1a1523",
    tutorId: "bloqui",
    resumen: "Dale vida con eventos, lógica interactiva y memoria.",
    href: "/dashboard",
  },
];

export default function Home() {
  const introRef = useRef<HTMLElement | null>(null);
  const [introVisible, setIntroVisible] = useState(false);
  const [activeChar, setActiveChar] = useState<TutorId | null>(null);

  useEffect(() => {
    const node = introRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIntroVisible(true);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollToIntro = () => {
    setIntroVisible(true);
    introRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* PANTALLA 1: Fondo crema limpio + Logo y personajes animados + Scroll cue */}
      <section
        aria-label="Bienvenida a BlockWeb"
        className="relative flex min-h-[calc(100svh-84px)] flex-col items-center justify-between py-6 sm:py-10"
      >
        <div aria-hidden className="h-2 sm:h-4" />

        {/* Escenario central animado con las proporciones exactas de logopr.png (2271 x 923) */}
        <div className="w-full max-w-5xl px-1 sm:px-4">
          <div className="relative mx-auto aspect-[2271/923] w-full select-none">
            {/* Palabra BLOCKWEB con animación de entrada elástica */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blokis/web/hero/title.png"
              alt="BLOCKWEB"
              draggable={false}
              style={{
                left: "7.089%",
                top: "0%",
                width: "85.865%",
                height: "28.061%",
              }}
              className="animate-bw-logo pointer-events-none absolute object-contain"
            />

            {/* Los 7 personajes saliendo en onda elástica desde sus posiciones exactas */}
            {HERO_CHARACTERS.map((ch) => {
              const isSelected = activeChar === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChar(isSelected ? null : ch.id)}
                  onMouseEnter={() => setActiveChar(ch.id)}
                  onMouseLeave={() => setActiveChar(null)}
                  aria-label={ch.badge}
                  style={{
                    left: ch.left,
                    top: ch.top,
                    width: ch.width,
                    height: ch.height,
                    animationDelay: `${ch.delayMs}ms`,
                  }}
                  className="animate-bw-char group absolute cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
                >
                  <span
                    style={{ animationDelay: `${ch.floatDelayMs}ms` }}
                    className="animate-bw-float block h-full w-full transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-105"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ch.src}
                      alt={ch.badge}
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  </span>

                  {/* Etiqueta flotante solo al pasar el cursor o tocar un personaje */}
                  <span
                    style={{
                      backgroundColor: ch.badgeColor,
                      color: ch.badgeText,
                    }}
                    className={`pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 rounded-full border-2 border-[#1a1523] px-2.5 py-0.5 font-display text-[11px] font-black whitespace-nowrap shadow-[2px_2px_0_#1a1523] transition-all duration-150 sm:text-xs ${
                      isSelected
                        ? "translate-y-0 scale-100 opacity-100"
                        : "translate-y-1 scale-95 opacity-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  >
                    {ch.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Botón / indicador animado de Scroll hacia abajo */}
        <div
          style={{ animationDelay: "720ms" }}
          className="animate-bw-fade-up flex flex-col items-center gap-2 pb-2"
        >
          <button
            type="button"
            onClick={scrollToIntro}
            className="brutal-btn group inline-flex items-center gap-2.5 rounded-full border-3 border-[#1a1523] bg-white px-5 py-2.5 font-display text-sm font-black text-[#1a1523] sm:text-base"
          >
            <span>Descubre qué es BlockWeb</span>
            <span className="animate-bw-scroll-cue inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1a1523] bg-[#FFC700] text-[#1a1523]">
              <Icon name="arrowRight" size={14} className="rotate-90" />
            </span>
          </button>
        </div>
      </section>

      {/* PANTALLA 2: Pequeña introducción revelada con animación al hacer scroll */}
      <section
        id="intro"
        ref={introRef}
        aria-label="Introducción a BlockWeb"
        className="scroll-mt-20 pt-6 pb-16 sm:pt-10 sm:pb-24"
      >
        {/* Tarjeta principal de introducción (concisa, visual y directa) */}
        <div
          className={`rounded-3xl border-4 border-[#1a1523] bg-white p-6 shadow-[6px_6px_0_#1a1523] transition-all duration-700 ease-out sm:p-10 ${
            introVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#1a1523] bg-[#FFC700] px-3.5 py-1 text-xs font-black tracking-wide uppercase">
                <Icon name="blocks" size={14} /> Aprende creando de verdad
              </div>

              <h1 className="font-display text-3xl leading-[1.08] font-black tracking-tight text-[#1a1523] sm:text-5xl">
                Programa páginas web reales encajando bloques.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed font-medium text-[#3d354b] sm:text-lg">
                En <strong>BlockWeb</strong> aprendes <strong>HTML, CSS y JavaScript</strong> paso a
                paso como en un juego: armas bloques estilo Scratch, ves el código real al
                instante y publicas tus propias páginas con certificado verificable.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/dashboard"
                  className="brutal-btn inline-flex items-center gap-2.5 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-6 py-3.5 font-display text-lg font-black text-[#1a1523]"
                >
                  <Icon name="rocket" size={20} /> Empezar a aprender
                </Link>
                <Link
                  href="/playground"
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] px-5 py-3.5 font-display text-lg font-extrabold text-[#1a1523]"
                >
                  <Icon name="blocks" size={20} /> Probar Playground
                </Link>
              </div>
            </div>

            {/* Mini demostración visual rápida: 3 bloques -> tu web */}
            <div className="rounded-2xl border-3 border-[#1a1523] bg-[#fff8ec] p-4 shadow-[4px_4px_0_#1a1523] sm:p-5">
              <div className="mb-3 flex items-center justify-between border-b-2 border-[#1a1523]/15 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full border-2 border-[#1a1523] bg-[#EF4444]" />
                  <span className="h-3 w-3 rounded-full border-2 border-[#1a1523] bg-[#FFC700]" />
                  <span className="h-3 w-3 rounded-full border-2 border-[#1a1523] bg-[#22C55E]" />
                </div>
                <span className="font-mono text-xs font-bold text-[#3d354b]">
                  bloques → web en vivo
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs font-bold sm:text-sm">
                <div className="flex items-center gap-2 rounded-xl border-2 border-[#1a1523] bg-[#FF6B35] px-3 py-2 text-[#1a1523] shadow-[2px_2px_0_#1a1523]">
                  <Icon name="html" size={15} />
                  <span>título_h1 [ &quot;Mi primera web&quot; ]</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border-2 border-[#1a1523] bg-[#2563EB] px-3 py-2 text-white shadow-[2px_2px_0_#1a1523]">
                  <Icon name="css" size={15} />
                  <span>color_fondo [ &quot;#fff8ec&quot; ]</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border-2 border-[#1a1523] bg-[#FFC700] px-3 py-2 text-[#1a1523] shadow-[2px_2px_0_#1a1523]">
                  <Icon name="js" size={15} />
                  <span>al_hacer_clic [ celebrar() ]</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border-2 border-[#1a1523] bg-white px-3.5 py-2.5">
                <div>
                  <div className="text-[10px] font-black tracking-wider text-[#3d354b] uppercase">
                    Resultado instantáneo
                  </div>
                  <div className="font-display text-base font-black text-[#1a1523]">
                    Mi primera web lista para publicar
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1a1523] bg-[#A7F3D0] px-2.5 py-1 text-xs font-black text-[#1a1523]">
                  <Icon name="check" size={13} /> En vivo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Las 3 rutas con su tutor asignado (revelación escalonada al bajar) */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {CURSOS_INTRO.map((c, idx) => {
            const tutor = PERSONAJES[c.tutorId];
            return (
              <Link
                key={c.slug}
                href={c.href}
                style={{ transitionDelay: `${150 + idx * 110}ms` }}
                className={`brutal-card group flex flex-col justify-between rounded-3xl border-3 border-[#1a1523] bg-white p-5 transition-all duration-700 ease-out ${
                  introVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      style={{ backgroundColor: c.color, color: c.textOnColor }}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3 py-1 font-display text-base font-black shadow-[2px_2px_0_#1a1523]"
                    >
                      <Icon name={c.slug} size={16} /> {c.titulo}
                    </span>
                    <span className="rounded-full border-2 border-[#1a1523] bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black text-[#1a1523]">
                      Tutor: {tutor.nombre}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tutor.poses.wave}
                      alt={tutor.nombre}
                      className="h-16 w-16 shrink-0 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <p className="text-sm leading-snug font-medium text-[#3d354b]">
                      {c.resumen}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t-2 border-[#1a1523]/10 pt-3 font-display text-sm font-black text-[#1a1523]">
                  <span>10 lecciones prácticas</span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                    Explorar <Icon name="arrowRight" size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Franja compacta del resto del equipo: Misión (Blilie y Baggy), Lab (Blady) y Boss (Rocket) */}
        <div
          style={{ transitionDelay: "500ms" }}
          className={`mt-6 grid gap-4 transition-all duration-700 ease-out sm:grid-cols-3 ${
            introVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-[#FDF2F8] p-3.5 shadow-[3px_3px_0_#1a1523]">
            <div className="flex -space-x-2 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAJES.blilie.poses.cheer}
                alt="Blilie"
                className="h-11 w-11 object-contain"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAJES.baggy.poses.cheer}
                alt="Baggy"
                className="h-11 w-11 object-contain"
              />
            </div>
            <div>
              <div className="font-display text-sm font-black text-[#1a1523]">
                Misiones con Blilie y Baggy
              </div>
              <p className="text-xs font-medium text-[#3d354b]">
                Objetivos claros paso a paso en cada lección.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-[#ECFDF5] p-3.5 shadow-[3px_3px_0_#1a1523]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PERSONAJES.blady.poses.wave}
              alt="Blady"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div>
              <div className="font-display text-sm font-black text-[#1a1523]">
                Lab y Playground con Blady
              </div>
              <p className="text-xs font-medium text-[#3d354b]">
                Experimenta con bloques y código en tiempo real.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-[#FEF2F2] p-3.5 shadow-[3px_3px_0_#1a1523]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PERSONAJES.rocket.poses.celebrate}
              alt="Rocket"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div>
              <div className="font-display text-sm font-black text-[#1a1523]">
                Retos Boss con Rocket
              </div>
              <p className="text-xs font-medium text-[#3d354b]">
                Repara código roto y gana tu certificado con QR.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
