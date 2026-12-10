import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import WeddingInviteCard from '../components/WeddingInviteCard';
import PrimaryButton from '../components/PrimaryButton';

import d1First from '../assets/invite-design/design1/1st.jpeg';
import d1Second from '../assets/invite-design/design1/2nd.jpeg';
import d2First from '../assets/invite-design/design2/1st.jpeg';
import d2Second from '../assets/invite-design/design2/2nd.jpeg';
import d3First from '../assets/invite-design/design3/1st.jpeg';
import d3Second from '../assets/invite-design/design3/2nd.jpeg';
import d4First from '../assets/invite-design/design4/1st.jpeg';
import d4Second from '../assets/invite-design/design4/2nd.jpeg';
import d5First from '../assets/invite-design/design5/1st.jpeg';
import d5Second from '../assets/invite-design/design5/2nd.jpeg';
import d6First from '../assets/invite-design/design6/1st.jpeg';
import d6Second from '../assets/invite-design/design6/2nd.jpeg';
import d7First from '../assets/invite-design/design7/1st.jpeg';
import d7Second from '../assets/invite-design/design7/2nd.jpeg';

const LIVE_INVITATIONS = [
  {
    id: 'ivory-bloom',
    collection: 'Wedding Invitation',
    vibe: 'Minimal & Floral',
    title: 'Ivory Bloom',
    price: '₹2,999',
    numericPrice: 2999,
    views: '653',
    image: d1First,
    secondaryImage: d1Second,
    liveUrl: 'jyoti-prakhar.netlify.app', // Paste deployed project URL here
    delivery: '3–4 Days',
    description:
      'Delicate wax-seal inspired wedding website with soft floral transitions, story timeline, and instant RSVP.',
    features: ['Custom Couple Story', 'Multi-Event Itinerary', 'Google Maps Venue Pin', 'WhatsApp Share Card'],
  },
  {
    id: 'ram-mandir',
    collection: 'Seamless Collection',
    vibe: 'Royal & Heritage',
    title: 'Sacred Mandir',
    price: '₹2,499',
    numericPrice: 2499,
    views: '1,266',
    image: d2First,
    secondaryImage: d2Second,
    liveUrl: 'hayaa-mohammed.netlify.app', // Paste deployed project URL here
    delivery: '2–3 Days',
    description:
      'Traditional temple-architecture themed digital invitation with devotional background score and bilingual support.',
    features: ['Traditional Blessings', 'Background Music', 'Haldi & Sangeet Tabs', 'Instant RSVP'],
  },
  {
    id: 'moonlit-heirloom',
    collection: 'Elegance Collection',
    vibe: 'Royal & Heritage',
    title: 'The Moonlit Heirloom',
    price: '₹3,999',
    numericPrice: 3999,
    views: '485',
    image: d3First,
    secondaryImage: d3Second,
    liveUrl: 'noor-tanuj.netlify.app', // Paste deployed project URL here
    delivery: '4–5 Days',
    description:
      'Royal lakeside palace evening aesthetic with shimmering lantern accents, countdown timer, and photo gallery.',
    features: ['Live Countdown', 'Couple Photo Gallery', 'Dress Code Guide', 'Guest RSVP Sheet'],
  },
  {
    id: 'heritage-gopuram',
    collection: 'Seamless Collection',
    vibe: 'Royal & Heritage',
    title: 'Heritage Courtyard',
    price: '₹2,999',
    numericPrice: 2999,
    views: '371',
    image: d4First,
    secondaryImage: d4Second,
    liveUrl: 'harman-sara.netlify.app', // Paste deployed project URL here
    delivery: '3–4 Days',
    description:
      'Vibrant South-Indian heritage inspired wedding website celebrating rich temple colors, rituals, and family warmth.',
    features: ['Bilingual Script', 'Muhurtham Countdown', 'Venue Directions', 'Family Welcome Note'],
  },
  {
    id: 'gulmohar-reverie',
    collection: 'Signature Collection',
    vibe: 'Destination & Festive',
    title: 'Gulmohar Reverie',
    price: '₹3,999',
    numericPrice: 3999,
    views: '664',
    image: d5First,
    secondaryImage: d5Second,
    liveUrl: 'suraj-libina.netlify.app', // Paste deployed project URL here
    delivery: '4–5 Days',
    description:
      'Destination resort wedding invitation featuring hand-painted courtyard artwork, stay guide, and travel tips.',
    features: ['Travel & Stay Guide', 'Illustrated Venue Card', 'Custom Music Player', 'Live RSVP Form'],
  },
  {
    id: 'marigold-mehndi',
    collection: 'Festive Collection',
    vibe: 'Destination & Festive',
    title: 'Marigold Mehndi',
    price: '₹3,499',
    numericPrice: 3499,
    views: '512',
    image: d6First,
    secondaryImage: d6Second,
    liveUrl: 'ashu-erica.netlify.app', // Paste deployed project URL here
    delivery: '3–4 Days',
    description:
      'Playful festive palette crafted for daytime Haldi, Mehndi, and Sangeet celebrations with interactive event cards.',
    features: ['Animated Event Cards', 'Playlist Embed', 'Dress Palette Guide', 'WhatsApp Ready'],
  },
  {
    id: 'royal-darbar',
    collection: 'Royal Collection',
    vibe: 'Minimal & Floral',
    title: 'Royal Darbar',
    price: '₹4,499',
    numericPrice: 4499,
    views: '890',
    image: d7First,
    secondaryImage: d7Second,
    liveUrl: 'sanya-ritik.netlify.app', // Paste deployed project URL here
    delivery: '5–6 Days',
    description:
      'Regal palace archway invitation with gold-foil typography, animated curtain reveal, and full concierge RSVP.',
    features: ['Curtain Reveal Intro', 'Gold-Foil Typography', 'Private Photo Wall', 'Priority Delivery'],
  },
];

