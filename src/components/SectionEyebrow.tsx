interface SectionEyebrowProps {
  label: string;
  className?: string;
}

/**
 * Decorative 16px Baby Roots leaf motif paired with section eyebrow labels.
 */
export function SectionEyebrow({ label, className = '' }: SectionEyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 sm:text-sm ${className}`}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M2.5 13C2.5 7 7 2.5 13.5 2.5C13.5 9 9 13.5 2.5 13Z"
          fill="#00A651"
        />
        <path
          d="M3 12.5C6 9.5 9 6.5 12.5 3.5"
          stroke="#704030"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span>{label}</span>
    </span>
  );
}
