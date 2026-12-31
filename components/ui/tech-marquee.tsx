import { BrandIcon } from "@/components/ui/brand-icon";
import { mainStack } from "@/lib/content";

/** Each copy is at least as wide as the strip, so two always leave no gap. */
const copies = [0, 1];

/** An endless strip of technologies. Pauses under the mouse. */
export function TechMarquee() {
  return (
    <div className="group flex overflow-hidden mask-x-from-85% py-6">
      {copies.map((copy) => (
        <ul
          key={copy}
          // Screen readers only need one copy.
          aria-hidden={copy > 0}
          // Moves by exactly its own width, where the next copy takes its place.
          className="flex min-w-full shrink-0 justify-around group-hover:[animation-play-state:paused] motion-safe:animate-[marquee_60s_linear_infinite]"
        >
          {mainStack.map(({ title, path }) => (
            <li
              key={title}
              className="flex items-center gap-3 px-5 text-lg whitespace-nowrap font-semibold text-muted sm:px-6 sm:text-xl"
            >
              <BrandIcon path={path} className="size-6 shrink-0 sm:size-7" />
              {title}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
