import { ItemHeading, Section, type SectionProps } from "@/components/ui/section";
import { experience } from "@/lib/content";

export function Experience({ isPage }: SectionProps) {
  return (
    <Section isPage={isPage} first="Work" second="Experience">
      <ul className="flex flex-col gap-10">
        {experience.map(({ role, company, description, period }) => (
          <li key={company} className="reveal">
            <ItemHeading isPage={isPage} className="text-2xl font-semibold">
              {company}
            </ItemHeading>
            <p className="mt-1 text-orange">{role}</p>
            <p className="mt-3 text-muted lg:max-w-[520px]">{description}</p>
            <p className="mt-4 text-sm text-muted">{period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
