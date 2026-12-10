/**
 * Reusable quick-navigation card with a trailing rose arrow.
 */
const QuickLinkCard = ({ label, href = '#samples', onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group flex items-center justify-between rounded-2xl border border-[#eadcdf]/90 bg-white/85 px-8 py-5 text-sm font-medium text-[#3b2930] shadow-[0_6px_24px_-8px_rgba(45,31,36,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e13d6c]/45 hover:shadow-[0_14px_30px_-10px_rgba(225,61,108,0.22)] sm:px-9 sm:py-6 dark:border-[#35232b] dark:bg-[#1e1419]/85 dark:text-[#f2e4e8] dark:shadow-[0_6px_24px_-8px_rgba(0,0,0,0.45)] dark:hover:border-[#f05481]/50"
    >
      <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="text-base text-[#e13d6c] transition-transform duration-300 group-hover:translate-x-1.5 dark:text-[#f47299]"
      >
        →
      </span>
    </a>
  );
};

export default QuickLinkCard;
