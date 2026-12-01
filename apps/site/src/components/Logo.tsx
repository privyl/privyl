/**
 * The Privyl mark: a squared "P" with a cut top-left corner and an open bottom-right corner
 * (the bowl and the bar meet only at one point). Same shape as public/brand/privyl-mark.svg.
 */
export const MARK_PATH = "M8 20 20 8h36v22H46v10H19v16H8Zm11 5 6-6h20v10H19Z";

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path fill="var(--color-brand)" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export function Logo({ className = "", tag }: { className?: string; tag?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-[1.2rem] leading-none font-bold tracking-[0.02em]">
        Privyl
      </span>
      {tag && (
        <span className="hidden font-mono text-[10px] tracking-[0.14em] text-subtle uppercase sm:inline">
          {tag}
        </span>
      )}
    </span>
  );
}
