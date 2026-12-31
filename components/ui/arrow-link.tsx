import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/external-link";

type ArrowLinkProps = {
  href: string;
  label: string;
  /** Read out after the label, so each link makes sense on its own. */
  hiddenLabel: string;
};

/** Small link on a card, with an arrow that nudges on hover. */
export function ArrowLink({ href, label, hiddenLabel }: ArrowLinkProps) {
  return (
    <ExternalLink
      href={href}
      // `after` makes the link easier to tap.
      className="group relative flex shrink-0 items-center gap-0.5 font-medium text-accent transition-colors after:absolute after:-inset-2.5 hover:text-white"
    >
      <span>
        {label}
        <span className="sr-only"> {hiddenLabel}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-5 transition-transform group-hover:translate-x-1/8 group-hover:-translate-y-1/8"
      />
    </ExternalLink>
  );
}