const VIBE_FILTERS = ['All Designs', 'Royal & Heritage', 'Minimal & Floral', 'Destination & Festive'];

const HIGHLIGHTS = [
  { label: '7 Live Themes Ready', icon: '✦' },
  { label: 'Mobile & WhatsApp First', icon: '📱' },
  { label: 'Custom Couple Names', icon: '💌' },
  { label: 'Live RSVP Tracking', icon: '✓' },
];

const formatExternalUrl = (url) => {
  if (!url) return '';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

/**
 * Dedicated Wedding Invite page displaying the 7 live wedding invitations,
 * an elegant editorial intro, interactive couple-name try-on bar, and preview modal.
 */
const WeddingInviteScreen = ({ onNavigateHomeSection }) => {
  const screenRef = useRef(null);
  const [activeVibe, setActiveVibe] = useState('All Designs');
  const [sortByPrice, setSortByPrice] = useState(false);
  const [selectedInvite, setSelectedInvite] = useState(null);

  const visibleInvitations = LIVE_INVITATIONS.filter(
    (item) => activeVibe === 'All Designs' || item.vibe === activeVibe
  ).sort((a, b) => (sortByPrice ? a.numericPrice - b.numericPrice : 0));

  useGSAP(
    () => {
      gsap.fromTo(
        '.wi-hero-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );

      gsap.fromTo(
        '.invite-card-anim',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    },
    { scope: screenRef }
  );

  return (
    <main ref={screenRef} className="min-h-screen w-full">
      {/* Elegant Intro & Interactive Customizer Strip */}
      <section className="relative overflow-hidden border-b border-[#eadcdf]/70 bg-gradient-to-b from-[#fff5f7] via-[#fffbfa] to-[#fffbfa] px-4 pt-14 pb-12 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:from-[#1b1116] dark:via-[#120d10] dark:to-[#120d10]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_15%,rgba(225,61,108,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_15%,rgba(244,107,148,0.14),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px]">
          {/* Back to Home link */}
          <button
            type="button"
            onClick={() => onNavigateHomeSection?.('#top')}
            className="wi-hero-reveal inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#eadcdf] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#5c474e] transition-colors hover:border-[#e13d6c]/50 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#1e1419] dark:text-[#c7b2b9] dark:hover:text-[#f47299]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </button>

          {/* Editorial Header */}
          <div className="mt-7 max-w-3xl">
            <p className="wi-hero-reveal text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
              Live Wedding Collection · 7 Designs
            </p>
            <h1 className="wi-hero-reveal font-display mt-3 text-4xl leading-[1.08] font-semibold tracking-tight text-[#2d1f24] sm:text-6xl dark:text-[#fbf4f6]">
              Wedding invitations crafted for your forever.
            </h1>
            <p className="wi-hero-reveal mt-4 max-w-2xl text-sm leading-relaxed text-[#6e5a61] sm:text-base dark:text-[#b8a3aa]">
              Explore our 7 live, ready-to-personalize wedding invitation designs. Each template
              comes with your love story, multi-event schedule, venue maps, and instant RSVP.
            </p>
          </div>

          {/* Highlight Pills */}
          <div className="wi-hero-reveal mt-7 flex flex-wrap gap-2.5">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-[#eadcdf] bg-white/90 px-4 py-1.5 text-xs font-medium text-[#4a373e] shadow-2xs dark:border-[#35232b] dark:bg-[#1d1419] dark:text-[#dfd0d5]"
              >
                <span aria-hidden="true" className="text-[#e13d6c] dark:text-[#f47299]">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          {/* Interactive Vibe Filter & Price Sort Bar */}
          <div className="wi-hero-reveal mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#eadcdf] bg-white/90 p-4 shadow-[0_12px_36px_-14px_rgba(67,28,41,0.1)] backdrop-blur-sm lg:flex-row lg:items-center lg:px-6 dark:border-[#35232b] dark:bg-[#1b1317]/95">
            <div className="flex flex-wrap items-center gap-2">
              {VIBE_FILTERS.map((vibe) => {
                const isSelected = activeVibe === vibe;
                return (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => setActiveVibe(vibe)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#f46b94] to-[#c42352] text-white shadow-sm'
                        : 'border border-[#eadcdf] bg-[#fffbfa] text-[#5c474e] hover:border-[#e13d6c]/45 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#c7b2b9] dark:hover:text-[#f47299]'
                    }`}
                  >
                    {vibe}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSortByPrice((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  sortByPrice
                    ? 'border-[#e13d6c] bg-[#e13d6c]/10 text-[#c42352] dark:border-[#f46b94] dark:bg-[#f46b94]/15 dark:text-[#f47299]'
                    : 'border-[#eadcdf] bg-[#fffbfa] text-[#5c474e] hover:border-[#e13d6c]/45 dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#c7b2b9]'
                }`}
              >
                <span>{sortByPrice ? 'Price: Low → High ✓' : 'Sort: Low to High'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Live Wedding Invitations Grid */}
      <section className="bg-[#fffbfa] px-4 py-14 transition-colors duration-300 sm:px-8 lg:px-14 dark:bg-[#120d10]">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#2d1f24] sm:text-4xl dark:text-[#fbf4f6]">
                Available Live Invitations
              </h2>
              <p className="mt-1 text-sm text-[#6e5a61] dark:text-[#b8a3aa]">
                Showing {visibleInvitations.length} of {LIVE_INVITATIONS.length} live wedding
                invitation designs ready for customization.
              </p>
            </div>
            <span className="rounded-full bg-[#e13d6c]/10 px-3.5 py-1 text-xs font-semibold text-[#c42352] dark:bg-[#f46b94]/15 dark:text-[#f47299]">
              {visibleInvitations.length} / {LIVE_INVITATIONS.length} Live
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleInvitations.map((invite) => (
              <WeddingInviteCard
                key={invite.id}
                invite={invite}
                onPreview={setSelectedInvite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Preview / Details Modal */}
      {selectedInvite && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedInvite.title}
          onClick={() => setSelectedInvite(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-[#eadcdf] bg-white shadow-2xl md:grid-cols-12 dark:border-[#35232b] dark:bg-[#1b1317]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedInvite(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#2d1f24] shadow-sm transition-transform hover:scale-105 dark:bg-[#2a1d24] dark:text-[#fbf4f6]"
            >
              ✕
            </button>

            {/* Left Image Preview */}
            <div className="relative aspect-[3/4] max-h-[460px] w-full overflow-hidden md:col-span-5 md:max-h-none">
              <img
                src={selectedInvite.image}
                alt={selectedInvite.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Info */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c42352] uppercase dark:text-[#f46b94]">
                  {selectedInvite.collection}
                </p>
                <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                  {selectedInvite.title}
                </h3>

                <div className="mt-3 flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#2d1f24] dark:text-[#fbf4f6]">
                    {selectedInvite.price}
                  </span>
                  <span className="rounded-full bg-[#fdf1f4] px-3 py-1 text-xs font-medium text-[#c42352] dark:bg-[#2a1b22] dark:text-[#f47299]">
                    Delivery: {selectedInvite.delivery}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#6e5a61] dark:text-[#b8a3aa]">
                  {selectedInvite.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedInvite.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[#4a373e] dark:text-[#dfd0d5]"
                    >
                      <span className="text-[#e13d6c] dark:text-[#f47299]">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#eadcdf]/80 pt-5 dark:border-[#2e1e25]">
                {selectedInvite.liveUrl && (
                  <a
                    href={formatExternalUrl(selectedInvite.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#eadcdf] bg-[#fffbfa] px-5 py-3 text-sm font-semibold text-[#3b2930] transition-colors hover:border-[#e13d6c]/50 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#f2e4e8] dark:hover:text-[#f47299]"
                  >
                    <span>Open Live Website</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <PrimaryButton
                  onClick={() => {
                    const designLink = selectedInvite.liveUrl
                      ? formatExternalUrl(selectedInvite.liveUrl)
                      : window.location.href;
                    const message = `Hi! I would like to order the "${selectedInvite.title}" (${selectedInvite.price}) wedding invitation design.\nDesign Link: ${designLink}`;
                    const waUrl = `https://wa.me/919625563057?text=${encodeURIComponent(message)}`;
                    window.open(waUrl, '_blank', 'noopener,noreferrer');
                    setSelectedInvite(null);
                  }}
                  className="flex-1 py-3 text-sm"
                >
                  Order This Design →
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default WeddingInviteScreen;
