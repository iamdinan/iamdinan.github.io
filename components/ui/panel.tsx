import type { ReactNode } from "react";

type PanelProps = {
  /** Lets the menu jump to the section, and highlight it. */
  id: string;
  /** Shown on the left. A line fills the rest of its row. */
  title: string;
  /** Sets the width of the title's row, if it isn't the full width. */
  headingClassName?: string;
  children: ReactNode;
};

/** A section that fills the screen under the menu, which is 4rem tall. */
export function Panel({
  id,
  title,
  headingClassName = "",
  children,
}: PanelProps) {
  return (
    <section
      id={id}
      // Undoes the page's scroll padding, so links to it stop right under the menu.
      className="flex min-h-[calc(100svh-4rem)] scroll-mt-[calc(4rem-var(--reveal-distance))] flex-col gap-14 pt-14 pb-10 sm:gap-20 sm:pt-20 sm:pb-12"
    >
      <h2
        className={`reveal flex items-center gap-6 text-3xl leading-none font-bold text-accent sm:gap-8 sm:text-[2.75rem] xl:text-[3.25rem] ${headingClassName}`}
      >
        {title}
        <span aria-hidden className="h-px flex-1 bg-white/30" />
      </h2>
      {children}
    </section>
  );
}
