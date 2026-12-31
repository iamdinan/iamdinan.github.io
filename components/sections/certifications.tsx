import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { HoverCard } from "@/components/ui/hover-card";
import { Panel } from "@/components/ui/panel";
import { certifications } from "@/lib/content";

export function Certifications() {
  return (
    <Panel id="certifications" title="Certifications">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map(({ name, issuer, date, url, badge }) => (
          <HoverCard key={name} className="gap-5">
            <Image
              src={badge}
              alt=""
              width={256}
              height={256}
              className="size-20 shrink-0 self-start rounded-xl xl:size-24"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <h3 className="text-lg leading-snug font-semibold text-pretty transition-colors group-hover/card:text-accent">
                {name}
              </h3>
              <p className="mt-1 text-pretty text-muted">{issuer}</p>
              <div className="mt-auto flex items-center justify-between gap-4 pt-3">
                <p className="text-sm text-muted">{date}</p>
                <ArrowLink
                  href={url}
                  label="Verify"
                  hiddenLabel={`the ${name} certificate`}
                />
              </div>
            </div>
          </HoverCard>
        ))}
      </ul>
    </Panel>
  );
}
