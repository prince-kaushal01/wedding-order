import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import logoLight from '../assets/logo-light.png';
import logoDark from '../assets/logo-dark.webp';

const SOCIAL_ACCOUNTS = [
  {
    name: 'Instagram',
    handle: '@pryaxis.ai',
    href: 'https://www.instagram.com/pryaxis.ai?knvt=MWpudjVhNjZjenAxeA==',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    handle: '+91 96255 63057',
    href: 'https://wa.me/919625563057',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'pryaxis.official@gmail.com',
    href: `mailto:pryaxis.official@gmail.com?subject=${encodeURIComponent(
      'Wedding Invitation Enquiry'
    )}&body=${encodeURIComponent(
      'Hi Pryaxis Team,\n\nI would like to enquire about a custom wedding invitation. Here are my details:\n\n• Bride & Groom Names: \n• Service Interested In (Website / Video / PDF / Combo): \n• Wedding / Event Date: \n• City / Venue: \n• WhatsApp / Phone Number: \n• Preferred Sample / Notes: \n\nLooking forward to hearing from you!'
    )}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const MARQUEE_ITEMS = [
  'Wedding Websites',
  'Invitation Videos',
  "Invitation PDF's",
  'Custom Invites',
  'Live RSVP',
  'Made in India',
];

/**
 * Unique theme-adaptive Footer featuring a gentle GSAP marquee ribbon,
 * brand logo & description on the left, interactive social pills on the right,
 * and a copyright bar at the bottom.
 */
const Footer = () => {
  const footerRef = useRef(null);
  const marqueeRef = useRef(null);
  const currentYear = new Date().getFullYear();

  useGSAP(
    () => {
      if (!marqueeRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#eadcdf]/80 bg-[#fff5f7] text-[#2d1f24] transition-colors duration-300 dark:border-[#2e1e25] dark:bg-[#160f13] dark:text-[#fbf4f6]"
    >
      {/* Top Marquee Ribbon */}
      <div className="overflow-hidden border-b border-[#eadcdf]/70 bg-white/60 py-3 backdrop-blur-xs dark:border-[#2e1e25] dark:bg-[#1d1318]/70">
        <div ref={marqueeRef} className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-[11px] font-semibold tracking-[0.26em] text-[#8a6d76] uppercase dark:text-[#b8a3aa]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#e13d6c] dark:text-[#f46b94]">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-[1380px] px-6 pt-14 pb-8 sm:px-12 lg:px-2">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          {/* Left Side: Logo + Short Description */}
          <div className="max-w-md">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-3 focus:outline-none"
              aria-label="Back to top"
            >
              <img
                src={logoLight}
                alt="Brand Logo"
                className="block h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-16 dark:hidden"
              />
              <img
                src={logoDark}
                alt="Brand Logo"
                className="hidden h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-16 dark:block"
              />
              <span className="rounded-full border border-[#eadcdf] bg-white/80 px-3 py-1 text-[10px] font-semibold tracking-widest text-[#c42352] uppercase transition-colors group-hover:border-[#e13d6c]/50 dark:border-[#35232b] dark:bg-[#22171c] dark:text-[#f47299]">
                Back to top ↑
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#6e5a61] sm:text-[15px] dark:text-[#b8a3aa]">
              We craft interactive wedding invitation websites, cinematic invitation videos, and
              bespoke digital PDFs—designed around the people and moments you love.
            </p>
          </div>

          {/* Right Side: Interactive Social Media Pills */}
          <div className="w-full max-w-xs">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#c42352] uppercase lg:text-right dark:text-[#f46b94]">
              Follow &amp; Connect
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              {SOCIAL_ACCOUNTS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-[#eadcdf] bg-white/90 px-4 py-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e13d6c]/50 hover:shadow-[0_12px_28px_-10px_rgba(225,61,108,0.25)] dark:border-[#35232b] dark:bg-[#1f151a]/90 dark:hover:border-[#f05481]/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fdf1f4] text-[#c42352] transition-colors duration-300 group-hover:bg-[#e13d6c] group-hover:text-white dark:bg-[#2a1b22] dark:text-[#f47299] dark:group-hover:bg-[#f05481] dark:group-hover:text-white">
                      {social.icon}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                        {social.name}
                      </p>
                      <p className="text-[11px] text-[#7c616a] dark:text-[#a8949b]">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-sm text-[#c42352] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#f47299]"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#eadcdf]/80 pt-6 text-xs text-[#7c616a] sm:flex-row dark:border-[#2e1e25] dark:text-[#9c878e]">
          <p>&copy; {currentYear} Wedding Invitations. All rights reserved.</p>
          <p className="font-display text-sm italic text-[#c42352] dark:text-[#f47299]">
            Crafted with love in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
