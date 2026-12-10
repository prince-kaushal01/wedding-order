import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import PrimaryButton from './PrimaryButton';

const NAV_LINKS = [
  { label: 'Samples', href: '#samples' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
  { label: 'Wedding Invite', href: '/wedding-invites', isRoute: true, hasArrow: true },
  { label: 'Wedding Video', href: '/wedding-videos', isRoute: true, hasArrow: true },
];

const Navbar = ({ theme, onToggleTheme }) => {
  const navRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Staggered GSAP entrance for navbar sections
  useGSAP(
    () => {
      gsap.from('.nav-animate', {
        y: -14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: navRef }
  );

  // Animate mobile drawer open/close
  useGSAP(
    () => {
      if (!mobileDrawerRef.current) return;
      if (mobileMenuOpen) {
        gsap.fromTo(
          mobileDrawerRef.current,
          { height: 0, opacity: 0 },
          { height: 'auto', opacity: 1, duration: 0.32, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [mobileMenuOpen] }
  );

  // Track scroll position only for sticky navbar elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const href = typeof link === 'string' ? link : link.href;
    const isRoute = typeof link === 'object' && link.isRoute;

    if (isRoute) {
      navigate(href);
      return;
    }

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: href } });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#eadcdf]/80 bg-[#fffbfa]/90 shadow-[0_8px_30px_rgba(45,31,36,0.06)] backdrop-blur-md dark:border-[#35232b]/80 dark:bg-[#120d10]/90 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-[#fffbfa]/75 backdrop-blur-sm dark:bg-[#120d10]/75'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-3"
      >
        {/* Section 1 (Left): Logo */}
        <div className="nav-animate flex shrink-0 items-center xl:flex-1 xl:justify-start">
          <BrandLogo
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (location.pathname !== '/') {
                navigate('/');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          />
        </div>

        {/* Section 2 (Center): Clickable Navigation Links */}
        <ul className="hidden items-center justify-center gap-1 xl:flex xl:gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="nav-animate">
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 hover:text-[#e13d6c] dark:hover:text-[#f47299] ${
                  link.isRoute && location.pathname === link.href
                    ? 'text-[#c42352] dark:text-[#f47299]'
                    : 'text-[#4a373e] dark:text-[#dfd0d5]'
                }`}
              >
                <span>{link.label}</span>
                {link.hasArrow && (
                  <span
                    aria-hidden="true"
                    className="inline-block text-[#e13d6c] transition-transform duration-200 group-hover:translate-x-1 dark:text-[#f47299]"
                  >
                    →
                  </span>
                )}
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#e13d6c] to-[#c89b54] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Section 3 (Right): Theme Switcher + Get in Touch Button */}
        <div className="nav-animate flex shrink-0 items-center justify-end gap-2.5 sm:gap-3 xl:flex-1">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <PrimaryButton
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="px-4 py-2 text-xs sm:px-6 sm:py-2.5 sm:text-sm"
          >
            Get in Touch
          </PrimaryButton>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#eadcdf] bg-white text-[#3b2930] transition-colors hover:border-[#e13d6c]/50 xl:hidden dark:border-[#3b2730] dark:bg-[#23181d] dark:text-[#f4e8ec]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          ref={mobileDrawerRef}
          className="overflow-hidden border-t border-[#eadcdf]/70 bg-[#fffbfa]/95 px-4 pb-5 pt-3 backdrop-blur-md xl:hidden dark:border-[#35232b] dark:bg-[#120d10]/95"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="flex items-center justify-between rounded-xl bg-white/70 px-3.5 py-2.5 text-sm font-medium text-[#4a373e] transition-colors hover:bg-[#e13d6c]/8 hover:text-[#e13d6c] dark:bg-[#1d1418] dark:text-[#dfd0d5] dark:hover:text-[#f47299]"
                >
                  <span>{link.label}</span>
                  {link.hasArrow && (
                    <span className="text-[#e13d6c] dark:text-[#f47299]">→</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
