import type { CSSProperties } from "react";
import styles from "./stars.module.css";

/** How many there are. Phones show a third of them. */
const count = 42;
const colors = ["white", "white", "#cdd8ff", "#ffe6c2"];

// Fixed seed, so every build places the stars the same way.
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/** One decimal is plenty, and keeps the page's HTML small. */
const round = (n: number) => Math.round(n * 10) / 10;

function starStyle(i: number) {
  const between = (min: number, max: number, seed: number, skew = 1) =>
    round(min + random(i + seed) ** skew * (max - min));
  const duration = between(4, 9, 1);

  return {
    // Each star gets its own strip of the page, to avoid clumps.
    "--x": `${round(((i + random(i + 101)) / count) * 100)}%`,
    "--y": `${between(0, 100, 801)}%`,
    // Skewed, so small stars are more common than large ones.
    "--size": `${between(5, 18, 201, 3)}px`,
    "--opacity": between(0.4, 0.9, 301),
    "--duration": `${duration}s`,
    // Negative, so stars are already twinkling when the page opens.
    "--delay": `${round(-random(i + 401) * duration)}s`,
    "--drift": `${Math.round((random(i + 501) - 0.5) * 10)}px`,
    color: colors[Math.floor(random(i + 701) * colors.length)],
  } as CSSProperties;
}

/** A sparse night sky: nearly still stars that slowly dim and brighten. */
export function Stars() {
  return (
    <div aria-hidden>
      {/* The shape is drawn once here, then reused by every star. */}
      <svg className="absolute size-0">
        <symbol id="star-shape" viewBox="0 0 24 24">
          {/* Four thin points around a round core, so the smallest ones read as dots. */}
          <g fill="currentColor">
            <path d="M12 0Q12.8 11.2 24 12Q12.8 12.8 12 24Q11.2 12.8 0 12Q11.2 11.2 12 0Z" />
            <circle cx="12" cy="12" r="4" />
          </g>
        </symbol>
      </svg>
      <div className={styles.sky}>
        {Array.from({ length: count }, (_, i) => (
          <svg key={i} className={styles.star} style={starStyle(i)}>
            <use href="#star-shape" />
          </svg>
        ))}
      </div>
    </div>
  );
}
