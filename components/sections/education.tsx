import { Panel } from "@/components/ui/panel";
import { PlaceEntry } from "@/components/ui/place-entry";
import { education } from "@/lib/content";

export function Education() {
  return (
    <Panel id="education" title="Education">
      <ul className="body-text">
        {education.map(({ school, location, courses }) => (
          <PlaceEntry key={school} name={school} location={location}>
            <ul className="flex flex-col gap-8 sm:gap-10">
              {courses.map(({ title, period, details }) => (
                <li key={title} className="reveal">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="font-semibold text-accent">{title}</h4>
                    <p className="text-base">{period}</p>
                  </div>
                  <p className="mt-2 text-pretty sm:mt-3">{details}</p>
                </li>
              ))}
            </ul>
          </PlaceEntry>
        ))}
      </ul>
    </Panel>
  );
}
