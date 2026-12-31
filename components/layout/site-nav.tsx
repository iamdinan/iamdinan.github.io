"use client";

import { Equal, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const links = [
  { id: "overview", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const linkStyles =
  "text-muted transition-colors hover:text-white aria-[current=location]:text-accent";

// Turns once in 3D, like a coin, when the surrounding `group` is hovered.
// Only hovering is animated, so it doesn't turn back.
const turnStyles =
  "inline-block transform-[perspective(3rem)_rotateY(0deg)] motion-safe:group-hover:transform-[perspective(3rem)_rotateY(360deg)] motion-safe:group-hover:transition-transform motion-safe:group-hover:duration-700";

function onScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

/** The last section to have reached the top third of the screen. */
function getActiveId() {
  let activeId: string | undefined;
  for (const section of document.querySelectorAll("main section[id]")) {
    if (section.getBoundingClientRect().top > window.innerHeight / 3) break;
    activeId = section.id;
  }
  return activeId;
}

export function SiteNav() {
  // The section being read is highlighted in the menu.
  const activeId = useSyncExternalStore(onScroll, getActiveId, () => undefined);
  const current = (id: string) => (activeId === id ? "location" : undefined);

  // Phones only: the links open in a panel under the bar.
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-content items-center gap-6 px-6 md:gap-8 text-sm"
      >
        <a
          href="#home"
          onClick={close}
          className="group text-xl font-semibold whitespace-nowrap text-accent md:text-[1.375rem] lg:text-[1.5625rem]"
        >
          Dinan Dilmith
          <span aria-hidden className={`text-white ${turnStyles}`}>
            {"/*"}
          </span>
        </a>

        {/* The same size as the body text, but smaller on tablets so it fits. */}
        <ul className="ml-auto hidden gap-4 whitespace-nowrap md:flex lg:gap-6 lg:text-lg xl:text-xl">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current(id)}
                className={`py-2 ${linkStyles}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menuButton}
          type="button"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
          className="-mr-1 ml-auto grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 md:hidden"
        >
          {isOpen ? (
            <X aria-hidden className="size-5" />
          ) : (
            <Equal aria-hidden className="size-5" />
          )}
        </button>
      </nav>

      <ul
        id="menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-white/10 bg-ink px-6 py-2 md:hidden"
      >
        {links.map(({ id, label }) => (
          <li key={id} className="border-white/10 not-last:border-b">
            <a
              href={`#${id}`}
              aria-current={current(id)}
              onClick={close}
              className={`block py-3.5 ${linkStyles}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
