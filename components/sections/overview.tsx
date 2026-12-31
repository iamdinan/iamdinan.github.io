import Image from "next/image";
import { Panel } from "@/components/ui/panel";
import { overview } from "@/lib/content";

export function Overview() {
  return (
    <Panel id="overview" title="Overview">
      <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-[3fr_2fr]">
        <div className="body-text flex flex-col gap-5">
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
        <Image
          src="/overview/dinan.webp"
          alt="Dinan Dilmith from behind, looking at a lit-up clock tower building at night"
          width={800}
          height={800}
          className="reveal w-full rounded-2xl sm:w-80 lg:w-3/4 lg:justify-self-center"
        />
      </div>
    </Panel>
  );
}
