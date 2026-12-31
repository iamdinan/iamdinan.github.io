import type { ReactNode } from "react";

type HoverCardProps = { className: string; children: ReactNode };

/** A small card in a list, which grows a little on hover. */
export function HoverCard({ className, children }: HoverCardProps) {
  return (
    <li
      // The ring thickens the hover border, as a 1px indigo curve looks jagged.
      className={`group/card reveal flex rounded-2xl border border-white/10 bg-surface p-5 ring-accent transition-[scale,border-color,box-shadow] duration-200 hover:border-accent hover:ring-1 motion-safe:hover:scale-103 ${className}`}
    >
      {children}
    </li>
  );
}
