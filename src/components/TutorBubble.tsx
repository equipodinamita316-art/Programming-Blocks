"use client";

import {
  getCharacterPose,
  PERSONAJES,
  type ActorId,
  type TutorPose,
} from "@/lib/tutores";

export function TutorBubble({
  who,
  label,
  text,
  pose,
  className = "",
}: {
  who: ActorId;
  label: string;
  text: string;
  pose?: TutorPose;
  className?: string;
}) {
  const t = PERSONAJES[who];
  const resolvedPose: TutorPose =
    pose ??
    (label.toLowerCase().includes("pista")
      ? "think"
      : label.toLowerCase().includes("boss")
        ? "cheer"
        : "wave");
  const avatarSrc = getCharacterPose(who, resolvedPose);

  return (
    <div className={`flex items-end gap-3 ${className}`} role="note">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarSrc}
        alt={`${t.nombre} (${t.rol})`}
        width={72}
        height={72}
        draggable={false}
        className="h-[72px] w-[72px] shrink-0 select-none object-contain"
      />
      <div className="relative flex-1 rounded-2xl bg-[#fff8ec] px-4 py-2.5">
        <span
          aria-hidden
          className="absolute -left-[6px] bottom-4 h-3.5 w-3.5 rotate-45 bg-[#fff8ec]"
        />
        <p
          className="text-xs font-extrabold uppercase tracking-wide"
          style={{ color: t.color }}
        >
          {t.nombre} · {label}
        </p>
        <p className="mt-0.5 text-sm font-medium leading-snug text-[#1a1523]">
          {text}
        </p>
      </div>
    </div>
  );
}
