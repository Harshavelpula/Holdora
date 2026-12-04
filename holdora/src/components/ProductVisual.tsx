import { useId } from 'react';
import { getCollection, type Product } from '../data/products';

/**
 * Temporary concept visual for a product. Drawn in SVG so it is crisp, light and
 * clearly a representation, not a photograph. Replace by setting `image` on the
 * product in src/data/products.ts; the image will be shown instead.
 */
export function ProductVisual({
  product,
  className = '',
  showLabel = true,
}: {
  product: Pick<Product, 'name' | 'collection' | 'image'>;
  className?: string;
  showLabel?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const c = getCollection(product.collection);
  if (product.image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }
  if (!c) return null;
  const { from, to, accent, ink } = c.palette;
  const dark = ink === '#FFFFFF';
  const holder = dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.7)';

  return (
    <div className={`relative overflow-hidden ${className}`} role="img" aria-label={`${product.name} concept representation`}>
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
          <radialGradient id={`s${uid}`} cx="0.3" cy="0.2" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id={`f${uid}`} x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#060F33" floodOpacity="0.28" />
          </filter>
        </defs>
        <rect width="400" height="300" fill={`url(#g${uid})`} />
        <rect width="400" height="300" fill={`url(#s${uid})`} />
        <Motif motif={c.motif} accent={accent} />

        {/* Holder body */}
        <g filter={`url(#f${uid})`}>
          <rect x="112" y="62" width="176" height="176" rx="34" fill={holder} stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <rect x="112" y="62" width="176" height="176" rx="34" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1" transform="translate(6 6)" />
          {/* Card window */}
          <rect x="136" y="110" width="128" height="82" rx="10" fill="#FFFFFF" opacity="0.95" />
          <rect x="146" y="124" width="46" height="8" rx="4" fill={ink} opacity="0.85" />
          <rect x="146" y="140" width="78" height="5" rx="2.5" fill={ink} opacity="0.25" />
          <rect x="146" y="152" width="60" height="5" rx="2.5" fill={ink} opacity="0.25" />
          <circle cx="250" cy="150" r="13" fill={accent} opacity="0.9" />
          {/* Lanyard slot */}
          <rect x="186" y="74" width="28" height="9" rx="4.5" fill={ink} opacity="0.35" />
        </g>
      </svg>
      {showLabel && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy/70 backdrop-blur">
          Concept representation
        </span>
      )}
    </div>
  );
}

function Motif({ motif, accent }: { motif: string; accent: string }) {
  switch (motif) {
    case 'bubbles':
      return (
        <g fill={accent} opacity="0.5">
          <circle cx="60" cy="70" r="26" />
          <circle cx="342" cy="232" r="38" opacity="0.6" />
          <circle cx="330" cy="58" r="12" />
          <circle cx="70" cy="238" r="16" />
        </g>
      );
    case 'speed':
      return (
        <g stroke={accent} strokeWidth="2" opacity="0.4" strokeLinecap="round">
          <line x1="20" y1="110" x2="110" y2="110" />
          <line x1="40" y1="130" x2="120" y2="130" />
          <line x1="290" y1="190" x2="382" y2="190" />
          <line x1="300" y1="208" x2="380" y2="208" />
        </g>
      );
    case 'facet':
      return (
        <g fill={accent} opacity="0.22">
          <polygon points="0,0 120,0 40,110" />
          <polygon points="400,300 280,300 370,190" />
          <polygon points="400,0 330,0 400,70" />
        </g>
      );
    case 'gold':
      return (
        <g fill="none" stroke={accent} strokeWidth="1.2" opacity="0.55">
          <circle cx="200" cy="150" r="130" />
          <circle cx="200" cy="150" r="100" strokeOpacity="0.5" />
        </g>
      );
    case 'spark':
      return (
        <g fill={accent} opacity="0.7">
          <path d="M60 60 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4z" />
          <path d="M338 210 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={accent} strokeWidth="1" opacity="0.25">
          <rect x="30" y="30" width="340" height="240" rx="28" />
        </g>
      );
  }
}
