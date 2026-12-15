type BrandIconProps = { path: string; className?: string };

export function BrandIcon({ path, className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={path} />
    </svg>
  );
}
