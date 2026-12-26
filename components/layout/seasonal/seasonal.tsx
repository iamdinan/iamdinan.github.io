import type { CSSProperties } from "react";
import { season, type Season } from "@/lib/seasonal";
import { christmas } from "./christmas";
import { round, type Motion, type Range, type SeasonDesign } from "./design";
import { halloween } from "./halloween";
import { newYear } from "./new-year";
import styles from "./seasonal.module.css";
import { stars } from "./stars";

const designs: Record<Exclude<Season, "none">, SeasonDesign> = {
  christmas,
  "new-year": newYear,
  halloween,
  stars,
};

type MotionSettings = {
  /** Seconds for one fall, or one fade. */
  duration: Range;
  /** Pixels items can stray sideways, from end to end. */
  drift: number;
  /** Above 1, small sizes are more common than large ones. */
  sizeSkew: number;
};

const motions: Record<Motion, MotionSettings> = {
  fall: { duration: [8, 18], drift: 120, sizeSkew: 1 },
  twinkle: { duration: [4, 9], drift: 10, sizeSkew: 3 },
};

// Fixed seed, so every build places the items the same way.
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function itemStyle(
  { motion, colors, count, size, opacity, tilt }: SeasonDesign["items"],
  i: number,
) {
  const { duration: seconds, drift, sizeSkew } = motions[motion];
  const between = ([min, max]: Range, seed: number, skew = 1) =>
    round(min + random(i + seed) ** skew * (max - min));
  const duration = between(seconds, 1);

  // Twinkling items stay put, so each gets its own strip of the page to avoid clumps.
  const twinkles = motion === "twinkle";
  const left = twinkles
    ? round(((i + random(i + 101)) / count) * 100)
    : between([0, 100], 101);

  return {
    "--x": `${left}%`,
    ...(twinkles && { "--y": `${between([0, 100], 801)}%` }),
    "--size": `${between(size, 201, sizeSkew)}px`,
    "--opacity": between(opacity, 301),
    "--duration": `${duration}s`,
    // Negative, so items are already moving when the page opens.
    "--delay": `${round(-random(i + 401) * duration)}s`,
    "--drift": `${Math.round((random(i + 501) - 0.5) * drift)}px`,
    ...(colors && {
      color: colors[Math.floor(random(i + 701) * colors.length)],
    }),
    ...(tilt && { "--tilt": `${between([-tilt, tilt], 601)}deg` }),
  } as CSSProperties;
}

/** Small moving items and a hanging decoration. Chosen in `lib/seasonal.ts`. */
export function Seasonal() {
  if (season === "none") return null;
  const { items, corner } = designs[season];

  return (
    <div aria-hidden>
      {/* The shape is drawn once here, then reused by every item. */}
      <svg className="absolute size-0">
        <symbol id="season-shape" viewBox="0 0 24 24">
          {items.shape}
        </symbol>
      </svg>
      <div className={`${styles.sky} ${styles[items.motion]}`}>
        {Array.from({ length: items.count }, (_, i) => (
          <svg key={i} className={styles.item} style={itemStyle(items, i)}>
            <use href="#season-shape" />
          </svg>
        ))}
      </div>
      {corner && (
        <svg className={styles.corner} viewBox="0 0 120 135">
          {corner}
        </svg>
      )}
    </div>
  );
}
