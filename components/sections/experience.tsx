import { ItemHeading, Section, type SectionProps } from "@/components/ui/section";
import { experience } from "@/lib/content";

export function Experience({ isPage }: SectionProps) {
  return (
    <Section isPage={isPage} first="Work" second="Experience">
      <ul className="flex flex-col gap-10">
        {experience.map(({ role, company, description, highlights, period }) => (
          <li key={company} className="reveal">
            <ItemHeading isPage={isPage} className="text-2xl font-semibold">
              {company}
            </ItemHeading>
            <p className="mt-1 text-orange">{role}</p>
            <p className="mt-3 text-muted sm:text-justify sm:hyphens-auto lg:max-w-[520px]">
              {description}
            </p>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-muted marker:text-orange lg:max-w-[520px]">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
