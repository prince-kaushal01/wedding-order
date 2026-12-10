/**
 * Decorative 3D-angled invitation preview card for the hero edges.
 */
const InvitePreviewCard = ({
  title,
  subtitle,
  badge,
  gradient,
  accentColor,
  className = '',
  style = {},
}) => {
  return (
    <div
      style={style}
      className={`hero-side-card pointer-events-auto relative overflow-hidden rounded-2xl border border-white/40 shadow-[0_24px_50px_-12px_rgba(30,14,20,0.35)] transition-transform duration-500 hover:scale-[1.03] dark:border-white/15 ${gradient} ${className}`}
    >
      {/* Subtle glossy sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/30"
      />

      {/* Inner ornamental frame */}
      <div className="relative flex h-full flex-col justify-between p-5 text-white">
        <div className="flex items-center justify-between">
          <span
            className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase backdrop-blur-md"
            style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
          >
            {badge}
          </span>
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
        </div>

        {/* Center ornamental motif */}
        <div className="my-auto flex flex-col items-center text-center">
          <div
            className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-sm"
            aria-hidden="true"
          >
            <span className="font-display text-xl italic" style={{ color: accentColor }}>
              ❦
            </span>
          </div>
          <p className="font-display text-2xl leading-tight font-bold tracking-wide drop-shadow-sm">
            {title}
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.2em] text-white/85 uppercase">
            {subtitle}
          </p>
        </div>

        {/* Bottom decorative pill */}
        <div className="flex items-center justify-center">
          <span
            className="rounded-full px-4 py-1 text-[10px] font-semibold tracking-wider text-[#2d1f24] uppercase shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            View Invite
          </span>
        </div>
      </div>
    </div>
  );
};

export default InvitePreviewCard;
