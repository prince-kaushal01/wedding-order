import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/**
 * Interactive pill button that toggles between light and dark themes.
 */
const ThemeToggle = ({ theme, onToggle }) => {
  const iconRef = useRef(null);
  const isDark = theme === 'dark';

  useGSAP(
    () => {
      if (!iconRef.current) return;
      gsap.fromTo(
        iconRef.current,
        { rotate: isDark ? -90 : 90, scale: 0.7, opacity: 0.5 },
        { rotate: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.7)' }
      );
    },
    { dependencies: [theme] }
  );

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="group relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#eadcdf] bg-white px-3.5 text-sm font-semibold text-[#3b2930] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e13d6c]/40 hover:shadow-md active:translate-y-0 dark:border-[#3b2730] dark:bg-[#23181d] dark:text-[#f4e8ec] dark:hover:border-[#f05481]/50"
    >
      <span ref={iconRef} className="flex h-5 w-5 items-center justify-center">
        {isDark ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4.5 w-4.5 text-[#f7c873]"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4.5 w-4.5 text-[#c42352]"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </span>
      <span className="hidden text-xs tracking-wide uppercase sm:inline">
        {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  );
};

export default ThemeToggle;
