/** Small white isometric marks for value cards (original shapes, FI-adjacent vibe). */

export function AboutValueCardIcon({ variant }: { variant: 1 | 2 | 3 | 4 | 5 }) {
  const common = "h-14 w-14 shrink-0 text-white md:h-16 md:w-16";
  switch (variant) {
    case 1:
      return (
        <svg className={common} viewBox="0 0 64 64" fill="none" aria-hidden>
          <path d="M32 8 L52 20 L32 32 L12 20Z" fill="currentColor" opacity="0.95" />
          <path d="M12 20 L32 32 L32 52 L12 40Z" fill="currentColor" opacity="0.55" />
          <path d="M32 32 L52 20 L52 40 L32 52Z" fill="currentColor" opacity="0.75" />
        </svg>
      );
    case 2:
      return (
        <svg className={common} viewBox="0 0 64 64" fill="none" aria-hidden>
          <path d="M14 36 L28 28 L42 36 L28 44Z" fill="currentColor" opacity="0.9" />
          <path d="M28 44 L42 36 L42 50 L28 58Z" fill="currentColor" opacity="0.5" />
          <path d="M42 22 L56 30 L42 38 L28 30Z" fill="currentColor" opacity="0.7" />
        </svg>
      );
    case 3:
      return (
        <svg className={common} viewBox="0 0 64 64" fill="none" aria-hidden>
          <path d="M32 10 L48 20 L32 30 L16 20Z" fill="currentColor" opacity="0.85" />
          <path d="M16 24 L32 34 L32 50 L16 40Z" fill="currentColor" opacity="0.55" />
          <path d="M32 34 L48 24 L48 40 L32 50Z" fill="currentColor" opacity="0.7" />
          <path d="M24 18 L40 18 L32 8Z" fill="currentColor" opacity="0.45" />
        </svg>
      );
    case 4:
      return (
        <svg className={common} viewBox="0 0 64 64" fill="none" aria-hidden>
          <path d="M20 14 L44 14 L44 28 L20 28Z" fill="currentColor" opacity="0.35" />
          <path d="M14 30 L34 22 L50 34 L30 42Z" fill="currentColor" opacity="0.9" />
          <path d="M18 44 L46 32 L46 48 L18 56Z" fill="currentColor" opacity="0.6" />
        </svg>
      );
    case 5:
      return (
        <svg className={common} viewBox="0 0 64 64" fill="none" aria-hidden>
          <path d="M32 12 C38 18 42 26 32 38 C22 26 26 18 32 12Z" fill="currentColor" opacity="0.85" />
          <path d="M20 40 L32 48 L44 40 L32 52Z" fill="currentColor" opacity="0.55" />
        </svg>
      );
    default:
      return null;
  }
}
