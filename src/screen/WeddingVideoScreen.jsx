import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import WeddingVideoCard from '../components/WeddingVideoCard';
import PrimaryButton from '../components/PrimaryButton';

import poster01 from '../assets/designs/design08/cover.webp';
import poster02 from '../assets/designs/design09/cover.webp';
import poster03 from '../assets/designs/design10/cover.webp';
import poster04 from '../assets/designs/design11/cover.webp';
import poster05 from '../assets/designs/design12/cover.webp';
import poster06 from '../assets/designs/design13/cover.webp';

const LIVE_VIDEOS = [
  {
    id: 'royal-save-date',
    category: 'Save The Date',
    title: 'Royal Palace Reel',
    price: '₹1,499',
    numericPrice: 1499,
    duration: '0:45',
    poster: poster01,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '2 Days',
    description:
      'Cinematic palace courtyard animation with gold-foil typography, couple names reveal, and romantic instrumental score.',
    features: ['Full HD 1080p Vertical', 'Custom Couple Names', 'Background Music Included', 'WhatsApp Ready'],
  },
  {
    id: 'sacred-vows-video',
    category: 'Royal & Traditional',
    title: 'Sacred Mandap Motion',
    price: '₹1,999',
    numericPrice: 1999,
    duration: '1:05',
    poster: poster02,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '2–3 Days',
    description:
      'Traditional multi-event wedding invitation video covering Haldi, Mehndi, Sangeet, and Pheras with floral transitions.',
    features: ['All 4 Events Covered', 'Custom Family Blessings', 'Shehnai & Flute Audio', '2 Free Revisions'],
  },
  {
    id: 'caricature-baraat',
    category: 'Caricature & Fun',
    title: 'Playful Baraat Story',
    price: '₹2,499',
    numericPrice: 2499,
    duration: '1:15',
    poster: poster03,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '3–4 Days',
    description:
      'Illustrated couple caricature video with upbeat dhol beats, playful story captions, and animated venue card.',
    features: ['Custom Caricature Look', 'Upbeat Sangeet Track', 'Animated Venue Details', 'HD MP4 + Status Cut'],
  },
  {
    id: 'udaipur-sunset-reel',
    category: 'Save The Date',
    title: 'Udaipur Sunset',
    price: '₹1,799',
    numericPrice: 1799,
    duration: '0:50',
    poster: poster04,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '2 Days',
    description:
      'Warm lakeside sunset aesthetic with drifting petals, elegant serif date reveal, and smooth photo-frame cutouts.',
    features: ['Couple Photo Slots', 'Custom Song Sync', 'Instagram & WhatsApp Ratio', 'Fast 48h Delivery'],
  },
  {
    id: 'mughal-arch-invite',
    category: 'Royal & Traditional',
    title: 'Darbar Archway',
    price: '₹2,799',
    numericPrice: 2799,
    duration: '1:20',
    poster: poster05,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '3–4 Days',
    description:
      '3D archway reveal opening into a candlelit reception sequence with bilingual calligraphy and custom voiceover.',
    features: ['3D Archway Reveal', 'Optional Voiceover', 'Bilingual Script Support', '4K Export Available'],
  },
  {
    id: 'floral-garden-teaser',
    category: 'Caricature & Fun',
    title: 'Blush Garden Teaser',
    price: '₹1,699',
    numericPrice: 1699,
    duration: '0:40',
    poster: poster06,
    videoUrl: '', // Paste .mp4 or hosted video URL here
    delivery: '2 Days',
    description:
      'Soft pastel botanical animation designed for intimate ceremonies, ring ceremonies, and destination save-the-dates.',
    features: ['Pastel Floral Motion', 'Clean Typography', 'Mobile Vertical Format', 'Instant Share File'],
  },
];

const VIDEO_CATEGORIES = ['All Videos', 'Save The Date', 'Royal & Traditional', 'Caricature & Fun'];

const VIDEO_HIGHLIGHTS = [
  { label: 'WhatsApp HD Ready', icon: '▶' },
  { label: 'Custom Music & Voiceover', icon: '♪' },
  { label: '2–4 Day Delivery', icon: '✦' },
];

