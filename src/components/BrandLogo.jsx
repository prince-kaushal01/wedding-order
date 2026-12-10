import logoLight from '../assets/logo-light.png';
import logoDark from '../assets/logo-dark.webp';

/**
 * Brand logo displayed in the navbar, switching between light and dark variants.
 */
const BrandLogo = ({ onClick }) => {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group inline-flex items-center select-none focus:outline-none"
      aria-label="Home"
    >
      <img
        src={logoLight}
        alt="Brand Logo"
        className="block h-11 w-auto max-w-[160px] rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 dark:hidden"
      />
      <img
        src={logoDark}
        alt="Brand Logo"
        className="hidden h-11 w-auto max-w-[160px] rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 dark:block"
      />
    </a>
  );
};

export default BrandLogo;
