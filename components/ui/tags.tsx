/** A project's technologies, as small pills at the bottom of its card. */
export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-white/5 px-2.5 py-0.75 text-xs text-accent"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
