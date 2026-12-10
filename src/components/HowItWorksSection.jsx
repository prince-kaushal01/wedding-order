import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const STEPS = [
  {
    number: '01',
    title: 'Share Your Details',
    description:
      'Tell us about your celebration, events, names and the moments that matter.',
    tag: '5 min brief',
  },
  {
    number: '02',
    title: 'Choose Your Style',
    description:
      'Pick a sample you love or share a mood and references with our team.',
    tag: '20+ themes',
  },
  {
    number: '03',
    title: 'We Create Magic',
    description:
      'We write, design, build and polish every detail around your story.',
    tag: 'Custom craft',
  },
  {
    number: '04',
    title: 'Delivered With Love',
    description:
      'Review the final experience and share it easily with every guest.',
    tag: 'Ready to share',
  },
];

/**
 * "How it works" section with a continuous GSAP-animated progressive beam
 * traveling automatically from 01 to 04, blinking each circle on contact.
 */
const HowItWorksSection = () => {
  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const mobileBarRef = useRef(null);
  const orbRefs = useRef([]);
  const mobileOrbRefs = useRef([]);
  const [reachedStep, setReachedStep] = useState(0);

  // Continuous automatic GSAP progression from step 01 -> 02 -> 03 -> 04
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setReachedStep(STEPS.length - 1);
        return;
      }

      const triggerBlink = (index) => {
        setReachedStep(index);
        [orbRefs.current[index], mobileOrbRefs.current[index]].forEach((el) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { scale: 1, filter: 'brightness(1)' },
            {
              scale: 1.22,
              filter: 'brightness(1.35)',
              duration: 0.2,
              yoyo: true,
              repeat: 1,
              ease: 'power2.out',
              clearProps: 'filter,scale',
            }
          );
        });
      };

      const tl = gsap.timeline({ repeat: -1 });
      const targets = [barRef.current, mobileBarRef.current].filter(Boolean);

      // Start at step 01
      tl.set(barRef.current, { width: '0%' })
        .set(mobileBarRef.current, { height: '0%' })
        .call(() => triggerBlink(0))
        .to({}, { duration: 1.1 });

      // Travel to 02, 03, 04
      for (let i = 1; i < STEPS.length; i++) {
        const pct = `${(i / (STEPS.length - 1)) * 100}%`;
        if (barRef.current) {
          tl.to(barRef.current, { width: pct, duration: 1.5, ease: 'power1.inOut' });
        }
        if (mobileBarRef.current) {
          tl.to(
            mobileBarRef.current,
            { height: pct, duration: 1.5, ease: 'power1.inOut' },
            barRef.current ? '<' : '>'
          );
        }
        tl.call(() => triggerBlink(i)).to({}, { duration: 1.1 });
      }

      // Brief fade/reset before looping back to 01
      if (targets.length) {
        tl.to(targets, { opacity: 0, duration: 0.35, ease: 'power1.out' })
          .set(barRef.current, { width: '0%' })
          .set(mobileBarRef.current, { height: '0%' })
          .set(targets, { opacity: 1 });
      }
    },
    { scope: sectionRef }
  );

  // Subtle entrance reveal for header & step cards
  useGSAP(
    () => {
      gsap.from('.hiw-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="scroll-mt-16 border-t border-[#eadcdf]/70 bg-[#fffbfa] px-4 py-20 transition-colors duration-300 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:bg-[#120d10]"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="hiw-reveal mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
            How It Works
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#2d1f24] sm:text-5xl dark:text-[#fbf4f6]">
            Simple steps. Beautiful results.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6e5a61] sm:text-base dark:text-[#b8a3aa]">
            Follow your story from the first detail to the final share-ready experience.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hiw-reveal relative mt-16 hidden md:block">
          {/* Base Track connecting center of step 01 to step 04 */}
          <div
            aria-hidden="true"
            className="absolute top-8 right-[12.5%] left-[12.5%] h-[2px] rounded-full bg-[#e13d6c]/15 dark:bg-[#f46b94]/15"
          >
            {/* Animated Progressive Beam */}
            <div
              ref={barRef}
              style={{ width: '0%' }}
              className="relative h-full rounded-full bg-gradient-to-r from-[#f48fb1] via-[#e13d6c] to-[#c42352] shadow-[0_0_16px_rgba(225,61,108,0.65)]"
            >
              {/* Glowing Comet Tip */}
              <span className="absolute top-1/2 right-0 h-3.5 w-3.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e13d6c] shadow-[0_0_18px_5px_rgba(225,61,108,0.65)] ring-4 ring-white/80 dark:ring-[#120d10]/80" />
            </div>
          </div>

          {/* 4 Step Columns */}
          <div className="grid grid-cols-4 gap-6">
            {STEPS.map((step, index) => {
              const isReached = index <= reachedStep;
              const isCurrent = index === reachedStep;

              return (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center select-none"
                >
                  {/* Glossy Rose Orb */}
                  <div
                    ref={(el) => {
                      orbRefs.current[index] = el;
                    }}
                    className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full p-1 transition-all duration-500 ${
                      isCurrent
                        ? 'scale-110 bg-white shadow-[0_0_32px_6px_rgba(225,61,108,0.28)] dark:bg-[#1e1419] dark:shadow-[0_0_32px_6px_rgba(244,107,148,0.28)]'
                        : isReached
                          ? 'bg-white shadow-[0_6px_20px_rgba(225,61,108,0.18)] dark:bg-[#1e1419]'
                          : 'bg-white/90 shadow-sm dark:bg-[#1b1317]'
                    }`}
                  >
                    <div
                      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full text-sm font-semibold transition-all duration-500 ${
                        isReached
                          ? 'bg-gradient-to-b from-[#f46b94] via-[#e13d6c] to-[#c42352] text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]'
                          : 'bg-[#fdf1f4] text-[#9e7784] dark:bg-[#2a1b22] dark:text-[#b89ca5]'
                      }`}
                    >
                      {isReached && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/40 to-transparent"
                        />
                      )}
                      <span className="font-display relative z-10 text-base font-bold tracking-wider">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Step Tag */}
                  <span
                    className={`mt-5 inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-widest uppercase transition-colors duration-300 ${
                      isCurrent
                        ? 'bg-[#e13d6c]/12 text-[#c42352] dark:bg-[#f46b94]/18 dark:text-[#f47299]'
                        : 'bg-transparent text-[#9c828b] dark:text-[#8a727a]'
                    }`}
                  >
                    {step.tag}
                  </span>

                  {/* Step Title */}
                  <h3
                    className={`font-display mt-2 text-2xl font-semibold tracking-tight transition-colors duration-300 ${
                      isCurrent
                        ? 'text-[#2d1f24] dark:text-[#fbf4f6]'
                        : isReached
                          ? 'text-[#432c34] dark:text-[#e6d5da]'
                          : 'text-[#6e5a61] dark:text-[#9c878e]'
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-[#6e5a61] sm:text-sm dark:text-[#a8949b]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="hiw-reveal relative mt-12 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-7 w-[2px] rounded-full bg-[#e13d6c]/15 dark:bg-[#f46b94]/15"
          >
            <div
              ref={mobileBarRef}
              style={{ height: '0%' }}
              className="w-full rounded-full bg-gradient-to-b from-[#f48fb1] via-[#e13d6c] to-[#c42352] shadow-[0_0_12px_rgba(225,61,108,0.6)]"
            />
          </div>

          <div className="space-y-8">
            {STEPS.map((step, index) => {
              const isReached = index <= reachedStep;
              const isCurrent = index === reachedStep;

              return (
                <div
                  key={step.number}
                  className="relative flex w-full items-start gap-5 text-left select-none"
                >
                  <div
                    ref={(el) => {
                      mobileOrbRefs.current[index] = el;
                    }}
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full p-1 transition-all duration-300 ${
                      isCurrent
                        ? 'bg-white shadow-[0_0_24px_4px_rgba(225,61,108,0.28)] dark:bg-[#1e1419]'
                        : 'bg-white dark:bg-[#1b1317]'
                    }`}
                  >
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-full text-sm font-bold ${
                        isReached
                          ? 'bg-gradient-to-b from-[#f46b94] via-[#e13d6c] to-[#c42352] text-white'
                          : 'bg-[#fdf1f4] text-[#9e7784] dark:bg-[#2a1b22] dark:text-[#b89ca5]'
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>

                  <div className="pt-1">
                    <span className="text-[10px] font-semibold tracking-widest text-[#c42352] uppercase dark:text-[#f47299]">
                      {step.tag}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6e5a61] dark:text-[#a8949b]">
                      {step.description}
                    </p>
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

export default HowItWorksSection;
