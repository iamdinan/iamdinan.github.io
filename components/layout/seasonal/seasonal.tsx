import type { CSSProperties } from "react";
import { season, type Season } from "@/lib/seasonal";
import { christmas } from "./christmas";
import { round, type SeasonDesign } from "./design";
import { halloween } from "./halloween";
import { newYear } from "./new-year";
import styles from "./seasonal.module.css";

const designs: Record<Exclude<Season, "none">, SeasonDesign> = {
  christmas,
  "new-year": newYear,
  halloween,
};

// Fixed seed, so every build places the items the same way.
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function itemStyle(
  { colors, size, opacity, tilt }: SeasonDesign["falling"],
  i: number,
) {
  const between = ([min, max]: [number, number], seed: number) =>
    round(min + random(i + seed) * (max - min));
  const duration = between([8, 18], 1);

  return {
    "--x": `${between([0, 100], 101)}%`,
    "--size": `${between(size, 201)}px`,
    "--opacity": between(opacity, 301),
    "--duration": `${duration}s`,
    // Negative, so items are already falling when the page opens.
    "--delay": `${round(-random(i + 401) * duration)}s`,
    "--drift": `${Math.round((random(i + 501) - 0.5) * 120)}px`,
    ...(colors && {
      color: colors[Math.floor(random(i + 701) * colors.length)],
    }),
    ...(tilt && {
      "--tilt": `${Math.round((random(i + 601) - 0.5) * 2 * tilt)}deg`,
    }),
  } as CSSProperties;
}

/** Falling items and a hanging decoration. Chosen in `lib/seasonal.ts`. */
export function Seasonal() {
  if (season === "none") return null;
  const { falling, corner } = designs[season];

  return (
    <div aria-hidden>
      {/* The shape is drawn once here, then reused by every falling item. */}
      <svg className="absolute size-0">
        <symbol id="falling-shape" viewBox="0 0 24 24">
          {falling.shape}
        </symbol>
      </svg>
      <div className={styles.sky}>
        {Array.from({ length: falling.count }, (_, i) => (
          <svg key={i} className={styles.item} style={itemStyle(falling, i)}>
            <use href="#falling-shape" />
          </svg>
        ))}
      </div>
      <svg className={styles.corner} viewBox="0 0 120 135">
        {corner}
      </svg>
    </div>
  );
}
