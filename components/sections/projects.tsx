import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Carousel } from "@/components/ui/carousel";
import { HoverCard } from "@/components/ui/hover-card";
import { Panel } from "@/components/ui/panel";
import { Tags } from "@/components/ui/tags";
import { moreProjects, projects } from "@/lib/content";

export function Projects() {
  return (
    <Panel id="projects" title="Projects">
      <Carousel label="projects">
        {projects.map(({ name, description, url, image, tags }) => (
          <li
            key={name}
            // On desktop, the card and its image follow the screen's height so it all fits.
            className="flex w-[85%] shrink-0 snap-start sm:w-96 lg:w-[clamp(24rem,(100svh-36.25rem)*1.9,32rem)]"
          >
            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <Image
                src={image}
                alt={`Screenshot of ${name}`}
                width={1440}
                height={900}
                className="aspect-[1.62] w-full object-cover object-top lg:max-h-[max(8rem,100svh-34.5rem)]"
              />
              <div className="flex flex-1 flex-col gap-1 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">{name}</h3>
                  <ArrowLink
                    href={url}
                    label="Live"
                    hiddenLabel={`site of ${name}`}
                  />
                </div>
                <p className="text-pretty text-muted">{description}</p>
                <Tags tags={tags} />
              </div>
            </div>
          </li>
        ))}
      </Carousel>

      {/* Projects without a live site, so these link to their code. */}
      <ul className="-mt-4 grid gap-5 sm:-mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map(({ name, description, url, tags }) => (
          <HoverCard key={name} className="flex-col gap-1">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold transition-colors group-hover/card:text-accent">
                {name}
              </h3>
              <ArrowLink href={url} label="Code" hiddenLabel={`of ${name}`} />
            </div>
            <p className="text-pretty text-muted">{description}</p>
            <Tags tags={tags} />
          </HoverCard>
        ))}
      </ul>
    </Panel>
  );
}
