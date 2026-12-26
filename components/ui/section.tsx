import type { ComponentProps, ReactNode } from "react";
import { Heading } from "./heading";

export type SectionProps = {
  /** Set when the section is the whole page, so its heading becomes the h1. */
  isPage?: boolean;
};

type SectionLayoutProps = SectionProps & {
  /** Lets links jump to the section. */
  id?: string;
  first: string;
  second: string;
  children: ReactNode;
};

export function Section({
  id,
  isPage,
  first,
  second,
  children,
}: SectionLayoutProps) {
  return (
    <section id={id} className="flex flex-col gap-8 sm:gap-10">
      <Heading as={isPage ? "h1" : "h2"} first={first} second={second} />
      {children}
    </section>
  );
}

/** Heading for an item in a section, one level below the section heading. */
export function ItemHeading({
  isPage,
  ...props
}: SectionProps & ComponentProps<"h2">) {
  const Tag = isPage ? "h2" : "h3";
  return <Tag {...props} />;
}
