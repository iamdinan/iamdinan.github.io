import { BrandIcon } from "@/components/ui/brand-icon";
import { ItemHeading, Section, type SectionProps } from "@/components/ui/section";
import { stack } from "@/lib/content";

export function TechStack({ isPage }: SectionProps) {
  return (
    <Section isPage={isPage} first="Tech" second="Stack">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8">
        {stack.map(({ name, use, icon }) => (
          <li
            key={name}
            className="reveal flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:gap-4"
          >
            <span
              className="grid size-15 shrink-0 place-items-center rounded-lg bg-white"
              style={{ color: `#${icon.hex}` }}
            >
              <BrandIcon path={icon.path} className="size-8" />
            </span>
            <div>
              <ItemHeading isPage={isPage} className="text-lg font-semibold">
                {name}
              </ItemHeading>
              <p className="text-muted">{use}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
