import type { PortfolioCategory } from '../data/projects';

interface PortfolioPlaceholderProps {
  category: PortfolioCategory;
  title: string;
  alt: string;
  caption?: string;
  className?: string;
}

/**
 * Neutral editorial studio preview plate rendered when a project image
 * is not yet supplied. Designed to keep the portfolio layout calm, balanced,
 * and true to a bespoke design studio without generic stock photos.
 */
export function PortfolioPlaceholder({
  category,
  title,
  alt,
  caption,
  className = '',
}: PortfolioPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full bg-[#ECE7DF] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between p-6 sm:p-8 ${className}`}
    >
      {/* Subtle architectural paper grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.38] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${category.replace(/\s+/g, '-').toLowerCase()}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#1C1917"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${category.replace(/\s+/g, '-').toLowerCase()})`}
        />
      </svg>

      {/* Top quiet hairline metadata */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#57534E]">
        <span>{category}</span>
        <span>Preview Plate</span>
      </div>

      {/* Category-tailored minimalist architectural craft graphic */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-6">
        {category === 'Branding' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 150"
            className="w-44 sm:w-56 h-auto text-[#1C1917]"
            fill="none"
          >
            <rect x="24" y="20" width="90" height="110" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.25" />
            <circle cx="114" cy="75" r="46" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" />
            <rect x="132" y="34" width="84" height="48" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.25" />
            <line x1="146" y1="54" x2="188" y2="54" stroke="#F28123" strokeWidth="3" />
            <line x1="146" y1="66" x2="202" y2="66" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
            <rect x="132" y="94" width="84" height="36" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.25" />
          </svg>
        )}

        {category === 'Print' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 150"
            className="w-44 sm:w-56 h-auto text-[#1C1917]"
            fill="none"
          >
            <rect x="20" y="22" width="100" height="106" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.25" />
            <rect x="120" y="22" width="100" height="106" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.25" />
            <line x1="36" y1="44" x2="94" y2="44" stroke="#F28123" strokeWidth="3" />
            <line x1="36" y1="60" x2="104" y2="60" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <line x1="36" y1="72" x2="96" y2="72" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="136" y="40" width="68" height="46" fill="#ECE7DF" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="136" y1="100" x2="196" y2="100" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <line x1="136" y1="110" x2="178" y2="110" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
          </svg>
        )}

        {category === 'Packaging' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 150"
            className="w-44 sm:w-56 h-auto text-[#1C1917]"
            fill="none"
          >
            <path d="M56 44 L120 20 L184 44 L184 114 L120 138 L56 114 Z" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.25" />
            <path d="M56 44 L120 68 L184 44" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.25" />
            <line x1="120" y1="68" x2="120" y2="138" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.25" />
            <path d="M72 72 L106 85 L106 108 L72 95 Z" fill="#F28123" fillOpacity="0.16" stroke="#F28123" strokeWidth="1.25" />
          </svg>
        )}

        {category === 'Social Media' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 150"
            className="w-44 sm:w-56 h-auto text-[#1C1917]"
            fill="none"
          >
            <rect x="20" y="28" width="62" height="94" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.25" />
            <rect x="90" y="18" width="62" height="114" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.25" />
            <rect x="160" y="28" width="62" height="94" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.25" />
            <rect x="102" y="34" width="38" height="38" fill="#F28123" fillOpacity="0.18" stroke="#F28123" strokeWidth="1.25" />
            <line x1="102" y1="86" x2="140" y2="86" stroke="currentColor" strokeOpacity="0.32" strokeWidth="2" />
            <line x1="102" y1="98" x2="130" y2="98" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
          </svg>
        )}

        {category === 'Websites' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 150"
            className="w-44 sm:w-56 h-auto text-[#1C1917]"
            fill="none"
          >
            <rect x="20" y="20" width="200" height="110" rx="4" fill="#FAF8F5" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" />
            <line x1="20" y1="40" x2="220" y2="40" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
            <rect x="34" y="54" width="84" height="58" fill="#ECE7DF" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="132" y1="62" x2="196" y2="62" stroke="#F28123" strokeWidth="3" />
            <line x1="132" y1="76" x2="204" y2="76" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <line x1="132" y1="88" x2="188" y2="88" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="132" y="100" width="44" height="12" rx="2" fill="#1C1917" fillOpacity="0.16" />
          </svg>
        )}
      </div>

      {/* Quiet bottom plate label */}
      <div className="relative z-10 flex items-end justify-between gap-4 border-t border-[#1C1917]/10 pt-3">
        <p className="text-xs text-[#44403C] truncate">
          {caption || title}
        </p>
        <span className="text-xs text-[#6E6860] whitespace-nowrap shrink-0">
          Add project image
        </span>
      </div>
    </div>
  );
}
