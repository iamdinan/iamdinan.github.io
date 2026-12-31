import { Panel } from "@/components/ui/panel";
import { overview } from "@/lib/content";

/** Three fifths of the row on desktop. The right side is empty. */
const textWidth = "lg:w-[calc((100%-5rem)*0.6)]";

export function Overview() {
  return (
    <Panel id="overview" title="Overview" headingClassName={textWidth}>
      <div className={`body-text flex flex-col gap-5 ${textWidth}`}>
        {overview.map((paragraph) => (
          <p key={paragraph} className="reveal boxed">
            {/* Every second part was between ** marks. */}
            {paragraph
              .split("**")
              .map((part, index) =>
                index % 2 ? <strong key={index}>{part}</strong> : part,
              )}
          </p>
        ))}
      </div>
    </Panel>
  );
}
