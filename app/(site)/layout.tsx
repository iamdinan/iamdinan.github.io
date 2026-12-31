import { Seasonal } from "@/components/layout/seasonal/seasonal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className="mx-auto w-full max-w-content flex-1 px-6">
        {children}
      </main>
      <SiteFooter />
      <Seasonal />
    </div>
  );
}
