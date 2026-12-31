"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type CarouselProps = {
  /** What the cards are, for the buttons' names, such as "projects". */
  label: string;
  /** The cards, as `<li>` elements. */
  children: ReactNode;
};

const buttonStyles =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-white/10 aria-disabled:pointer-events-none aria-disabled:opacity-30";

/** A row of cards that scrolls sideways by touch, trackpad, keyboard or its buttons. */
export function Carousel({ label, children }: CarouselProps) {
  const list = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const update = () => {
      const { scrollLeft, clientWidth, scrollWidth } = element;
      // Browsers can stop a pixel or so short of either end.
      setAtStart(scrollLeft < 8);
      setAtEnd(scrollLeft + clientWidth > scrollWidth - 8);
    };
    // Also runs once at the start.
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  /** Moves one card along: the distance between the first two. */
  const move = (direction: 1 | -1) => {
    const [first, second] = list.current?.children ?? [];
    if (!first || !second) return;
    const distance =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.current?.scrollBy({ left: direction * distance });
  };

  return (
    <div className="reveal flex flex-col gap-6">
      {/*
       * The padding, cancelled by the margin, keeps focus outlines from being cut off.
       * `relative` keeps the cards' screen reader text inside, or it widens the page.
       */}
      <ul
        ref={list}
        className="relative -m-1.5 flex snap-x snap-mandatory scroll-px-1.5 gap-5 overflow-x-auto p-1.5 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {children}
      </ul>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          aria-label={`Previous ${label}`}
          aria-disabled={atStart}
          onClick={() => move(-1)}
          className={buttonStyles}
        >
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          aria-label={`Next ${label}`}
          aria-disabled={atEnd}
          onClick={() => move(1)}
          className={buttonStyles}
        >
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
