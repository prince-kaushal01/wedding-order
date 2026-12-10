import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FAQS = [
  {
    question: 'What should I know before choosing an invitation service?',
    answer:
      'All our invitations are mobile-first and WhatsApp-ready. Sample-based wedding websites take 3–5 days, custom wedding websites take 7–10 days, and invitation videos or PDFs take 2–4 days. You can browse our Samples section before placing an enquiry.',
  },
  {
    question: 'How much does a wedding video invitation cost in India?',
    answer:
      'Wedding invitation videos start from ₹1,499 for ready-to-customize templates and scale up depending on custom illustrations, 3D animations, caricature characters, and personalized voiceovers.',
  },
  {
    question: 'How much does a mobile wedding website with RSVP cost?',
    answer:
      'Mobile-first wedding websites with interactive event schedules, Google Maps venue pins, countdowns, and live RSVP tracking start from ₹3,499 for sample themes and ₹6,999+ for fully bespoke builds.',
  },
  {
    question: 'What is included in a multi-event wedding website?',
    answer:
      'Every wedding website includes your couple story, event-by-event itinerary (Haldi, Mehndi, Sangeet, Wedding, Reception), dress code guides, one-tap venue directions, photo gallery, background music, and an instant RSVP form.',
  },
  {
    question: 'Can you add a personalised song or voiceover to our invite?',
    answer:
      'Yes! We can embed your favorite romantic track into your wedding website or produce a custom studio voiceover and background score for your invitation video.',
  },
  {
    question: 'Will the invitation website work smoothly on phones and WhatsApp?',
    answer:
      'Absolutely. Over 90% of guests open invites on WhatsApp, so every website includes a custom WhatsApp preview card, ultra-fast mobile loading, and clean typography on both Android and iPhone screens.',
  },
  {
    question: 'Can we get both an invitation video and a matching PDF card?',
    answer:
      'Yes, our combo bundles pair a high-definition WhatsApp invitation video with a matching multi-page PDF invite and website so your entire wedding stationery shares one cohesive theme.',
  },
  {
    question: 'How many revisions are included after the first draft?',
    answer:
      'Every order includes 2–3 rounds of text, timing, photo, and music revisions so names, dates, venue timings, and family blessings are 100% accurate before you share.',
  },
  {
    question: 'Do you support regional languages or bilingual invitations?',
    answer:
      'Yes, we craft invitations in English, Hindi, Punjabi, Gujarati, Marathi, Tamil, Telugu, and bilingual formats—just share your preferred script and wording.',
  },
  {
    question: 'How do guests submit their RSVP and how do we track it?',
    answer:
      'Guests tap the RSVP button right inside the website to confirm attendance, headcount, and meal or stay preferences. Responses are synced directly to your private Google Sheet or WhatsApp.',
  },
  {
    question: 'How do I book my slot and get started?',
    answer:
      'Simply click "Get in Touch" or message us on WhatsApp with your wedding date, chosen sample style, and event list. We lock your slot and share a quick onboarding checklist within minutes.',
  },
];

const FaqItem = ({ item, isOpen, onToggle }) => {
  const bodyRef = useRef(null);
  const innerRef = useRef(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      const body = bodyRef.current;
      const inner = innerRef.current;
      if (!body || !inner) return;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        gsap.set(body, {
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        });
        return;
      }

      gsap.killTweensOf([body, inner]);

      if (isOpen) {
        gsap.fromTo(
          body,
          { height: body.offsetHeight, opacity: 0 },
          {
            height: inner.scrollHeight,
            opacity: 1,
            duration: 0.42,
            ease: 'power3.out',
            onComplete: () => gsap.set(body, { height: 'auto' }),
          }
        );
        gsap.fromTo(
          inner,
          { y: -6 },
          { y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform' }
        );
      } else {
        gsap.fromTo(
          body,
          { height: body.offsetHeight, opacity: 1 },
          {
            height: 0,
            opacity: 0,
            duration: 0.32,
            ease: 'power2.inOut',
          }
        );
      }
    },
    { dependencies: [isOpen] }
  );

  return (
    <div className="border-b border-[#eadcdf]/80 dark:border-[#2e1e25]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left focus:outline-none"
      >
        <span
          className={`font-display text-xl font-medium tracking-tight transition-colors duration-200 sm:text-2xl ${
            isOpen
              ? 'text-[#c42352] dark:text-[#f47299]'
              : 'text-[#2d1f24] group-hover:text-[#c42352] dark:text-[#fbf4f6] dark:group-hover:text-[#f47299]'
          }`}
        >
          {item.question}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#c42352] transition-transform duration-300 dark:text-[#f47299] ${
            isOpen ? 'rotate-180 bg-[#e13d6c]/10 dark:bg-[#f46b94]/15' : 'rotate-0'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4.5 w-4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      <div ref={bodyRef} className="overflow-hidden">
        <div ref={innerRef} className="pb-6 pr-10">
          <p className="text-sm leading-relaxed text-[#6e5a61] sm:text-[15px] dark:text-[#b8a3aa]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Editorial FAQ section with sticky left header and GSAP-animated accordion.
 */
const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-t border-[#eadcdf]/70 bg-[#fffbfa] px-4 py-20 transition-colors duration-300 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:bg-[#120d10]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[1.08] font-semibold tracking-tight text-[#2d1f24] sm:text-5xl dark:text-[#fbf4f6]">
              Straight answers, before you start
            </h2>
            <a
              href="https://wa.me/919625563057?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20wedding%20invitations."
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c42352] transition-colors hover:text-[#e13d6c] dark:text-[#f47299]"
            >
              <span>Ask on WhatsApp</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right Accordion Column */}
        <div className="border-t border-[#eadcdf]/80 lg:col-span-8 dark:border-[#2e1e25]">
          {FAQS.map((item, idx) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
