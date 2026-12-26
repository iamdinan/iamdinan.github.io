import type { ReactNode } from "react";

export type Range = [min: number, max: number];

/** Fall down the page, or twinkle nearly in place behind the text. */
export type Motion = "fall" | "twinkle";

/** What a season supplies. The movement is shared, in `seasonal.tsx`. */
export type SeasonDesign = {
  /** Small shapes spread across the page. */
  items: {
    motion: Motion;
    /** SVG shapes drawn in a 24x24 box. */
    shape: ReactNode;
    /** Colours shared out between items, for shapes filled with `currentColor`. */
    colors?: string[];
    /** How many there are. Phones show a third of them. */
    count: number;
    /** Width in pixels. */
    size: Range;
    opacity: Range;
    /** Most degrees an item can lean either way. */
    tilt?: number;
  };
  /**
   * SVG shapes that hang in the top-right margin and sway. Drawn in a 120x135
   * box, hanging from the middle of its top edge.
   */
  corner?: ReactNode;
};

/** One decimal is plenty, and keeps the page's HTML small. */
export const round = (n: number) => Math.round(n * 10) / 10;
