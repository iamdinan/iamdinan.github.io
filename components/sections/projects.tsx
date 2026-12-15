import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ExternalLink } from "@/components/ui/external-link";
import { Section, type SectionProps } from "@/components/ui/section";
import { projects } from "@/lib/content";

export function Projects({ isPage }: SectionProps) {
  return (
    <Section isPage={isPage} first="Recent" second="Projects">
      {/* Negative margin lines the content up with the heading, not the hover box. */}
      <ul className="-m-4 flex flex-col gap-2">
        {projects.map(({ name, description, url, image }) => (
          <li key={name} className="reveal">
            <ExternalLink
              href={url}
              className="group flex items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-white/5 sm:items-center sm:gap-5"
            >
              <Image
                src={image}
                alt=""
                width={480}
                height={360}
                className="aspect-square w-24 shrink-0 rounded-lg object-cover sm:aspect-[4/3] sm:w-40"
              />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-xl font-semibold sm:text-2xl">{name}</span>
                <span className="text-muted">{description}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-6 shrink-0 self-start text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
