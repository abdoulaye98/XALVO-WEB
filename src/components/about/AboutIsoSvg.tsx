/** Static isometric block clusters (original geometry, FI-adjacent palette). */

export function IsoClusterTopRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 280 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <filter id="about-iso-shadow-tr" x="-20%" y="-10%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>
      <g filter="url(#about-iso-shadow-tr)">
        <g transform="translate(48, 24)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#7c3aed" />
          <path d="M0 46 L52 74 L52 132 L0 104Z" fill="#5b21b6" />
          <path d="M52 74 L104 46 L104 104 L52 132Z" fill="#4c1d95" />
        </g>
        <g transform="translate(118, 8)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#6366f1" />
          <path d="M0 46 L52 74 L52 132 L0 104Z" fill="#4338ca" />
          <path d="M52 74 L104 46 L104 104 L52 132Z" fill="#312e81" />
        </g>
        <g transform="translate(78, 92)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#8b5cf6" />
          <path d="M0 46 L52 74 L52 118 L0 90Z" fill="#6d28d9" />
          <path d="M52 74 L104 46 L104 90 L52 118Z" fill="#5b21b6" />
        </g>
      </g>
    </svg>
  );
}

export function IsoClusterBottomLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <filter id="about-iso-shadow-bl" x="-25%" y="-10%" width="150%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>
      <g filter="url(#about-iso-shadow-bl)">
        <g transform="translate(12, 48)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#fbbf24" />
          <path d="M0 46 L52 74 L52 132 L0 104Z" fill="#f59e0b" />
          <path d="M52 74 L104 46 L104 104 L52 132Z" fill="#ea580c" />
        </g>
        <g transform="translate(92, 72)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#fcd34d" />
          <path d="M0 46 L52 74 L52 124 L0 96Z" fill="#fb923c" />
          <path d="M52 74 L104 46 L104 96 L52 124Z" fill="#f97316" />
        </g>
        <g transform="translate(52, 8)">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#fde047" />
          <path d="M0 46 L52 74 L52 110 L0 82Z" fill="#facc15" />
          <path d="M52 74 L104 46 L104 82 L52 110Z" fill="#f59e0b" />
        </g>
      </g>
    </svg>
  );
}
