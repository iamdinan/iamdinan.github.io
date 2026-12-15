import { ArrowUpRight } from "lucide-react";

/** Arrow that nudges when the surrounding `group` link is hovered. */
export function LinkArrow({ className }: { className: string }) {
  return (
    <ArrowUpRight
      aria-hidden
      className={`text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}
    />
  );
}
