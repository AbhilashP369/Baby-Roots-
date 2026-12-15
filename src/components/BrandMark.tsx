import { SITE_CONFIG } from '../config/site';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-16 w-auto' }: BrandMarkProps) {
  if (SITE_CONFIG.brand.logoImageUrl) {
    return (
      <img
        src={SITE_CONFIG.brand.logoImageUrl}
        alt={SITE_CONFIG.brand.name}
        className={`${className} object-contain`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#EEF7F7" />
      <path d="M24 35V19" stroke="#704030" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M24 23C24 16.5 18.5 13 13.5 14C13.5 19 17.5 23 24 23Z" fill="#00A651" />
      <path d="M24 20.5C24 14 29.5 10.5 34.5 11.5C34.5 16.5 30.5 20.5 24 20.5Z" fill="#F07898" />
      <path d="M18 35.5C20.5 33 27.5 33 30 35.5" stroke="#D09060" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
