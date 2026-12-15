import { ExternalLink } from "@/components/ui/external-link";
import { LinkArrow } from "@/components/ui/link-arrow";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-[1108px] px-6 text-sm text-muted">
      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-8 sm:flex-row">
        <p>
          Enchanted by <span className="font-semibold text-white">Dinan</span>{" "}
          <span aria-hidden>🪄</span>
        </p>
        <p>
          Design inspired by{" "}
          <ExternalLink
            href="https://www.framer.com/@mejed-alkoutaini/"
            className="group inline-flex items-center gap-1 font-semibold text-white transition-colors hover:text-orange"
          >
            Mejed Alkoutaini
            <LinkArrow className="size-4" />
          </ExternalLink>
        </p>
      </div>
    </footer>
  );
}
