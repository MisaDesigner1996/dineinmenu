import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  QrCode,
  Building2,
  Award,
  Star,
  ChevronDown,
} from 'lucide-react';
import { HandDrawnOval, TabellaModalMode } from './TabellaShapes';

const FAQS = [
  {
    q: 'Do my guests need to download an app?',
    a: "No. Your menu and ordering open right in the phone's browser from any QR code.",
  },
  {
    q: 'How do QR codes work?',
    a: 'We give you print-ready QR codes to put on tables, menus and windows. Scanning opens your live menu instantly.',
  },
  {
    q: 'Can I change my menu myself?',
    a: 'Yes. Edit sections, items, prices and availability from the dashboard and changes go live immediately.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes. Start free and upgrade as your restaurant grows.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      "“Our guests love scanning and ordering from their phones. It's faster for them and for us.”",
    author: 'Aisha Al-Sayed',
    role: 'Café owner',
    avatar: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
    previewImage: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
  },
  {
    quote:
      '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    author: 'Jassim Noor',
    role: 'Restaurant manager',
    avatar: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
    previewImage: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
  },
  {
    quote:
      '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    author: 'Mariam Khalid',
    role: 'Bistro owner',
    avatar: '/src/assets/images/gulf_client_fatima_1795865593720.jpg',
    previewImage: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
  },
];

