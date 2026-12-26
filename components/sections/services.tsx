import { ItemHeading, Section, type SectionProps } from "@/components/ui/section";
import { services } from "@/lib/content";

export function Services({ isPage }: SectionProps) {
  return (
    <Section isPage={isPage} first="What I" second="Offer">
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {services.map(({ title, description, icon: Icon }) => (
          <li key={title} className="reveal">
            <Icon aria-hidden className="size-8 text-orange" />
            <ItemHeading
              isPage={isPage}
              className="mt-4 text-xl leading-snug font-semibold"
            >
              {title}
            </ItemHeading>
            <p className="mt-2 text-muted sm:text-justify sm:hyphens-auto">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
