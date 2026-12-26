import { ArrowUpRight } from "lucide-react";

/** Arrow that nudges, in step with its size, when the surrounding `group` link is hovered. */
export function LinkArrow({ className }: { className: string }) {
  return (
    <ArrowUpRight
      aria-hidden
      className={`text-orange transition-transform group-hover:translate-x-1/8 group-hover:-translate-y-1/8 ${className}`}
    />
  );
}
