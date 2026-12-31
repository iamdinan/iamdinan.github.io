import { Panel } from "@/components/ui/panel";
import { PlaceEntry } from "@/components/ui/place-entry";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <Panel id="experience" title="Experience">
      <ul className="body-text">
        {experience.map(({ company, location, role, period, highlights }) => (
          <PlaceEntry key={company} name={company} location={location}>
            <div className="reveal">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <p className="font-semibold text-accent">{role}</p>
                <p className="text-base">{period}</p>
              </div>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-accent sm:mt-4 sm:gap-2.5">
                {highlights.map((highlight) => (
                  <li key={highlight} className="boxed">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </PlaceEntry>
        ))}
      </ul>
    </Panel>
  );
}
