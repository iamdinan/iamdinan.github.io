import { ProfileCard } from "@/components/layout/profile-card";
import { SiteNav } from "@/components/layout/site-nav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <div className="mx-auto grid w-full max-w-[1108px] flex-1 grid-cols-[minmax(0,1fr)] content-start gap-16 px-6 pt-28 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[343px_minmax(0,1fr)]">
        <ProfileCard />
        <main>{children}</main>
      </div>
      <footer className="px-6 pt-20 pb-12 text-center text-sm text-muted">
        Enchanted by <span className="font-semibold text-white">Dinan</span>{" "}
        <span aria-hidden>🪄</span>
      </footer>
    </div>
  );
}
