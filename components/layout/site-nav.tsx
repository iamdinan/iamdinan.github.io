"use client";

import {
  Briefcase,
  FolderOpen,
  House,
  Layers,
  Mail,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/services", label: "Services", icon: Layers },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/stack", label: "Tech stack", icon: Wrench },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function SiteNav() {
  // `trailingSlash` can leave a slash at the end of the path.
  const pathname = usePathname().replace(/(.)\/$/, "$1");

  return (
    <>
      {/* On small screens the page runs under the menu, so fade it out there. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-1 h-24 bg-linear-to-b from-ink from-60% to-transparent lg:hidden"
      />
      <nav
        aria-label="Main"
        // On phones the menu is as wide as the content below it.
        className="fixed top-4 left-1/2 z-10 -translate-x-1/2 rounded-2xl bg-surface/90 px-2 backdrop-blur max-sm:w-[calc(100%-3rem)] max-sm:max-w-sm lg:top-5"
      >
        <ul className="flex">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={href} className="max-sm:flex-1">
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="group relative grid h-12 place-items-center rounded-xl transition-colors hover:text-orange aria-[current=page]:text-orange sm:w-12"
              >
                <Icon aria-hidden className="size-5" />
                <span className="pointer-events-none absolute top-full mt-2 rounded-md bg-white px-2 py-1 text-xs whitespace-nowrap text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
