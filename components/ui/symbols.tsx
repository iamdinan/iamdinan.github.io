/** In the order they show. The offset centers symbols that sit high or low in the font. */
const symbols = [
  { text: "/" },
  { text: "*", offset: "0.18em" },
  { text: "\\" },
  { text: "?" },
  { text: ":", offset: "-0.12em" },
  { text: "!" },
];

type SymbolsProps = {
  /** Seconds each symbol shows for. */
  symbolTime?: number;
  className: string;
};

/** Large code symbols that keep changing. Without motion, only the first shows. */
export function Symbols({ symbolTime = 2, className }: SymbolsProps) {
  return (
    <div aria-hidden className={`@container aspect-square ${className}`}>
      <div className="grid size-full place-items-center text-[60cqi] leading-none font-bold text-accent">
        {symbols.map(({ text, offset }, index) => (
          <span
            key={text}
            className="[grid-area:1/1] not-first:opacity-0 motion-safe:animate-[symbol_linear_infinite_both]"
            style={{
              translate: offset && `0 ${offset}`,
              animationDuration: `${symbols.length * symbolTime}s`,
              animationDelay: `${index * symbolTime}s`,
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
