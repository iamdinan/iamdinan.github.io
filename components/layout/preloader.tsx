"use client";

import { useEffect, useState } from "react";
import { Symbols } from "@/components/ui/symbols";

/** Milliseconds since opening the page. Stops the loader flashing by on fast connections. */
const minimumTime = 600;

/**
 * Shows in the middle of the background until the page's scripts and fonts are
 * ready. The site layout hides the content next to it for as long as it's there.
 */
export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let isCancelled = false;

    document.fonts.ready.then(() => {
      if (isCancelled) return;
      const remaining = Math.max(0, minimumTime - performance.now());
      timer = setTimeout(() => setIsLoading(false), remaining);
    });

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      aria-hidden
      data-loading
      className="peer pointer-events-none fixed inset-0 grid animate-[fade-out_300ms_5s_forwards] place-items-center"
    >
      {/* Much faster than on the home section, as this only shows for a moment. */}
      <Symbols symbolTime={0.25} className="w-40" />
      {/* Without JavaScript nothing would end the loading, so skip it. */}
      <noscript>
        <style>{`[data-loading] { display: none } [data-loading] ~ * { opacity: 1 !important }`}</style>
      </noscript>
    </div>
  );
}