const formatExternalUrl = (url) => {
  if (!url) return '';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

/**
 * Dedicated Wedding Video invitations screen with category filter,
 * price sort, video cards, and interactive preview modal.
 */
const WeddingVideoScreen = ({ onNavigateHomeSection }) => {
  const screenRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All Videos');
  const [sortByPrice, setSortByPrice] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const visibleVideos = LIVE_VIDEOS.filter(
    (item) => activeCategory === 'All Videos' || item.category === activeCategory
  ).sort((a, b) => (sortByPrice ? a.numericPrice - b.numericPrice : 0));

  useGSAP(
    () => {
      gsap.fromTo(
        '.wv-hero-reveal',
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
        '.video-card-anim',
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
      {/* Editorial Header + Category Filter Strip */}
      <section className="relative overflow-hidden border-b border-[#eadcdf]/70 bg-gradient-to-b from-[#fff5f7] via-[#fffbfa] to-[#fffbfa] px-4 pt-14 pb-12 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:from-[#1b1116] dark:via-[#120d10] dark:to-[#120d10]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_15%,rgba(225,61,108,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_15%,rgba(244,107,148,0.14),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px]">
          <button
            type="button"
            onClick={() => onNavigateHomeSection?.('#top')}
            className="wv-hero-reveal inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#eadcdf] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#5c474e] transition-colors hover:border-[#e13d6c]/50 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#1e1419] dark:text-[#c7b2b9] dark:hover:text-[#f47299]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </button>

          <div className="mt-7 max-w-3xl">
            <p className="wv-hero-reveal text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
              Cinematic Video Invitations
            </p>
            <h1 className="wv-hero-reveal font-display mt-3 text-4xl leading-[1.08] font-semibold tracking-tight text-[#2d1f24] sm:text-6xl dark:text-[#fbf4f6]">
              Wedding invitation videos made to be replayed.
            </h1>
            <p className="wv-hero-reveal mt-4 max-w-2xl text-sm leading-relaxed text-[#6e5a61] sm:text-base dark:text-[#b8a3aa]">
              Crisp vertical HD video invites crafted for WhatsApp and Instagram—complete with
              custom typography, curated music, and your family&apos;s celebration details.
            </p>
          </div>

          <div className="wv-hero-reveal mt-7 flex flex-wrap gap-2.5">
            {VIDEO_HIGHLIGHTS.map((item) => (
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

          {/* Category Filter & Price Sort Bar */}
          <div className="wv-hero-reveal mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#eadcdf] bg-white/90 p-4 shadow-[0_12px_36px_-14px_rgba(67,28,41,0.1)] backdrop-blur-sm lg:flex-row lg:items-center lg:px-6 dark:border-[#35232b] dark:bg-[#1b1317]/95">
            <div className="flex flex-wrap items-center gap-2">
              {VIDEO_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#f46b94] to-[#c42352] text-white shadow-sm'
                        : 'border border-[#eadcdf] bg-[#fffbfa] text-[#5c474e] hover:border-[#e13d6c]/45 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#c7b2b9] dark:hover:text-[#f47299]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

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
      </section>

      {/* Video Cards Grid */}
      <section className="bg-[#fffbfa] px-4 py-14 transition-colors duration-300 sm:px-8 lg:px-14 dark:bg-[#120d10]">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#2d1f24] sm:text-4xl dark:text-[#fbf4f6]">
                Wedding Video Templates
              </h2>
              <p className="mt-1 text-sm text-[#6e5a61] dark:text-[#b8a3aa]">
                Showing {visibleVideos.length} of {LIVE_VIDEOS.length} wedding video invitations.
              </p>
            </div>
            <span className="rounded-full bg-[#e13d6c]/10 px-3.5 py-1 text-xs font-semibold text-[#c42352] dark:bg-[#f46b94]/15 dark:text-[#f47299]">
              {visibleVideos.length} / {LIVE_VIDEOS.length} Videos
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleVideos.map((video) => (
              <WeddingVideoCard key={video.id} video={video} onPreview={setSelectedVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Video Preview Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-[#eadcdf] bg-white shadow-2xl md:grid-cols-12 dark:border-[#35232b] dark:bg-[#1b1317]"
          >
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video preview"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#2d1f24] shadow-sm transition-transform hover:scale-105 dark:bg-[#2a1d24] dark:text-[#fbf4f6]"
            >
              ✕
            </button>

            {/* Left Video / Poster Player */}
            <div className="relative aspect-[3/4] max-h-[460px] w-full overflow-hidden bg-black md:col-span-5 md:max-h-none">
              {selectedVideo.videoUrl && /\.(mp4|webm|mov)(\?.*)?$/i.test(selectedVideo.videoUrl) ? (
                <video
                  src={formatExternalUrl(selectedVideo.videoUrl)}
                  poster={selectedVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={selectedVideo.poster}
                    alt={selectedVideo.title}
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 p-4 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 pl-1 text-lg text-[#c42352] shadow-lg">
                      ▶
                    </span>
                    <p className="mt-3 text-xs font-medium text-white/90">
                      {selectedVideo.videoUrl
                        ? 'Click below to watch the hosted video'
                        : 'Add videoUrl in WeddingVideoScreen.jsx to play'}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Right Info */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c42352] uppercase dark:text-[#f46b94]">
                  {selectedVideo.category} · {selectedVideo.duration}
                </p>
                <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                  {selectedVideo.title}
                </h3>

                <div className="mt-3 flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#2d1f24] dark:text-[#fbf4f6]">
                    {selectedVideo.price}
                  </span>
                  <span className="rounded-full bg-[#fdf1f4] px-3 py-1 text-xs font-medium text-[#c42352] dark:bg-[#2a1b22] dark:text-[#f47299]">
                    Delivery: {selectedVideo.delivery}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#6e5a61] dark:text-[#b8a3aa]">
                  {selectedVideo.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedVideo.features.map((feat) => (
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
                {selectedVideo.videoUrl && (
                  <a
                    href={formatExternalUrl(selectedVideo.videoUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#eadcdf] bg-[#fffbfa] px-5 py-3 text-sm font-semibold text-[#3b2930] transition-colors hover:border-[#e13d6c]/50 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#24191f] dark:text-[#f2e4e8] dark:hover:text-[#f47299]"
                  >
                    <span>Watch Full Video</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <PrimaryButton
                  onClick={() => {
                    const videoLink = selectedVideo.videoUrl
                      ? formatExternalUrl(selectedVideo.videoUrl)
                      : window.location.href;
                    const message = `Hi! I would like to order the "${selectedVideo.title}" (${selectedVideo.price}) wedding video invitation.\nVideo Link: ${videoLink}`;
                    const waUrl = `https://wa.me/919625563057?text=${encodeURIComponent(message)}`;
                    window.open(waUrl, '_blank', 'noopener,noreferrer');
                    setSelectedVideo(null);
                  }}
                  className="flex-1 py-3 text-sm"
                >
                  Order This Video →
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default WeddingVideoScreen;
