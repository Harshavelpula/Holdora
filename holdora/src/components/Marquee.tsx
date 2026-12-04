/** Endless ticker band. Pauses on hover and stops for reduced-motion users (see index.css). */
export function Marquee({ items, inverted = false }: { items: string[]; inverted?: boolean }) {
  const track = [...items, ...items];
  return (
    <div
      className={`group relative overflow-hidden border-y py-5 ${
        inverted ? 'border-white/10 bg-navy text-white' : 'border-navy/10 bg-white text-navy'
      }`}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl">
        {track.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className={inverted ? 'text-sky' : 'text-royal'}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Rotating circular badge with text on a path. Pure SVG, no image needed. */
export function RotatingBadge({ text }: { text: string }) {
  return (
    <div className="marquee-spin relative h-36 w-36 sm:h-44 sm:w-44">
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="98" className="fill-royal" />
        <text className="fill-white font-display" fontSize="15" fontWeight="600" letterSpacing="4.2">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
        <circle cx="100" cy="100" r="22" className="fill-white" />
        <path d="M100 88 l4 8 9 2 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -2z" className="fill-royal" />
      </svg>
    </div>
  );
}
