export function ServiceGlyph({ slug, className }: { slug: string; className?: string }) {
  const stroke = "stroke-current";
  const common = { fill: "none", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (slug) {
    case "brand-identity":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <path {...common} className={stroke} d="M16 4l10 6v12l-10 6L6 22V10l10-6z" />
          <path {...common} className={stroke} d="M16 11v10M11 13.5l10 5M21 13.5l-10 5" />
        </svg>
      );
    case "graphic-design":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <path {...common} className={stroke} d="M6 22l8-14 4 7 8-11" />
          <path {...common} className={stroke} d="M22 26h4l2-6h-6v6z" />
        </svg>
      );
    case "social-media-design":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <circle {...common} className={stroke} cx="11" cy="13" r="3.5" />
          <circle {...common} className={stroke} cx="22" cy="10" r="2.5" />
          <path {...common} className={stroke} d="M7 24c2-4 5.5-6 10-6s8 2 10 6" />
          <path {...common} className={stroke} d="M19 15l5 3" />
        </svg>
      );
    case "web-design":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <rect {...common} className={stroke} x="5" y="7" width="22" height="18" rx="2" />
          <path {...common} className={stroke} d="M5 11h22M9 7v-2M23 7v-2" />
          <path {...common} className={stroke} d="M10 16h6M10 20h12" opacity="0.85" />
        </svg>
      );
    case "ui-ux-design":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <rect {...common} className={stroke} x="6" y="6" width="9" height="9" rx="1.5" />
          <rect {...common} className={stroke} x="17" y="6" width="9" height="4" rx="1" />
          <rect {...common} className={stroke} x="17" y="13" width="9" height="12" rx="1.5" />
          <rect {...common} className={stroke} x="6" y="17" width="9" height="8" rx="1.5" />
        </svg>
      );
    case "plugin-development":
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <path {...common} className={stroke} d="M10 8h6v6H10V8zM16 18h6v6h-6v-6z" />
          <path {...common} className={stroke} d="M13 14v4M19 14v-4" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 32 32" aria-hidden>
          <circle {...common} className={stroke} cx="16" cy="16" r="9" />
        </svg>
      );
  }
}
