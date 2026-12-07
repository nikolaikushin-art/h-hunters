/**
 * Official H-Hunters lockup. Uses the correct source file per surface —
 * a true black lockup on light headers, a white lockup on dark surfaces —
 * so the mark never depends on a CSS invert filter to be visible.
 */
export function Logo({
  variant = "dark",
  className = "",
  size = "default",
}: {
  variant?: "dark" | "light" | "auto";
  className?: string;
  size?: "default" | "large";
}) {
  const dims =
    size === "large"
      ? "h-[5.4rem] sm:h-[6.3rem] lg:h-[7.2rem]"
      : "h-[3.15rem] sm:h-[3.6rem] lg:h-[4.05rem]";

  if (variant === "auto") {
    // Header lockup: both files rendered, CSS picks one. Follows the dark header
    // state (home mega menu) AND the search overlay without any JS state.
    const alt = "H-Hunters — HR Solutions & Consultancy";
    return (
      <span className={`flex shrink-0 items-center bg-transparent ${className}`}>
        <img decoding="async" src="/images/brand/h-hunters-lockup-burgundy.png?v=101" alt={alt}
          className={`brand-logo logo-on-light w-auto bg-transparent object-contain ${dims}`} />
        <img decoding="async" src="/images/brand/h-hunters-lockup-white.png?v=101" alt="" aria-hidden
          className={`brand-logo logo-on-dark w-auto bg-transparent object-contain ${dims}`} />
        {/* Icon only: shown instead of the lockup in the compact (scrolled) header */}
        <img decoding="async" src="/images/brand/h-hunters-mark-burgundy.png?v=101" alt="" aria-hidden
          className="brand-logo logo-mark w-auto bg-transparent object-contain" />
      </span>
    );
  }

  const src =
    variant === "light"
      ? "/images/brand/h-hunters-05-tile-white.png?v=100"
      : "/images/brand/h-hunters-05-tile-burgundy.png?v=100";

  return (
    <span className={`flex shrink-0 items-center bg-transparent ${className}`}>
      <img loading="lazy" decoding="async"
        src={src}
        alt="H-Hunters — HR Solutions & Consultancy"
        className={`brand-logo w-auto bg-transparent object-contain ${dims}`}
      />
    </span>
  );
}