export function TabellaTestimonials() {
  const titleRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, amount: 0.3 });

  const scrollCarousel = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section id="tb-testimonials" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="tb-clip-horizontal bg-[#ECF4F0] py-10 sm:py-16 px-4 sm:px-12">
          <div className="mb-8 sm:mb-12">
            <div ref={titleRef} className="relative inline-block mb-4">
              <HandDrawnOval
                active={inView}
                strokeColor="#01A369"
                delay={0.3}
                className="absolute -left-5 -top-3 w-[8rem] h-[3.25rem] pointer-events-none"
              />
              <h2 className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
                Reviews
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h3 className="tb-title-h2 text-[#1A2420] max-w-[32rem]">
                  Loved by restaurant owners
                </h3>
                <p className="font-tb text-sm text-[#1A2420]/70 mt-2 max-w-[30rem]">
                  Trusted by independent restaurants, cafés and chains running QR menus, reviews, corporate discounts, and loyalty programs.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full bg-[#101A16] text-white hover:bg-[#6FE6AF] hover:text-[#101A16] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full bg-[#101A16] text-white hover:bg-[#6FE6AF] hover:text-[#101A16] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="snap-start shrink-0 w-[84vw] max-w-[360px] sm:w-[390px] sm:max-w-none rounded-[1.5rem] bg-white overflow-hidden flex flex-col justify-between border border-[#1A2420]/6 shadow-xs"
              >
                <div className="aspect-[4/3] w-full bg-[#ECF7F2] border-b border-[#1A2420]/6">
                  <img
                    src={item.previewImage}
                    alt={item.author}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-0.5 text-[#01A369]">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="font-tb text-[15px] sm:text-base font-medium text-[#1A2420] leading-relaxed">
                      {item.quote}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover object-top border border-[#01A369]/25 shrink-0"
                    />
                    <div>
                      <div className="font-tb text-sm font-semibold text-[#1A2420]">
                        {item.author}
                      </div>
                      <div className="font-tb text-xs text-[#1A2420]/55">{item.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const STARTER_LIST = [
  'QR Menu',
  'Unlimited QR scans',
  'Guest reviews',
  'Community support',
];

const GROWTH_LIST = [
  'Up to 5 QR Menus',
  'Reviews & guest feedback',
  'Loyalty Systems',
  'Priority email support',
];

const PRO_LIST = [
  'Unlimited QR Menus',
  'Reviews & owner insights',
  'Corporate Discount Systems',
  'Loyalty Systems & dedicated support',
];

function StarBullet({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`mt-0.5 w-5 h-5 shrink-0 inline-flex items-center justify-center ${
        dark ? 'text-[#6FE6AF]' : 'text-[#01A369]'
      }`}
      aria-hidden="true"
    >
      <Star className="w-4 h-4 fill-current" />
    </span>
  );
}

export function TabellaPricing({
  onOpenModal,
}: {
  onOpenModal: (mode: Exclude<TabellaModalMode, null>) => void;
}) {
  const titleRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const swirlRef = useRef<SVGSVGElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.3 });
  const popInView = useInView(popRef, { once: true, amount: 0.3 });
  const swirlInView = useInView(swirlRef, { once: true, amount: 0.2 });
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <section id="tb-pricing" className="relative py-16 sm:py-24 px-4 sm:px-8 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto relative">
        <svg
          ref={swirlRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 494 295"
          fill="none"
          aria-hidden="true"
          className="hidden lg:block absolute top-6 -right-12 w-[29rem] h-auto pointer-events-none opacity-80"
        >
          <motion.path
            d="M164.183 123.682C164.183 99.0582 162.823 75.7151 174.643 53.1354C189.14 25.4431 212.1 3.88154 244.411 1.72751C269.879 0.0296089 289.501 -0.557571 305.277 21.9791C316.668 38.2522 319.961 54.9883 321.3 74.4997C323.148 101.42 324.712 129.06 314.624 154.616C289.544 218.152 227.164 269.462 160.845 284.805C131.254 291.651 100.165 294.239 69.8243 293.929C48.0004 293.706 23.0535 291.325 9.62586 271.675C-28.0459 216.545 67.5973 168.434 105.654 156.174C168.879 135.806 253.681 122.622 314.958 156.841C337.156 169.238 352.456 188.095 352.456 214.147C352.456 243.75 334.376 259.368 306.39 267.001C288.646 271.84 264.173 273.739 258.32 251.868C247.665 212.051 292.189 196.411 322.524 191.002C348.359 186.396 374.683 185.772 400.86 185.772C419.826 185.772 439.014 184.883 456.719 192.782C468.467 198.024 481.36 206.657 487.764 218.041C492.248 226.013 496.264 241.401 483.758 243.411C455.062 248.023 433.933 236.518 426.786 207.137C412.616 148.879 438.004 100.397 466.622 51.5776"
            stroke="#6FE6AF"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={swirlInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </svg>

        <div className="relative z-10 space-y-5 max-w-[40rem]">
          <div ref={titleRef} className="relative inline-block">
            <HandDrawnOval
              active={titleInView}
              strokeColor="#01A369"
              delay={0.3}
              className="absolute -left-4 -top-2 w-[5.5rem] h-[2.375rem] pointer-events-none"
            />
            <h2 className="relative z-10 font-tb text-base font-medium text-[#1A2420]">Pricing</h2>
          </div>

          <h3 className="tb-title-h1 text-[#1A2420]">Simple pricing that grows with you</h3>
          <p className="font-tb text-base text-[#1A2420]/70">
            Start free. Upgrade when you need more menus, seats or features.
          </p>
        </div>

        {/* 3 Ticket-Notched Pricing Cards — 100% Option 1 Plans & Bullets */}
        <div className="relative z-10 mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="tb-clip-vertical bg-[#ECF4F0] text-[#1A2420] p-6 sm:p-11 flex flex-col justify-between min-h-0 lg:min-h-[450px]"
          >
            <div>
              <h4 className="tb-title-h3 text-[#1A2420]">Starter</h4>
              <p className="mt-2 font-tb text-xs text-[#1A2420]/65">
                For a single menu getting started with QR.
              </p>
              <ul className="mt-6 space-y-4">
                {STARTER_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-tb text-[15px] leading-snug">
                    <StarBullet />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 sm:pt-10 border-t border-dashed border-[#1A2420]/15 mt-8">
              <div className="flex items-baseline gap-2">
                <span className="font-tb text-[2rem] sm:text-[2.45rem] font-medium leading-none tabular-nums">
                  0 BHD
                </span>
                <span className="font-tb text-sm sm:text-base font-medium text-[#1A2420]/65">/ Monthly</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('waitlist')}
                className="mt-4 w-full py-3 rounded-full bg-white hover:bg-[#01A369] hover:text-white text-[#1A2420] font-tb text-sm font-semibold transition-colors cursor-pointer"
              >
                Start free
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="tb-clip-vertical bg-[#101A16] text-white p-6 sm:p-11 flex flex-col justify-between min-h-0 lg:min-h-[450px] relative"
          >
            <div>
              <h4 className="tb-title-h3 text-white">Growth</h4>
              <p className="mt-2 font-tb text-xs text-white/65">
                For growing restaurants that want ordering and loyalty.
              </p>
              <ul className="mt-6 space-y-4">
                {GROWTH_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-tb text-[15px] text-white/90 leading-snug"
                  >
                    <StarBullet dark />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div ref={popRef} className="pt-9 sm:pt-10 border-t border-dashed border-white/15 mt-8 relative">
              <div className="relative inline-block">
                <span className="font-caveat text-xl sm:text-2xl text-[#6FE6AF] absolute -top-8 sm:-top-9 right-0 sm:-right-14 rotate-[10deg] sm:rotate-[12deg] whitespace-nowrap">
                  Most popular
                </span>
                <HandDrawnOval
                  active={popInView}
                  strokeColor="#6FE6AF"
                  delay={0.4}
                  className="absolute -left-4 -top-2 w-[9.5rem] sm:w-[10.5rem] h-[4.25rem] sm:h-[4.5rem] pointer-events-none"
                />
                <div className="relative z-10 flex items-baseline gap-2">
                  <span className="font-tb text-[2rem] sm:text-[2.45rem] font-medium leading-none text-white tabular-nums">
                    12.9 BHD
                  </span>
                  <span className="font-tb text-sm sm:text-base font-medium text-white/65">/ Monthly</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('waitlist')}
                className="mt-5 w-full py-3 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] hover:text-white text-[#101A16] font-tb text-sm font-semibold transition-colors cursor-pointer"
              >
                Choose Growth
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="tb-clip-vertical bg-[#101A16] text-white p-6 sm:p-11 flex flex-col justify-between min-h-0 lg:min-h-[450px]"
          >
            <div>
              <h4 className="tb-title-h3 text-white">Pro</h4>
              <p className="mt-2 font-tb text-xs text-white/65">
                For multi-outlet restaurants, corporate perks and teams.
              </p>
              <ul className="mt-6 space-y-4">
                {PRO_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-tb text-[15px] text-white/90 leading-snug"
                  >
                    <StarBullet dark />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 sm:pt-10 border-t border-dashed border-white/15 mt-8">
              <div className="flex items-baseline gap-2">
                <span className="font-tb text-[2rem] sm:text-[2.45rem] font-medium leading-none text-white tabular-nums">
                  29.9 BHD
                </span>
                <span className="font-tb text-sm sm:text-base font-medium text-white/65">/ Monthly</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('enterprise')}
                className="mt-4 w-full py-3 rounded-full bg-white/10 hover:bg-[#6FE6AF] hover:text-[#101A16] text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
              >
                Choose Pro
              </button>
            </div>
          </motion.div>
        </div>

        <p className="relative z-10 mt-6 text-center font-tb text-xs text-[#1A2420]/55">
          All prices exclude VAT. Need something custom?{' '}
          <button
            type="button"
            onClick={() => onOpenModal('enterprise')}
            className="underline hover:text-[#01A369] cursor-pointer"
          >
            Contact us
          </button>
        </p>

        {/* Exact 4 FAQs from Option 1 */}
        <div className="relative z-10 mt-16 sm:mt-20 max-w-[46rem] mx-auto">
          <h3 className="tb-title-h2 text-[#1A2420] text-center mb-8 sm:mb-10">
            Frequently asked questions
          </h3>
          <div className="divide-y divide-[#1A2420]/10 border-t border-b border-[#1A2420]/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-tb text-base sm:text-lg font-medium text-[#1A2420] hover:text-[#01A369] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#1A2420]/60 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#01A369]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 pr-6 font-tb text-sm sm:text-[15px] text-[#1A2420]/70 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TabellaCtaAndFooter({
  onOpenModal,
}: {
  onOpenModal: (mode: Exclude<TabellaModalMode, null>) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.25 });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const update = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const parallax = {
    x: (mouse.x / Math.max(1, viewport.width) - 0.5) * 28,
    y: (mouse.y / Math.max(1, viewport.height) - 0.5) * 28,
  };

  return (
    <>
      <section
        onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
        className="relative py-20 sm:py-32 px-4 sm:px-8 overflow-hidden"
      >
        <div
          ref={wrapRef}
          className="max-w-[1280px] mx-auto relative py-16 sm:py-28 flex flex-col items-center text-center"
        >
          {/* 4 Flying Parallax UI Cards covering QR Menu, Reviews, Corporate, Loyalty */}
          <motion.div
            initial={{ opacity: 0, x: -240, y: -120 }}
            animate={inView ? { opacity: 1, x: parallax.x, y: parallax.y } : {}}
            transition={{ duration: 0.5 }}
            className="hidden md:flex flex-col gap-1.5 w-[15.5rem] rounded-2xl bg-white p-3.5 shadow-[0_24px_45px_rgba(16,26,22,0.09)] border border-[#1A2420]/8 absolute left-2 top-0 text-left z-10"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#01A369]">
              <span>QR Menu · Bistro</span>
              <span>Table QR</span>
            </div>
            <div className="font-tb text-sm font-semibold text-[#1A2420]">
              Grilled Chicken
            </div>
            <div className="text-xs text-[#1A2420]/60 tabular-nums">
              BHD 8.9 · Pasta BHD 6.5
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 240, y: -120 }}
            animate={inView ? { opacity: 1, x: parallax.x, y: parallax.y } : {}}
            transition={{ duration: 0.5 }}
            className="hidden md:block w-[16.5rem] rounded-2xl overflow-hidden shadow-[0_24px_45px_rgba(16,26,22,0.12)] border border-[#1A2420]/8 bg-white absolute right-2 top-2 z-10"
          >
            <div className="bg-[#101A16] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#6FE6AF] fill-current" />
                <span className="font-tb text-xs font-semibold">Guest Reviews</span>
              </div>
              <span className="font-tb text-xs text-[#6FE6AF] tabular-nums">4.9 ★</span>
            </div>
            <div className="bg-white px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-[#1A2420]">
              <span>Aisha Al-Sayed</span>
              <span className="text-[#01A369]">Café owner</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -240, y: 120 }}
            animate={inView ? { opacity: 1, x: parallax.x, y: parallax.y } : {}}
            transition={{ duration: 0.5 }}
            className="hidden md:block w-[15rem] rounded-2xl bg-[#101A16] text-white p-4 shadow-[0_24px_45px_rgba(16,26,22,0.15)] absolute left-14 bottom-4 text-left z-10"
          >
            <div className="font-caveat text-xl text-[#6FE6AF]">Corporate Discount Systems</div>
            <div className="font-tb text-lg font-semibold mt-0.5 tabular-nums">
              15% Partner Rate
            </div>
            <div className="text-[11px] text-white/60 mt-1">Verified company dining perks</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 240, y: 120 }}
            animate={inView ? { opacity: 1, x: parallax.x, y: parallax.y } : {}}
            transition={{ duration: 0.5 }}
            className="hidden md:block w-[14.5rem] rounded-2xl bg-[#6FE6AF] text-[#101A16] p-4 shadow-[0_24px_45px_rgba(16,26,22,0.1)] absolute right-14 bottom-0 text-left z-10"
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#017A4F]">
              Loyalty Systems
            </div>
            <div className="font-tb text-2xl font-bold mt-0.5 tabular-nums">5 / 6 Visits</div>
            <div className="text-xs font-medium text-[#101A16]/75 mt-0.5">
              Turn visitors into regulars
            </div>
          </motion.div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 273 270"
            fill="none"
            aria-hidden="true"
            className="hidden md:block absolute right-0 top-0 w-56 h-auto pointer-events-none opacity-80"
          >
            <motion.path
              d="M311 1.68286C343 58.3765 340.634 109.59 293 170.684C270 200.183 261.338 205.751 240.5 216.729C204.832 235.521 171.191 235.835 138.33 216.73C92.873 190.301 11.0011 132.831 34.632 69.113C39.0918 57.0879 48.9577 36.0843 63.954 35.2139C101.932 33.0095 139.238 61.7224 167.113 83.9768C189.658 101.975 219.266 122.891 224.54 153.406C226.987 167.565 220.733 183.741 205.102 184.791C165.27 187.469 130.229 149.822 104.236 125.123C81.8476 103.849 57.2771 79.5484 53.6984 47.2038C52.5137 36.4962 54.4169 27.0572 63.0089 20.101C74.5855 10.7283 112.824 50.8305 118.527 58.3765C150.505 100.69 138.908 170.456 108.407 210.352C97.014 225.255 81.9392 241.205 66.803 252.289C46.7968 266.94 24.646 267.966 1.02286 268.427"
              stroke="#6FE6AF"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.4 }}
            />
          </svg>

          <div className="relative z-20 max-w-[38rem] flex flex-col items-center">
            <div className="flex items-center gap-3 mb-8 sm:mb-10">
              {[QrCode, Star, Building2, Award].map((Icon, i) => (
                <div
                  key={i}
                  className="w-11 h-11 rounded-[0.7rem] bg-[#1C2B25] text-[#6FE6AF] flex items-center justify-center"
                >
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>

            <h2 className="tb-title-h1 text-[#1A2420] text-balance">
              Ready to put your menu on every table?
            </h2>

            <p className="mt-4 mb-7 font-tb text-base sm:text-lg text-[#1A2420]/70 max-w-[27rem] leading-relaxed">
              Create your free account and publish your first digital menu today.
            </p>

            <button
              type="button"
              onClick={() => onOpenModal('waitlist')}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#101A16] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Get started — it&apos;s free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#101A16] text-white rounded-t-[1.5rem] sm:rounded-t-[2rem] pt-12 sm:pt-16 pb-8 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-10">
            <div className="space-y-2.5 max-w-[20rem]">
              <span className="font-tb text-xl tracking-[-0.02em] text-[#6FE6AF]">
                DineIn<strong className="font-bold text-white">Menu</strong>
              </span>
              <p className="font-tb text-xs text-white/60 leading-relaxed">
                QR menus, guest reviews, corporate discounts and loyalty systems that help you grow — all in one platform.
              </p>
            </div>

            <div className="h-[2px] md:hidden w-full bg-[#2B3D35]" />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-8 text-sm">
              <div className="space-y-3">
                <div className="font-tb text-xs font-semibold uppercase tracking-wider text-white/45">
                  Product
                </div>
                <nav className="flex flex-col gap-2.5">
                  <a
                    href="#tb-features"
                    className="font-tb text-sm font-medium text-white/80 hover:text-[#6FE6AF] transition-colors"
                  >
                    Features
                  </a>
                  <a
                    href="#tb-pricing"
                    className="font-tb text-sm font-medium text-white/80 hover:text-[#6FE6AF] transition-colors"
                  >
                    Pricing
                  </a>
                  <a
                    href="#tb-benefits"
                    className="font-tb text-sm font-medium text-white/80 hover:text-[#6FE6AF] transition-colors"
                  >
                    How it works
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenModal('enterprise')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </nav>
              </div>

              <div className="space-y-3">
                <div className="font-tb text-xs font-semibold uppercase tracking-wider text-white/45">
                  Company
                </div>
                <nav className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal('enterprise')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('waitlist')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Create account
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('login')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Dashboard
                  </button>
                </nav>
              </div>

              <div className="space-y-3 col-span-2 sm:col-span-1">
                <div className="font-tb text-xs font-semibold uppercase tracking-wider text-white/45">
                  Legal
                </div>
                <nav className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal('privacy')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Privacy policy
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('terms')}
                    className="font-tb text-sm font-medium text-left text-white/80 hover:text-[#6FE6AF] transition-colors cursor-pointer"
                  >
                    Terms of service
                  </button>
                </nav>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50 font-medium">
            <span>© 2026 DineInMenu. All rights reserved.</span>
            <span>Built for restaurants that want to grow.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
