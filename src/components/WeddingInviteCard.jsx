import { useEffect, useState } from 'react';

const formatExternalUrl = (url) => {
  if (!url) return '';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

/**
 * Reusable wedding invitation showcase card with a smooth 6-second
 * crossfade between its 1st and 2nd preview images.
 */
const WeddingInviteCard = ({ invite, onPreview }) => {
  const [showSecond, setShowSecond] = useState(false);
  const liveHref = formatExternalUrl(invite.liveUrl);

  useEffect(() => {
    if (!invite.secondaryImage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setShowSecond((prev) => !prev);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [invite.secondaryImage]);

  return (
    <article className="invite-card-anim group flex flex-col overflow-hidden rounded-2xl border border-[#eadcdf] bg-white shadow-[0_10px_30px_-14px_rgba(45,31,36,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e13d6c]/45 hover:shadow-[0_22px_45px_-16px_rgba(225,61,108,0.22)] dark:border-[#35232b] dark:bg-[#1b1317] dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)] dark:hover:border-[#f05481]/45">
      {/* Top Portrait Image with Smooth 1st <-> 2nd Crossfade */}
      <div className="relative aspect-[3/4.1] w-full overflow-hidden bg-[#f8ecef] dark:bg-[#24181e]">
        <img
          src={invite.image}
          alt={`${invite.title} preview 1`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-105 ${
            showSecond && invite.secondaryImage ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        {invite.secondaryImage && (
          <img
            src={invite.secondaryImage}
            alt={`${invite.title} preview 2`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-105 ${
              showSecond ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
          />
        )}

        {/* Slide indicator dots */}
        {invite.secondaryImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1 rounded-full bg-black/35 px-2 py-1 backdrop-blur-sm"
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${
                !showSecond ? 'w-3.5 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${
                showSecond ? 'w-3.5 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          </div>
        )}
      </div>

      {/* Bottom Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8a6d76] uppercase dark:text-[#a8949b]">
          {invite.collection}
        </p>

        <h3 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#2d1f24] dark:text-[#fbf4f6]">
          {invite.title}
        </h3>

        <p className="mt-2 text-lg font-bold tracking-tight text-[#2d1f24] dark:text-[#fbf4f6]">
          {invite.price}
        </p>

        <div className="mt-1 flex items-center justify-between text-xs text-[#8a6d76] dark:text-[#9c878e]">
          <span>{invite.views} views</span>
          {liveHref ? (
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#c42352] transition-opacity hover:opacity-80 dark:text-[#f47299]"
            >
              <span aria-hidden="true" className="text-[10px]">
                ▷
              </span>
              <span>Live preview</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onPreview(invite)}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#c42352] transition-opacity hover:opacity-80 dark:text-[#f47299]"
            >
              <span aria-hidden="true" className="text-[10px]">
                ▷
              </span>
              <span>Live preview</span>
            </button>
          )}
        </div>

        {/* View Details Button */}
        <button
          type="button"
          onClick={() => onPreview(invite)}
          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#eadcdf] bg-[#fffbfa] px-4 py-2.5 text-xs font-semibold text-[#3b2930] transition-all duration-200 hover:border-[#e13d6c]/50 hover:bg-[#fff5f7] hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#f2e4e8] dark:hover:border-[#f05481]/50 dark:hover:text-[#f47299]"
        >
          <span>View details</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
};

export default WeddingInviteCard;
