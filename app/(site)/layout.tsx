import { ArrowUpRight } from "lucide-react";
import { ProfileCard } from "@/components/layout/profile-card";
import { SiteNav } from "@/components/layout/site-nav";
import { ExternalLink } from "@/components/ui/external-link";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <div className="mx-auto grid w-full max-w-[1108px] flex-1 grid-cols-[minmax(0,1fr)] content-start gap-16 px-6 pt-28 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[343px_minmax(0,1fr)]">
        <ProfileCard />
        <main>{children}</main>
      </div>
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
              <ArrowUpRight
                aria-hidden
                className="size-4 text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </ExternalLink>
          </p>
        </div>
      </footer>
    </div>
  );
}
