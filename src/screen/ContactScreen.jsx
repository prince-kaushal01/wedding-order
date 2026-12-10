import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Paste your deployed Google Apps Script Web App URL here (or set VITE_GOOGLE_SHEET_URL in .env)
const GOOGLE_SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_URL || '';

const SERVICES = [
  { id: 'Wedding Website', label: 'Wedding Website', badge: 'Interactive Web' },
  { id: 'Invitation Video', label: 'Invitation Video', badge: 'Cinematic Reel' },
  { id: "Invitation PDF's", label: "Invitation PDF's", badge: 'Digital Card' },
  { id: 'Full Combo Suite', label: 'Full Combo Suite', badge: 'Web + Video + PDF' },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  eventDate: '',
  service: 'Wedding Website',
  message: '',
};

/**
 * Unique interactive Contact screen with a live updating mini-invite preview
 * and Google/Excel Sheet submission integration.
 */
const ContactScreen = () => {
  const sectionRef = useRef(null);
  const previewCardRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [statusMsg, setStatusMsg] = useState('');

  useGSAP(
    () => {
      gsap.from('.contact-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: sectionRef }
  );

  // Subtle bounce on live preview card when service changes
  useGSAP(
    () => {
      if (!previewCardRef.current) return;
      gsap.fromTo(
        previewCardRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.35, ease: 'back.out(1.7)', clearProps: 'transform' }
      );
    },
    { dependencies: [form.service] }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    setStatus('submitting');
    setStatusMsg('');

    const formattedTime = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const payload = {
      time: formattedTime,
      service: form.service,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || 'Not provided',
      eventDate: form.eventDate.trim() || 'Not specified',
      message: form.message.trim() || '-',
    };

    const sheetUrl = GOOGLE_SHEET_URL.trim();

    try {
      if (sheetUrl) {
        // Send as URLSearchParams / FormData so Google Apps Script Web Apps accept it without CORS preflight issues
        const body = new URLSearchParams(payload);
        await fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          body,
        });
      } else {
        // Fallback local storage log until VITE_GOOGLE_SHEET_URL is configured
        const existing = JSON.parse(window.localStorage.getItem('wedding_enquiries') || '[]');
        existing.push(payload);
        window.localStorage.setItem('wedding_enquiries', JSON.stringify(existing));
      }

      setStatus('success');
      setStatusMsg('Thank you! Your enquiry has been received. We will reach out to you shortly.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setStatusMsg('Something went wrong while sending your enquiry. Please try again or reach us on WhatsApp.');
    }
  };

  const selectedServiceObj = SERVICES.find((s) => s.id === form.service) ?? SERVICES[0];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scroll-mt-16 border-t border-[#eadcdf]/70 bg-[#fffbfa] px-4 py-20 transition-colors duration-300 sm:px-8 lg:px-14 dark:border-[#2e1e25] dark:bg-[#120d10]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Heading + Live Updating Mini Invite Preview */}
        <div className="contact-reveal lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#c42352] uppercase dark:text-[#f46b94]">
            Get In Touch
          </p>
          <h2 className="font-display mt-3 text-4xl leading-[1.08] font-semibold tracking-tight text-[#2d1f24] sm:text-5xl dark:text-[#fbf4f6]">
            Let&apos;s create something beautiful.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6e5a61] sm:text-base dark:text-[#b8a3aa]">
            Tell us what you&apos;re celebrating and which service you have in mind. Watch your
            live invite preview update as you fill in your details.
          </p>

          {/* Unique Live Updating Mini-Invite Card */}
          <div
            ref={previewCardRef}
            className="relative mt-8 overflow-hidden rounded-3xl border border-[#eadcdf] bg-gradient-to-br from-[#fff5f7] via-white to-[#fdf6ea] p-6 shadow-[0_18px_45px_-18px_rgba(196,35,82,0.2)] dark:border-[#35232b] dark:from-[#21141a] dark:via-[#1b1216] dark:to-[#241b14]"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#e13d6c]/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-[#c42352] uppercase dark:bg-[#f46b94]/15 dark:text-[#f47299]">
                {selectedServiceObj.badge}
              </span>
              <span className="text-xs font-medium text-[#c89b54]">Live Preview ✦</span>
            </div>

            <div className="mt-5 border-t border-b border-[#eadcdf]/70 py-5 text-center dark:border-[#35232b]">
              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#8a6d76] uppercase dark:text-[#b8a3aa]">
                Save The Date
              </p>
              <p className="capitalize font-display mt-1.5 text-3xl font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                {form.name.trim() || 'Your Names Here'}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#c42352] dark:text-[#f47299]">
                {form.eventDate ? `Celebrating on ${form.eventDate}` : form.service}
              </p>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#7c616a] dark:text-[#a8949b]">
              Crafted for {form.service} · Instant WhatsApp &amp; Web Delivery
            </p>
          </div>

          {/* Direct Contact Links */}
          <div className="mt-7 space-y-2.5">
            <a
              href={`mailto:pryaxis.official@gmail.com?subject=${encodeURIComponent(
                'Wedding Invitation Enquiry'
              )}&body=${encodeURIComponent(
                'Hi Pryaxis Team,\n\nI would like to enquire about a custom wedding invitation. Here are my details:\n\n• Bride & Groom Names: \n• Service Interested In (Website / Video / PDF / Combo): \n• Wedding / Event Date: \n• City / Venue: \n• WhatsApp / Phone Number: \n• Preferred Sample / Notes: \n\nLooking forward to hearing from you!'
              )}`}
              className="group flex items-center gap-3 text-sm font-medium text-[#4a373e] transition-colors hover:text-[#c42352] dark:text-[#dfd0d5] dark:hover:text-[#f47299]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e13d6c]/10 text-[#c42352] dark:bg-[#f46b94]/15 dark:text-[#f47299]">
                ✉
              </span>
              <span>pryaxis.official@gmail.com</span>
            </a>
            <a
              href="https://wa.me/919625563057?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20wedding%20invitations."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-sm font-medium text-[#4a373e] transition-colors hover:text-[#c42352] dark:text-[#dfd0d5] dark:hover:text-[#f47299]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e13d6c]/10 text-[#c42352] dark:bg-[#f46b94]/15 dark:text-[#f47299]">
                💬
              </span>
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Blush Form Card */}
        <div className="contact-reveal lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#eadcdf]/90 bg-[#fff5f7]/80 p-6 shadow-[0_24px_60px_-20px_rgba(67,28,41,0.12)] backdrop-blur-sm sm:p-10 dark:border-[#35232b] dark:bg-[#191115]/95 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]"
          >
            {/* Interactive Service Pill Selector */}
            <div className="mb-6">
              <label className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]">
                Service Interested In
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICES.map((srv) => {
                  const isSelected = form.service === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, service: srv.id }))}
                      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#f46b94] to-[#c42352] text-white shadow-sm'
                          : 'border border-[#eadcdf] bg-white text-[#4a373e] hover:border-[#e13d6c]/50 hover:text-[#c42352] dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#dfd0d5] dark:hover:text-[#f47299]'
                      }`}
                    >
                      {srv.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Aarav & Meera"
                  className="mt-1.5 w-full rounded-xl border border-[#eadcdf] bg-white px-4 py-3 text-sm text-[#2d1f24] placeholder-[#b39da4] transition-colors focus:border-[#e13d6c] focus:outline-none dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#fbf4f6] dark:placeholder-[#756068]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#eadcdf] bg-white px-4 py-3 text-sm text-[#2d1f24] placeholder-[#b39da4] transition-colors focus:border-[#e13d6c] focus:outline-none dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#fbf4f6] dark:placeholder-[#756068]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full rounded-xl border border-[#eadcdf] bg-white px-4 py-3 text-sm text-[#2d1f24] placeholder-[#b39da4] transition-colors focus:border-[#e13d6c] focus:outline-none dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#fbf4f6] dark:placeholder-[#756068]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-date"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]"
                >
                  Event Date
                </label>
                <input
                  id="contact-date"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-[#eadcdf] bg-white px-4 py-3 text-sm text-[#2d1f24] transition-colors focus:border-[#e13d6c] focus:outline-none dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#fbf4f6]"
                />
              </div>
            </div>

            {/* Message */}
            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-semibold tracking-[0.18em] text-[#6e5a61] uppercase dark:text-[#b8a3aa]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share your wedding theme, number of events, or favorite sample..."
                className="mt-1.5 w-full resize-none rounded-xl border border-[#eadcdf] bg-white px-4 py-3 text-sm text-[#2d1f24] placeholder-[#b39da4] transition-colors focus:border-[#e13d6c] focus:outline-none dark:border-[#35232b] dark:bg-[#23171d] dark:text-[#fbf4f6] dark:placeholder-[#756068]"
              />
            </div>

            {/* Submit Button matching reference */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group relative mt-6 flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-[#f46b94] via-[#e13d6c] to-[#c42352] py-3.5 pr-14 pl-6 text-sm font-semibold text-white shadow-[0_10px_25px_-6px_rgba(225,61,108,0.55),inset_0_1px_1px_rgba(255,255,255,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(225,61,108,0.7)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>{status === 'submitting' ? 'Saving enquiry...' : 'Send enquiry'}</span>
              <span
                aria-hidden="true"
                className="absolute right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#c42352] shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </button>

            {/* Feedback Banner */}
            {statusMsg && status === 'error' && (
              <p
                role="status"
                className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-center text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
              >
                {statusMsg}
              </p>
            )}

            {statusMsg && status === 'success' && (
              <div
                role="status"
                className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#e13d6c]/25 bg-white/95 px-5 py-4 text-center shadow-sm sm:flex-row sm:text-left dark:border-[#f46b94]/25 dark:bg-[#24191f]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#f46b94] to-[#c42352] text-xs font-bold text-white shadow-xs">
                    ✓
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-[#2d1f24] dark:text-[#fbf4f6]">
                      Enquiry Sent Successfully
                    </p>
                    <p className="text-xs text-[#6e5a61] dark:text-[#b8a3aa]">{statusMsg}</p>
                  </div>
                </div>

                <a
                  href="https://wa.me/919625563057?text=Hi%2C%20I%20just%20submitted%20an%20enquiry%20on%20your%20website."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full border border-[#eadcdf] bg-[#fff5f7] px-4 py-2 text-xs font-semibold text-[#c42352] transition-colors hover:border-[#e13d6c]/50 hover:bg-[#e13d6c] hover:text-white dark:border-[#35232b] dark:bg-[#2c1d24] dark:text-[#f47299] dark:hover:bg-[#f05481] dark:hover:text-white"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactScreen;
