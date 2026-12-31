import type { ReactNode } from "react";

type PlaceEntryProps = { name: string; location: string; children: ReactNode };

/**
 * A company or school in a list, with a line between each. On desktop, it's on
 * the left and what was done there is on the right, twice as wide.
 */
export function PlaceEntry({ name, location, children }: PlaceEntryProps) {
  return (
    <li className="grid gap-x-20 gap-y-5 border-white/10 py-8 not-last:border-b first:pt-0 last:pb-0 sm:gap-y-8 sm:py-10 lg:grid-cols-[1fr_2fr]">
      <div className="reveal">
        <h3 className="text-2xl font-semibold text-pretty text-white">{name}</h3>
        <p className="mt-1 text-base">{location}</p>
      </div>
      {children}
    </li>
  );
}
