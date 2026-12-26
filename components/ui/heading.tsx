type HeadingProps = { as: "h1" | "h2"; first: string; second: string };

/**
 * Display heading: the first part is white, the second is faded. Two lines, or
 * one on phones, sized there so the longest ("Full-stack Developer", about 12em)
 * fits between the page's side padding.
 */
export function Heading({ as: Tag, first, second }: HeadingProps) {
  return (
    <Tag className="reveal text-[calc((100vw-3rem)/12.2)] leading-none font-bold uppercase sm:text-[min(8vw,3.25rem)] xl:text-[4rem]">
      <span className="sm:block">{first} </span>
      <span className="text-faded sm:block">{second}</span>
    </Tag>
  );
}
