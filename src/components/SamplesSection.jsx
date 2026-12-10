import { useEffect, useMemo, useRef, useState } from 'react';
import { ArcGallery } from './ui/arc-gallery';

const DESIGN_GLOB = import.meta.glob('../assets/designs/*/cover.webp', {
  eager: true,
  import: 'default',
});

const SAMPLE_TITLES = [
  'Royal Palace',
  'Udaipur Vows',
  'Marigold Mehndi',
  'Celestial Night',
  'Heritage Mandap',
  'Blush Garden',
  'Golden Haveli',
  'Lotus Courtyard',
  'Emerald Sangeet',
  'Ivory Minimal',
  'Jaipur Pink',
  'Velvet Reception',
  'Rosewater Nikah',
  'Sunset Shore',
  'Peacock Courtyard',
  'Saffron Haldi',
  'Moonlit Baraat',
  'Orchid Pavilion',
  'Kundan Classic',
  'Starlight Finale',
];

/**
 * Picks one random image from each subfolder inside src/assets/designs.
 */
function buildSampleItems() {
  const byFolder = {};

  for (const [path, src] of Object.entries(DESIGN_GLOB)) {
    const match = path.match(/designs\/([^/]+)\//);
    if (!match) continue;
    const folder = match[1];
    if (!byFolder[folder]) byFolder[folder] = [];
    byFolder[folder].push(src);
  }

  return Object.keys(byFolder)
    .sort()
    .map((folder, index) => {
      const files = byFolder[folder];
      const randomImg = files[Math.floor(Math.random() * files.length)];
      return {
        image: randomImg,
        title: SAMPLE_TITLES[index % SAMPLE_TITLES.length],
        href: '#contact',
      };
    });
}

/**
 * Interactive WebGL2 Samples carousel with left/right arrows, keyboard navigation,
 * and active sample title + CTA centered below the cards.
 */
const SamplesSection = ({ theme = 'light' }) => {
  const items = useMemo(() => buildSampleItems(), []);
  const galleryRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isDark = theme === 'dark';

  const activeItem = items[activeIndex] ?? items[0];

  // Auto-advance carousel every 2 seconds when not hovered/interacting
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      galleryRef.current?.step(1);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Keyboard ArrowLeft / ArrowRight support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') {
        galleryRef.current?.step(-1);
      } else if (e.key === 'ArrowRight') {
        galleryRef.current?.step(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="samples"
      className="scroll-mt-16 border-t border-[#eadcdf]/70 bg-[#fff5f7] px-4 py-12 transition-colors duration-300 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Heading & Intro Line */}
        <div className="mb-4 flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
            Curated Collection
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#431c29] sm:text-4xl dark:text-[#fbf4f6]">
            Handcrafted Wedding Invitation Designs
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#6e5a61] dark:text-[#b8a3aa]">
            Swipe, drag, or use the arrows to preview interactive wedding websites tailored for every ritual.
          </p>
        </div>

        {/* Carousel Frame with Left & Right Arrow Buttons */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
        >
          <ArcGallery
            ref={galleryRef}
            items={items}
            curve={1}
            split={1}
            parallax={1}
            ratio={0.68}
            onActiveChange={setActiveIndex}
            cursor={
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full text-[12px] font-semibold shadow-[0_16px_36px_-12px_rgba(0,0,0,0.45)] ${
                  isDark ? 'bg-[#f2f2f2] text-[#111111]' : 'bg-[#c42352] text-white'
                }`}
              >
                Drag
              </span>
            }
          />

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => galleryRef.current?.step(-1)}
            aria-label="Previous sample"
            className="absolute top-1/2 left-2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#eadcdf] bg-white/95 text-[#c42352] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white sm:left-4 dark:border-[#3b2730] dark:bg-[#1f151a]/90 dark:text-[#f47299] dark:hover:bg-[#2a1d24]"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => galleryRef.current?.step(1)}
            aria-label="Next sample"
            className="absolute top-1/2 right-2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#eadcdf] bg-white/95 text-[#c42352] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white sm:right-4 dark:border-[#3b2730] dark:bg-[#1f151a]/90 dark:text-[#f47299] dark:hover:bg-[#2a1d24]"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Bottom Active Sample Info + CTA + Pagination Dots */}
        <div className="mt-2 flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c42352] uppercase dark:text-[#f46b94]">
            Wedding Website
          </p>

          <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[#2d1f24] sm:text-3xl dark:text-[#fbf4f6]">
            {activeItem?.title}
          </h3>

          {/* Pagination Dots */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => galleryRef.current?.goTo(idx)}
                  aria-label={`View ${item.title}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-[#e13d6c] dark:bg-[#f46b94]'
                      : 'w-1.5 bg-[#e13d6c]/25 hover:bg-[#e13d6c]/55 dark:bg-[#f46b94]/25 dark:hover:bg-[#f46b94]/55'
                  }`}
                />
              );
            })}
          </div>

          {/* Helper Line */}
          <p className="mt-3 text-xs text-[#7c616a] dark:text-[#a8949b]">
            Drag or use arrow keys to explore all wedding website samples
          </p>
        </div>
      </div>
    </section>
  );
};

export default SamplesSection;
