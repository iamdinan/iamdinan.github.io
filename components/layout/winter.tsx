import type { CSSProperties } from "react";
import { showWinter } from "@/lib/seasonal";
import styles from "./winter.module.css";

const flakeCount = 60;

// Fixed seed, so every build renders the same flakes.
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// One decimal is plenty, and keeps the page's HTML small.
const round = (n: number) => Math.round(n * 10) / 10;

const flakes = Array.from({ length: flakeCount }, (_, i) => {
  const duration = round(8 + random(i + 1) * 10);
  return {
    "--x": `${round(random(i + 101) * 100)}%`,
    "--size": `${round(2 + random(i + 201) * 4)}px`,
    "--opacity": round(0.35 + random(i + 301) * 0.5),
    "--duration": `${duration}s`,
    // Negative, so the snow is already falling when the page opens.
    "--delay": `${round(-random(i + 401) * duration)}s`,
    "--drift": `${Math.round((random(i + 501) - 0.5) * 120)}px`,
  } as CSSProperties;
});

/** A point on a circle around the wreath's centre, at `degrees` and `radius`. */
function onRing(degrees: number, radius: number) {
  const rad = (degrees * Math.PI) / 180;
  return [round(60 + Math.cos(rad) * radius), round(82 + Math.sin(rad) * radius)];
}

// Wreath leaves: overlapping ellipses in three rings around the centre.
const leaves = [20, 27, 34].flatMap((radius, ring) =>
  Array.from({ length: 18 }, (_, i) => {
    const angle = ((i + ring / 3) / 18) * 360;
    const [x, y] = onRing(angle, radius);
    return {
      x,
      y,
      angle: Math.round(angle + 90 + (ring - 1) * 25),
      fill: ["#1f5f2e", "#2e7d3a", "#3f9a4a"][(i + ring) % 3],
    };
  }),
);

// Clusters of three berries around the ring.
const berries = [30, 100, 160, 215, 330].flatMap((angle) => {
  const [x, y] = onRing(angle, 27);
  return [
    [x, y],
    [x + 4, y + 2],
    [x + 1, y + 5],
  ];
});

/** Falling snow and a wreath in the top-right margin. Toggled in `lib/seasonal.ts`. */
export function Winter() {
  if (!showWinter) return null;

  return (
    <div aria-hidden>
      <div className={styles.snow}>
        {flakes.map((style, i) => (
          <span key={i} className={styles.flake} style={style} />
        ))}
      </div>
      <svg className={styles.wreath} viewBox="0 0 120 135">
        {/* Ribbon it hangs from */}
        <path d="M60 0 V44" stroke="#c62828" strokeWidth="4" />
        {leaves.map(({ x, y, angle, fill }, i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="9"
            ry="4.5"
            fill={fill}
            transform={`rotate(${angle} ${x} ${y})`}
          />
        ))}
        {berries.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" fill="#d62828" />
        ))}
        {/* Bow */}
        <path d="M60 116 L42 106 Q38 116 42 126 Z" fill="#d62828" />
        <path d="M60 116 L78 106 Q82 116 78 126 Z" fill="#d62828" />
        <path d="M58 118 L52 134 L57 132 L60 120 Z" fill="#b71c1c" />
        <path d="M62 118 L68 134 L63 132 L60 120 Z" fill="#b71c1c" />
        <circle cx="60" cy="116" r="5" fill="#b71c1c" />
      </svg>
    </div>
  );
}
