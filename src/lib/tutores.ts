import type { CursoSlug } from "./store";
import type { Leccion } from "@/data/cursos";

export type TutorId =
  | "bloqui"
  | "blady"
  | "rocket"
  | "baggy"
  | "blilie"
  | "beny"
  | "buba";

export type ActorId = TutorId;

export type TutorPose =
  | "idle"
  | "wave"
  | "walk"
  | "cheer"
  | "celebrate"
  | "think";

export type Tutor = {
  nombre: string;
  color: string;
  rol: string;
  avatar: string;
  poses: Record<TutorPose, string>;
};

export const PERSONAJES: Record<TutorId, Tutor> = {
  buba: {
    nombre: "Buba",
    color: "#c2410c",
    rol: "Tutor de HTML",
    avatar: "/blokis/web/poses/buba/obrero_pose2.png",
    poses: {
      idle: "/blokis/web/poses/buba/obrero_pose1.png",
      wave: "/blokis/web/poses/buba/obrero_pose2.png",
      walk: "/blokis/web/poses/buba/obrero_pose4.png",
      cheer: "/blokis/web/poses/buba/obrero_pose3.png",
      celebrate: "/blokis/web/poses/buba/obrero_pose5.png",
      think: "/blokis/web/poses/buba/obrero_pose1.png",
    },
  },
  beny: {
    nombre: "Beny",
    color: "#1d4ed8",
    rol: "Tutor de CSS",
    avatar: "/blokis/web/poses/beny/beny_pose2.png",
    poses: {
      idle: "/blokis/web/poses/beny/beny_pose1.png",
      wave: "/blokis/web/poses/beny/beny_pose2.png",
      walk: "/blokis/web/poses/beny/beny_pose3.png",
      cheer: "/blokis/web/poses/beny/beny_pose4.png",
      celebrate: "/blokis/web/poses/beny/beny_pose5.png",
      think: "/blokis/web/poses/beny/beny_pose6.png",
    },
  },
  bloqui: {
    nombre: "Bloqui",
    color: "#a16207",
    rol: "Tutor de JavaScript",
    avatar: "/blokis/web/poses/bloqui/bloqui_pose2.png",
    poses: {
      idle: "/blokis/web/poses/bloqui/bloqui_pose1.png",
      wave: "/blokis/web/poses/bloqui/bloqui_pose2.png",
      walk: "/blokis/web/poses/bloqui/bloqui_pose3.png",
      cheer: "/blokis/web/poses/bloqui/bloqui_pose4.png",
      celebrate: "/blokis/web/poses/bloqui/bloqui_pose5.png",
      think: "/blokis/web/poses/bloqui/bloqui_pose6.png",
    },
  },
  rocket: {
    nombre: "Rocket",
    color: "#c2410c",
    rol: "Jefe final (Boss)",
    avatar: "/blokis/web/poses/rocky/rocky_r01_c02.png",
    poses: {
      idle: "/blokis/web/poses/rocky/rocky_r01_c01.png",
      wave: "/blokis/web/poses/rocky/rocky_r01_c02.png",
      walk: "/blokis/web/poses/rocky/rocky_r01_c03.png",
      cheer: "/blokis/web/poses/rocky/rocky_r02_c01.png",
      celebrate: "/blokis/web/poses/rocky/rocky_r02_c02.png",
      think: "/blokis/web/poses/rocky/rocky_r02_c03.png",
    },
  },
  blady: {
    nombre: "Blady",
    color: "#15803d",
    rol: "Lab y Playground",
    avatar: "/blokis/web/poses/blady/blady_pose2.png",
    poses: {
      idle: "/blokis/web/poses/blady/blady_pose1.png",
      wave: "/blokis/web/poses/blady/blady_pose2.png",
      walk: "/blokis/web/poses/blady/blady_pose3.png",
      cheer: "/blokis/web/poses/blady/blady_pose4.png",
      celebrate: "/blokis/web/poses/blady/blady_pose5.png",
      think: "/blokis/web/poses/blady/blady_pose6.png",
    },
  },
  blilie: {
    nombre: "Blilie",
    color: "#be185d",
    rol: "Guía de Misión",
    avatar: "/blokis/web/poses/bililie/bililie_pose2.png",
    poses: {
      idle: "/blokis/web/poses/bililie/bililie_pose1.png",
      wave: "/blokis/web/poses/bililie/bililie_pose2.png",
      walk: "/blokis/web/poses/bililie/bililie_pose3.png",
      cheer: "/blokis/web/poses/bililie/bililie_pose4.png",
      celebrate: "/blokis/web/poses/bililie/bililie_pose5.png",
      think: "/blokis/web/poses/bililie/bililie_pose6.png",
    },
  },
  baggy: {
    nombre: "Baggy",
    color: "#6d28d9",
    rol: "Guía de Misión",
    avatar: "/blokis/web/poses/baggy/baggy_pose2.png",
    poses: {
      idle: "/blokis/web/poses/baggy/baggy_pose1.png",
      wave: "/blokis/web/poses/baggy/baggy_pose2.png",
      walk: "/blokis/web/poses/baggy/baggy_pose3.png",
      cheer: "/blokis/web/poses/baggy/baggy_pose4.png",
      celebrate: "/blokis/web/poses/baggy/obrero_pose5.png".replace("obrero", "baggy"),
      think: "/blokis/web/poses/baggy/baggy_pose6.png",
    },
  },
};

export const TUTORES: Record<TutorId, Tutor> = PERSONAJES;

export function getCharacterPose(
  who: ActorId,
  pose: TutorPose = "wave",
): string {
  return (
    PERSONAJES[who]?.poses[pose] ??
    PERSONAJES[who]?.avatar ??
    "/blokis/bloqui/bloqui_pose1.png"
  );
}

export const TUTOR_POR_CURSO: Record<CursoSlug, TutorId> = {
  html: "buba",
  css: "beny",
  js: "bloqui",
};

export const TUTOR_BOSS: TutorId = "rocket";
export const TUTOR_LAB: TutorId = "blady";
export const TUTORES_MISION: readonly [TutorId, TutorId] = ["blilie", "baggy"];

export function tutorDeMision(seed?: string): TutorId {
  if (!seed) return "blilie";
  const num = seed.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return num % 2 === 0 ? "blilie" : "baggy";
}

const NOMBRE_CURSO: Record<CursoSlug, string> = {
  html: "HTML",
  css: "CSS",
  js: "JavaScript",
};

export function tutorDelCurso(curso: CursoSlug): TutorId {
  return TUTOR_POR_CURSO[curso];
}

export function textoIntro(l: Leccion): string {
  if (l.tutor?.intro) return l.tutor.intro;
  const t = TUTORES[TUTOR_POR_CURSO[l.curso]];
  return `¡Hola! Soy ${t.nombre}, tu guía de ${NOMBRE_CURSO[l.curso]}. Hoy toca «${l.titulo}». Lee los pasos, mira el ejemplo y luego constrúyelo tú.`;
}

export function textoPista(l: Leccion): string {
  if (l.tutor?.pista) return l.tutor.pista;
  return (
    l.pistas[0] ??
    "Prueba tu proyecto con el botón Probar antes de avanzar."
  );
}

export function textoBoss(l: Leccion): string {
  if (l.tutor?.boss) return l.tutor.boss;
  return `¡Último reto de ${NOMBRE_CURSO[l.curso]}! Revisa los objetivos, usa tu imagen o video y pulsa Publicar. ¡Vas a lograrlo!`;
}
