import { lazy, Suspense, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import logoLight from '../assets/logo-light.png';
import logoDark from '../assets/logo-dark.webp';
import PrimaryButton from '../components/PrimaryButton';
import QuickLinkCard from '../components/QuickLinkCard';

const SamplesSection = lazy(() => import('../components/SamplesSection'));
const HowItWorksSection = lazy(() => import('../components/HowItWorksSection'));
const ReviewsSection = lazy(() => import('../components/ReviewsSection'));
const FaqSection = lazy(() => import('../components/FaqSection'));
const ContactScreen = lazy(() => import('../screen/ContactScreen'));

const SCROLLING_PHRASES = [
  'Wedding Invitations',
  'Invitation Videos',
  "Invitation PDF's",
  'Wedding Invitations',
];

const QUICK_LINKS = [
  { label: 'Wedding Invite', href: '/wedding-invites', isRoute: true },
  { label: 'Invitation Video', href: '/wedding-videos', isRoute: true },
  { label: 'Check Our Samples', href: '#samples' },
];

/**
 * Main landing page featuring the interactive Hero section.
 */
const HomePage = ({ theme = 'light' }) => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const tickerTrackRef = useRef(null);
  const tickerTlRef = useRef(null);

  useGSAP(
    () => {
      // Staggered entrance for center hero elements
      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Seamless bottom-to-top auto-scrolling text timeline
      if (tickerTrackRef.current) {
        const tl = gsap.timeline({ repeat: -1 });
        tl.to(tickerTrackRef.current, { yPercent: -25, duration: 0.75, ease: 'power3.inOut', delay: 1.4 })
          .to(tickerTrackRef.current, { yPercent: -50, duration: 0.75, ease: 'power3.inOut', delay: 1.4 })
          .to(tickerTrackRef.current, { yPercent: -75, duration: 0.75, ease: 'power3.inOut', delay: 1.4 })
          .set(tickerTrackRef.current, { yPercent: 0 });
        tickerTlRef.current = tl;
      }
    },
    { scope: heroRef }
  );

  return (
    <main id="top" className="w-full overflow-x-clip">
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-72px)] w-full items-center justify-center px-4 py-14 sm:px-6 lg:px-10"
      >
        {/* Ambient radial glow background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(244,180,200,0.28),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(225,61,108,0.16),transparent_70%)]"
        />

        {/* Center Hero Content */}
        <div className="relative z-30 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Eyebrow */}
          <p className="hero-reveal -mt-6 mb-4 text-[11px] font-semibold tracking-[0.26em] text-[#7c616a] uppercase dark:text-[#c7b0b7]">
            Made in India · Celebrated Everywhere
          </p>

          {/* Centered Brand Logo */}
          <div className="hero-reveal mt-4">
            <img
              src={logoLight}
              alt="Brand Logo"
              className="block h-20 w-auto object-contain sm:h-24 dark:hidden"
            />
            <img
              src={logoDark}
              alt="Brand Logo"
              className="hidden h-20 w-auto object-contain sm:h-24 dark:block"
            />
          </div>

          {/* Headline + Auto-Scrolling Bottom-to-Top Text */}
          <h1 className="hero-reveal font-display mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-[#431c29] sm:text-6xl dark:text-[#fbf4f6]">
            <span className="block">We craft</span>
            <span
              onMouseEnter={() => tickerTlRef.current?.pause()}
              onMouseLeave={() => tickerTlRef.current?.resume()}
              className="relative mt-1 inline-block h-[1.22em] overflow-hidden align-top text-[#c42352] dark:text-[#f46b94]"
              aria-live="polite"
            >
              <span ref={tickerTrackRef} className="flex flex-col will-change-transform">
                {SCROLLING_PHRASES.map((phrase, idx) => (
                  <span
                    key={`${phrase}-${idx}`}
                    className="flex h-[1.22em] items-center justify-center whitespace-nowrap"
                  >
                    {phrase}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#5c474e] sm:text-base dark:text-[#c7b2b9]">
            Invitations, websites and video invites—made around the people and moments you love.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="hero-reveal mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <PrimaryButton href="#services" className="px-7 py-3 text-sm">
              Explore Services
            </PrimaryButton>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#eadcdf] bg-white px-7 py-3 text-sm font-semibold text-[#3b2930] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e13d6c]/45 hover:shadow-md active:translate-y-0 dark:border-[#3b2730] dark:bg-[#1f151a] dark:text-[#f4e8ec] dark:hover:border-[#f05481]/50"
            >
              Get in Touch
            </a>
          </div>

          {/* Bottom 3 Quick-Action Cards */}
          <div className="hero-reveal mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {QUICK_LINKS.map((item) => (
              <QuickLinkCard
                key={item.label}
                label={item.label}
                href={item.href}
                onClick={
                  item.isRoute
                    ? (e) => {
                        e.preventDefault();
                        navigate(item.href);
                      }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="h-[520px]" id="samples" />}>
        <SamplesSection theme={theme} />
      </Suspense>
      <Suspense fallback={<div className="h-[360px]" id="how-it-works" />}>
        <HowItWorksSection />
      </Suspense>
      <Suspense fallback={<div className="h-[420px]" id="reviews" />}>
        <ReviewsSection />
      </Suspense>
      <Suspense fallback={<div className="h-[420px]" id="faq" />}>
        <FaqSection />
      </Suspense>
      <Suspense fallback={<div className="h-[500px]" id="contact" />}>
        <ContactScreen />
      </Suspense>
    </main>
  );
};

export default HomePage;
