import { Symbols } from "@/components/ui/symbols";
import { TechMarquee } from "@/components/ui/tech-marquee";
import { profile } from "@/lib/content";

/**
 * Fills the first screen under the menu, which is 4rem tall. Split down the
 * middle, or across it on phones: the symbols, then the introduction. The
 * technologies scroll along the bottom.
 */
export function Home() {
  return (
    <section
      id="home"
      aria-label="Home"
      className="flex min-h-[calc(100svh-4rem)] flex-col"
    >
      <div className="grid flex-1 max-sm:grid-rows-[1fr_auto] sm:grid-cols-2">
        <Symbols className="w-[min(100%,30rem,calc(100svh-10rem))] place-self-center max-sm:w-[min(100%,20rem,calc(50svh-5rem))]" />
        {/* A container, so the greeting's size follows the half it's in and stays on one line. */}
        <div className="@container flex w-full max-w-xl flex-col gap-6 place-self-center">
          <h1 className="text-[min(4.5rem,12.5cqi)] leading-none font-bold whitespace-nowrap">
            Hello, I&apos;m{" "}
            <span className="text-accent">
              Dinan
              <span
                aria-hidden
                className="font-normal motion-safe:animate-[blink_1s_step-end_infinite]"
              >
                |
              </span>
            </span>
          </h1>
          <p className="body-text boxed">
            {profile.about}
          </p>
        </div>
      </div>
      <TechMarquee />
    </section>
  );
}
