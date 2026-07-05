"use client";

/**
 * Camera aperture drawn from six rotated blades. `openness` 0 → blades
 * closed, 1 → iris fully open. Animates smoothly between the two states.
 */
export default function ApertureMark({
  size = 28,
  openness = 0.55,
  className = "",
  stroke = "currentColor",
}: {
  size?: number;
  openness?: number;
  className?: string;
  stroke?: string;
}) {
  const blades = 6;
  const r = 46;
  // Each blade is a chord line rotated around the center; opening the iris
  // pulls the chord outward from the middle.
  const offset = 14 + openness * 26;

  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="0"
        cy="0"
        r={r}
        fill="none"
        stroke={stroke}
        strokeWidth="4.5"
        opacity="0.9"
      />
      <g>
        {Array.from({ length: blades }).map((_, i) => {
          const angle = (i * 360) / blades;
          const chord = Math.sqrt(Math.max(0, r * r - offset * offset));
          return (
            <line
              key={i}
              x1={-chord}
              y1={offset}
              x2={chord * 0.72}
              y2={offset}
              stroke={stroke}
              strokeWidth="3.4"
              strokeLinecap="round"
              transform={`rotate(${angle})`}
              style={{ transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          );
        })}
      </g>
    </svg>
  );
}
