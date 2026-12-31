import { Preloader } from "@/components/layout/preloader";
import { Seasonal } from "@/components/layout/seasonal/seasonal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Preloader />
      {/* Hidden while loading. If the scripts fail, the animations show it after 5 seconds. */}
      <div className="flex min-h-svh flex-col transition-opacity duration-500 peer-data-loading:animate-[fade-in_300ms_5s_forwards] peer-data-loading:opacity-0 peer-data-loading:transition-none">
        <SiteNav />
        <main className="mx-auto w-full max-w-content flex-1 px-6">
          {children}
        </main>
        <SiteFooter />
      </div>
      <Seasonal />
    </>
  );
}
