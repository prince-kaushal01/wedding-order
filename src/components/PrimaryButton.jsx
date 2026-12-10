/**
 * Glossy rose-pink pill CTA button inspired by the reference design.
 */
const PrimaryButton = ({ children, href, onClick, className = '' }) => {
  const baseClasses =
    'relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#f46b94] via-[#e13d6c] to-[#c42352] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_rgba(225,61,108,0.55),inset_0_1px_1px_rgba(255,255,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(225,61,108,0.7),inset_0_1px_1px_rgba(255,255,255,0.65)] active:translate-y-0 active:scale-[0.98]';

  const shineLayer = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/40 to-transparent"
    />
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${baseClasses} ${className}`}>
        {shineLayer}
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${baseClasses} ${className}`}>
      {shineLayer}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default PrimaryButton;
