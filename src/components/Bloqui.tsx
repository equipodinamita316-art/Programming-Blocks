"use client";

export function Bloqui({
  mood = "happy",
  size = 64,
  color = "#EAB816",
}: {
  mood?: "happy" | "think" | "wow" | "sleep";
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="shrink-0 select-none"
      role="img"
      aria-label={`Bloqui ${mood}`}
    >
      {/* Círculo exterior grueso oscuro */}
      <circle cx="50" cy="50" r="48" fill="#100D26" />
      {/* Cara circular del color elegido */}
      <circle cx="50" cy="50" r="36.5" fill={color} />
      {/* Ojo izquierdo y ojo derecho integrados al borde */}
      <circle cx="20.5" cy="50" r="14.5" fill="#100D26" />
      <circle cx="79.5" cy="50" r="14.5" fill="#100D26" />
      {/* Brillos blancos de los ojos */}
      <path
        d="M 11.5 49.5 C 11.5 42.5 15.5 39.5 20.5 39.5 C 21.8 39.5 22.5 40.3 22.5 41.6 L 22.5 49.2 C 22.5 50.4 21.7 51.2 20.5 51.2 L 13.2 51.2 C 12.1 51.2 11.5 50.5 11.5 49.5 Z"
        fill="#EFEFEF"
      />
      <path
        d="M 68.5 49.5 C 68.5 42.5 72.5 39.5 78.5 39.5 C 79.8 39.5 80.5 40.3 80.5 41.6 L 80.5 49.2 C 80.5 50.4 79.7 51.2 78.5 51.2 L 70.2 51.2 C 69.1 51.2 68.5 50.5 68.5 49.5 Z"
        fill="#EFEFEF"
      />
      {/* Sonrisa central */}
      <path
        d="M 41 62.5 Q 50 71 59 62.5"
        fill="none"
        stroke="#100D26"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Destello curvo inferior derecho en el aro oscuro */}
      <path
        d="M 92 58 A 42.5 42.5 0 0 1 66 89.5"
        fill="none"
        stroke="#3F3268"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
