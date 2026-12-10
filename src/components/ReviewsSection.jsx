import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const REVIEWS = [
  {
    quote:
      'Every single guest messaged us about our wedding website! The animated story timeline, venue maps, and custom music felt straight out of a fairytale.',
    name: 'Aarav & Meera',
    city: 'Udaipur',
    service: 'Royal Palace Website',
    date: 'Nov 2025',
    initials: 'AM',
    accent: 'from-[#f46b94] to-[#c42352]',
  },
  {
    quote:
      'Our save-the-date invitation video gave everyone goosebumps. The transitions, calligraphy, and voiceover were delivered in just two days and looked cinematic.',
    name: 'Rohan & Ananya',
    city: 'Jaipur',
    service: 'Cinematic Invitation Video',
    date: 'Dec 2025',
    initials: 'RA',
    accent: 'from-[#d99b52] to-[#b0732d]',
  },
  {
    quote:
      'We ordered both the multi-event website and WhatsApp video invite. Managing Haldi, Sangeet, and Reception RSVPs became effortless for both families.',
    name: 'Kabir & Zara',
    city: 'Mumbai',
    service: 'Web + Video Suite',
    date: 'Jan 2026',
    initials: 'KZ',
    accent: 'from-[#9d50bb] to-[#6e2d8a]',
  },
  {
    quote:
      'The interactive PDF and video invite matched our physical card colors down to the exact gold foil tone. Our relatives could not stop replaying it!',
    name: 'Vikram & Nisha',
    city: 'New Delhi',
    service: 'Heritage Video & PDF',
    date: 'Feb 2026',
    initials: 'VN',
    accent: 'from-[#e13d6c] to-[#9b1b42]',
  },
  {
    quote:
      'Clean, fast, and zero clutter—guests opened the link on their phones and immediately had dress codes, hotel tips, and one-tap Google Maps directions.',
    name: 'Aditya & Priya',
    city: 'Goa',
    service: 'Destination Wedding Site',
    date: 'Feb 2026',
    initials: 'AP',
    accent: 'from-[#3b8288] to-[#21575c]',
  },
  {
    quote:
      'Worth every rupee. From our engagement video to the final wedding website, the team captured our story with so much warmth and creativity.',
    name: 'Siddharth & Kavya',
    city: 'Bengaluru',
    service: 'Bespoke Invitation Video',
    date: 'Mar 2026',
    initials: 'SK',
    accent: 'from-[#c86d51] to-[#964228]',
  },
];

/**
 * Interactive split Reviews section with a draggable 3D stacked card deck
 * that auto-advances every 6 seconds (without stopping on hover).
 */
