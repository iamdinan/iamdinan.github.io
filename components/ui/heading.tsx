type HeadingProps = { as: "h1" | "h2"; first: string; second: string };

/** Two-line display heading: the first line is white, the second is faded. */
export function Heading({ as: Tag, first, second }: HeadingProps) {
  return (
    <Tag className="reveal text-[clamp(1.75rem,8vw,3.25rem)] leading-none font-bold uppercase xl:text-[4rem]">
      <span className="block">{first} </span>
      <span className="block text-faded">{second}</span>
    </Tag>
  );
}
