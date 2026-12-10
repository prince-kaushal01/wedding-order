/**
 * Reusable wedding video invitation card displaying a video thumbnail with play badge,
 * video name, price, description, and preview action.
 */
const WeddingVideoCard = ({ video, onPreview }) => {
  return (
    <article className="video-card-anim group flex flex-col overflow-hidden rounded-2xl border border-[#eadcdf] bg-white shadow-[0_10px_30px_-14px_rgba(45,31,36,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e13d6c]/45 hover:shadow-[0_22px_45px_-16px_rgba(225,61,108,0.22)] dark:border-[#35232b] dark:bg-[#1b1317] dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)] dark:hover:border-[#f05481]/45">
      {/* Top Video Thumbnail */}
      <div
        onClick={() => onPreview(video)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(video);
          }
        }}
        className="relative aspect-[3/4.1] w-full cursor-pointer overflow-hidden bg-[#f8ecef] dark:bg-[#24181e]"
      >
        <img
          src={video.poster}
          alt={video.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle dark gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        {/* Duration Badge */}
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
          {video.duration}
        </span>

        {/* Center Play Button */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 pl-1 text-lg text-[#c42352] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 dark:bg-[#1e1419]/95 dark:text-[#f47299]">
            ▶
          </span>
        </div>
      </div>

      {/* Bottom Video Info: Name, Price, Description */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8a6d76] uppercase dark:text-[#a8949b]">
            {video.category}
          </p>

          <div className="mt-1 flex items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#2d1f24] dark:text-[#fbf4f6]">
              {video.title}
            </h3>
            <span className="shrink-0 text-base font-bold text-[#c42352] dark:text-[#f47299]">
              {video.price}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6e5a61] dark:text-[#b8a3aa]">
            {video.description}
          </p>
        </div>

        {/* Watch / Details Button */}
        <button
          type="button"
          onClick={() => onPreview(video)}
          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#eadcdf] bg-[#fffbfa] px-4 py-2.5 text-xs font-semibold text-[#3b2930] transition-all duration-200 hover:border-[#e13d6c]/50 hover:bg-[#fff5f7] hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#f2e4e8] dark:hover:border-[#f05481]/50 dark:hover:text-[#f47299]"
        >
          <span>Watch preview</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
};

export default WeddingVideoCard;