const ReviewsSection = () => {
  const sectionRef = useRef(null);
  const textGroupRef = useRef(null);
  const frontCardRef = useRef(null);
  const progressRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, dx: 0, pointerId: -1, animatingOut: false });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeReview = REVIEWS[activeIndex];

  // Auto-advance every 6 seconds continuously (hover does not pause it)
  useEffect(() => {
    if (isDragging) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isDragging, activeIndex]);

  // GSAP entrance animations when activeIndex changes
  useGSAP(
    () => {
      if (textGroupRef.current) {
        gsap.fromTo(
          textGroupRef.current.querySelectorAll('.rev-txt'),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      if (frontCardRef.current) {
        dragRef.current.animatingOut = false;
        gsap.fromTo(
          frontCardRef.current,
          { x: 36, y: 14, rotate: 4, scale: 0.93, opacity: 0.55 },
          {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 6,
            ease: 'none',
            transformOrigin: 'left center',
          }
        );
      }
    },
    { dependencies: [activeIndex], scope: sectionRef }
  );

  // Send front card smoothly to the back of the stack and switch review
  const sendToBackAndAdvance = (direction = 1, throwDir = 1) => {
    const card = frontCardRef.current;
    if (!card || dragRef.current.animatingOut) return;
    dragRef.current.animatingOut = true;

    gsap.to(card, {
      x: throwDir * 170,
      y: 22,
      rotate: throwDir * 10,
      scale: 0.88,
      opacity: 0,
      duration: 0.34,
      ease: 'power2.in',
      onComplete: () => {
        setActiveIndex((prev) => (prev + direction + REVIEWS.length) % REVIEWS.length);
      },
    });
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 || dragRef.current.animatingOut) return;
    const card = frontCardRef.current;
    if (!card) return;

    dragRef.current.active = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.dx = 0;
    dragRef.current.pointerId = e.pointerId;
    card.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) return;
    const card = frontCardRef.current;
    if (!card) return;

    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.dx = dx;

    gsap.set(card, {
      x: dx,
      y: Math.abs(dx) * 0.08,
      rotate: dx * 0.055,
      scale: Math.max(0.92, 1 - Math.abs(dx) * 0.0004),
    });
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) return;
    const card = frontCardRef.current;
    const dx = dragRef.current.dx;
    dragRef.current.active = false;
    setIsDragging(false);

    if (card && card.hasPointerCapture(e.pointerId)) {
      card.releasePointerCapture(e.pointerId);
    }

    if (Math.abs(dx) > 65) {
      // Dragged past threshold -> send smoothly to back & switch review
      const dir = dx < 0 ? 1 : -1;
      sendToBackAndAdvance(dir, dx < 0 ? -1 : 1);
    } else if (Math.abs(dx) < 6) {
      // Quick click/tap -> flip smoothly to next
      sendToBackAndAdvance(1, 1);
    } else if (card) {
      // Snap back smoothly to center
      gsap.to(card, {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }
  };

  // Build visible 3-card stack from activeIndex
  const stackCards = [0, 1, 2].map((offset) => {
    const idx = (activeIndex + offset) % REVIEWS.length;
    return { ...REVIEWS[idx], offset, idx };
  });

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="scroll-mt-16 overflow-hidden border-t border-[#eadcdf]/70 bg-[#fff5f7] px-4 py-20 transition-colors duration-300 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:bg-[#160f13]"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Heading & Animated Active Quote */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
            Couple Love Notes
          </p>
          <h2 className="font-display mt-3 text-4xl leading-[1.1] font-semibold tracking-tight text-[#2d1f24] sm:text-5xl dark:text-[#fbf4f6]">
            Words from couples we&apos;ve celebrated with.
          </h2>

          {/* Animated Quote Readout */}
          <div ref={textGroupRef} className="mt-8 min-h-[190px]">
            <div className="rev-txt flex items-center gap-2 text-[#c89b54]">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1 text-xs font-semibold tracking-wider text-[#8a6d76] uppercase dark:text-[#b8a3aa]">
                {activeReview.service}
              </span>
            </div>

            <blockquote className="rev-txt font-display mt-4 text-2xl leading-snug font-medium text-[#2d1f24] sm:text-3xl dark:text-[#fbf4f6]">
              &ldquo;{activeReview.quote}&rdquo;
            </blockquote>

            <div className="rev-txt mt-5 flex items-center gap-3">
              <span className="text-sm font-semibold text-[#c42352] dark:text-[#f47299]">
                {activeReview.name}
              </span>
              <span className="text-xs text-[#9c828b] dark:text-[#8a727a]">•</span>
              <span className="text-xs text-[#6e5a61] dark:text-[#b8a3aa]">
                {activeReview.city} · {activeReview.date}
              </span>
            </div>
          </div>

          {/* 6-Second Progress Track + Couple Selector Chips */}
          <div className="mt-6 max-w-md">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#e13d6c]/15 dark:bg-[#f46b94]/15">
              <div
                ref={progressRef}
                className="h-full w-full bg-gradient-to-r from-[#f48fb1] via-[#e13d6c] to-[#c89b54]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {REVIEWS.map((rev, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={rev.name}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#e13d6c] text-white shadow-sm dark:bg-[#f05481]'
                        : 'border border-[#eadcdf] bg-white/80 text-[#6e5a61] hover:border-[#e13d6c]/45 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#1e1419] dark:text-[#b8a3aa] dark:hover:text-[#f47299]'
                    }`}
                  >
                    {rev.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Draggable 3D Stacked Card Deck */}
        <div className="relative flex min-h-[360px] items-center justify-center lg:col-span-6">
          <div className="relative h-[340px] w-full max-w-[420px] select-none">
            {stackCards
              .slice()
              .reverse()
              .map((card) => {
                const isFront = card.offset === 0;
                const offsetTransforms = [
                  'translate-x-0 translate-y-0 rotate-0 z-30 opacity-100',
                  'translate-x-4 translate-y-3 rotate-[4deg] z-20 opacity-85 scale-[0.96]',
                  '-translate-x-3 translate-y-6 -rotate-[4deg] z-10 opacity-65 scale-[0.92]',
                ];

                return (
                  <div
                    key={`${card.name}-${card.offset}`}
                    ref={isFront ? frontCardRef : null}
                    onPointerDown={isFront ? handlePointerDown : undefined}
                    onPointerMove={isFront ? handlePointerMove : undefined}
                    onPointerUp={isFront ? handlePointerUp : undefined}
                    onPointerCancel={isFront ? handlePointerUp : undefined}
                    className={`absolute inset-0 flex touch-pan-y flex-col justify-between rounded-3xl border border-[#eadcdf] bg-white p-7 shadow-[0_24px_55px_-16px_rgba(45,31,36,0.16)] transition-shadow duration-300 dark:border-[#35232b] dark:bg-[#1e1419] dark:shadow-[0_24px_55px_-16px_rgba(0,0,0,0.6)] ${
                      offsetTransforms[card.offset]
                    } ${
                      isFront
                        ? isDragging
                          ? 'cursor-grabbing shadow-[0_28px_65px_-14px_rgba(225,61,108,0.28)]'
                          : 'cursor-grab'
                        : 'pointer-events-none transition-all duration-500'
                    }`}
                  >
                    {/* Card Top: Avatar + Couple Info */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${card.accent} text-xs font-bold tracking-wider text-white shadow-sm`}
                        >
                          {card.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                            {card.name}
                          </p>
                          <p className="text-xs text-[#8a6d76] dark:text-[#a8949b]">{card.city}</p>
                        </div>
                      </div>

                      <span className="rounded-full bg-[#fdf1f4] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#c42352] uppercase dark:bg-[#2a1b22] dark:text-[#f47299]">
                        Verified
                      </span>
                    </div>

                    {/* Card Middle: Quote Snippet */}
                    <p className="font-display text-xl leading-relaxed font-medium text-[#3b2930] dark:text-[#f2e4e8]">
                      &ldquo;{card.quote}&rdquo;
                    </p>

                    {/* Card Bottom: Service + Drag Hint */}
                    <div className="flex items-center justify-between border-t border-[#eadcdf]/70 pt-4 text-xs dark:border-[#35232b]">
                      <span className="font-medium text-[#6e5a61] dark:text-[#b8a3aa]">
                        {card.service}
                      </span>
                      <span className="font-semibold text-[#e13d6c] dark:text-[#f46b94]">
                        Hold &amp; drag →
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
