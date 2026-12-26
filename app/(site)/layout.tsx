import { ProfileCard } from "@/components/layout/profile-card";
import { Seasonal } from "@/components/layout/seasonal/seasonal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <div className="mx-auto grid w-full max-w-content flex-1 grid-cols-[minmax(0,1fr)] content-start gap-12 px-6 pt-24 sm:gap-16 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12 lg:pt-28 xl:grid-cols-[343px_minmax(0,1fr)]">
        <ProfileCard />
        <main>{children}</main>
      </div>
      <SiteFooter />
      <Seasonal />
    </div>
  );
}
