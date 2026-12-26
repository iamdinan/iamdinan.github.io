import type { SeasonDesign } from "./design";

/** A sparse night sky: nearly still stars that slowly dim and brighten. */
export const stars: SeasonDesign = {
  items: {
    motion: "twinkle",
    // Four thin points around a round core, so the smallest ones read as dots.
    shape: (
      <g fill="currentColor">
        <path d="M12 0Q12.8 11.2 24 12Q12.8 12.8 12 24Q11.2 12.8 0 12Q11.2 11.2 12 0Z" />
        <circle cx="12" cy="12" r="4" />
      </g>
    ),
    colors: ["white", "white", "#cdd8ff", "#ffe6c2"],
    count: 42,
    size: [5, 18],
    opacity: [0.4, 0.9],
  },
};
