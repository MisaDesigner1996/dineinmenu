import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { QrCode, Star, Building2, Award, Check, Globe } from 'lucide-react';
import { HandDrawnOval, TabellaShape } from './TabellaShapes';

interface FeatureItem {
  id: number;
  tab: string;
  shape: 'shape-1' | 'shape-2' | 'shape-3' | 'shape-4';
  title: string;
  content: string;
  image: string;
  imageAlt: string;
  leftCard: { label: string; value: string; sub: string };
  rightCard: { label: string; value: string; sub: string };
}

const FEATURES: FeatureItem[] = [
  {
    id: 0,
    tab: 'QR Menu',
    shape: 'shape-4',
    title: 'Mobile-First QR Menu',
    content:
      'Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required. Place QR codes on tables, printed menus, and windows, and update prices anytime 24/7.',
    image: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    imageAlt: 'Scan QR menu stand opening Bistro mobile menu',
    leftCard: {
      label: 'Print-Ready QR Placement',
      value: 'Table · Window · Menu',
      sub: 'Guests open your menu in their browser',
    },
    rightCard: {
      label: 'Bistro Live Menu',
      value: 'Pasta · BHD 6.5',
      sub: 'Changes appear immediately for guests',
    },
  },
  {
    id: 1,
    tab: 'Reviews',
    shape: 'shape-1',
    title: 'Guest Reviews System',
    content:
      'Capture direct guest ratings right inside the table QR experience while dining memories are fresh. Understand what guests love across your menu and build credibility trusted by restaurants.',
    image: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
    imageAlt: 'Restaurant review summary displaying 4.9 stars and verified guest quote',
    leftCard: {
      label: 'Post-menu rating prompt',
      value: '4.9 ★ Guest Feedback',
      sub: 'Collect quick star ratings per table',
    },
    rightCard: {
      label: 'Loved by restaurant owners',
      value: 'Aisha Al-Sayed',
      sub: '“Faster for them and for us.”',
    },
  },
  {
    id: 2,
    tab: 'Corporate Discount Systems',
    shape: 'shape-2',
    title: 'Corporate Discount Systems',
    content:
      'Run structured corporate discount programs for nearby companies, partner offices, and corporate dining groups directly inside DineInMenu with verified partner rates and shareable QR links.',
    image: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
    imageAlt: 'Corporate dining pass card and verified 15% company discount summary',
    leftCard: {
      label: 'Partner company tiers',
      value: 'Corporate Partner · 15% Off',
      sub: 'Weekday Office Lunch · 10% Off',
    },
    rightCard: {
      label: 'Shareable corporate links',
      value: 'Verified Staff Dining',
      sub: 'Smooth weekday dining without manual checks',
    },
  },
  {
    id: 3,
    tab: 'Loyalty Systems',
    shape: 'shape-3',
    title: 'Loyalty Systems',
    content:
      'Turn first-time table visitors into regular guests with built-in loyalty programs and recurring promotions. Track guest visits, reward milestones, and see what increases repeat order volume.',
    image: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    imageAlt: 'Digital loyalty rewards card showing 5 of 6 visits and reward unlocked',
    leftCard: {
      label: 'Visit stamp milestones',
      value: '5 / 6 Visits · Reward Next',
      sub: 'Reward regulars after table scans',
    },
    rightCard: {
      label: 'Reporting & Insights',
      value: 'Member Offer Active',
      sub: 'See which rewards drive repeat visits',
    },
  },
];

export function TabellaFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, amount: 0.3 });
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = Math.max(0, Math.min(0.999, -rect.top / totalScrollable));
      const idx = Math.min(3, Math.floor(progress * 4));
      setActiveIdx(idx);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTabClick = (idx: number) => {
    setActiveIdx(idx);
    const el = sectionRef.current;
    if (el && window.innerWidth >= 1024) {
      const totalScrollable = el.offsetHeight - window.innerHeight;
      const targetTop =
        window.scrollY + el.getBoundingClientRect().top + (totalScrollable * (idx + 0.15)) / 4;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const active = FEATURES[activeIdx];

  return (
    <section
      id="tb-features"
      ref={sectionRef}
      className="relative py-16 lg:py-0 lg:h-[300vh] px-4 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto lg:sticky lg:top-24 lg:py-12">
        {/* Top Row: Left Animated Title + Right 4-System Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="space-y-4 max-w-[40rem]">
            <div ref={titleRef} className="relative inline-block">
              <HandDrawnOval
                active={inView}
                strokeColor="#01A369"
                delay={0.3}
                className="absolute -left-4 -bottom-1.5 w-[5.8rem] h-[2.45rem] pointer-events-none"
              />
              <span className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
                Features
              </span>
            </div>
            <h2 className="tb-title-h2 text-[#1A2420]">
              QR menus, reviews, corporate &amp; loyalty in one platform.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-1">
            {FEATURES.map((feat, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-tb text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#101A16] text-white'
                      : 'bg-[#F8FCFA] text-[#1A2420]/60 hover:bg-[#1C2B25] hover:text-white border border-[#1A2420]/8'
                  }`}
                >
                  <TabellaShape
                    type={feat.shape}
                    className={`w-3.5 h-3.5 ${isSelected ? 'text-[#6FE6AF]' : 'text-current'}`}
                  />
                  <span>{feat.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ticket-Notched Sticky Feature Stage */}
        <div className="tb-clip-horizontal bg-[#ECF4F0] p-6 sm:p-10 lg:p-12 relative overflow-hidden min-h-[430px] sm:min-h-[460px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left Narrative Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2.5">
                  {[QrCode, Star, Building2, Award].map((Icon, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-[0.65rem] flex items-center justify-center ${
                        i === activeIdx
                          ? 'bg-[#101A16] text-[#6FE6AF]'
                          : 'bg-white text-[#1A2420]/50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  ))}
                </div>
                <h3 className="tb-title-h4 text-[#1A2420]">{active.title}</h3>
                <p className="font-tb text-base text-[#1A2420]/75 leading-relaxed">
                  {active.content}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-semibold text-[#017A4F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Changes go live immediately
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-4 h-4" /> EN / العربية
                  </span>
                </div>
              </div>

              {/* Right Crisp Uncropped UI Stage + Floating UI Cards */}
              <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center justify-center sm:h-[340px] gap-3 sm:gap-0">
                <div className="relative w-full max-w-[33rem] h-[220px] sm:h-[310px] rounded-[1.25rem] overflow-hidden shadow-lg border border-white bg-[#ECF7F2] p-2">
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Mobile Compact Summary Cards (under sm) */}
                <div className="grid grid-cols-1 sm:hidden gap-2.5 w-full">
                  <div className="rounded-xl bg-white p-3 border border-[#1A2420]/8 shadow-xs">
                    <div className="text-[10.5px] font-semibold text-[#01A369]">
                      {active.leftCard.label}
                    </div>
                    <div className="font-tb text-sm font-bold text-[#1A2420] mt-0.5">
                      {active.leftCard.value}
                    </div>
                    <div className="text-[10.5px] text-[#1A2420]/60 mt-0.5">
                      {active.leftCard.sub}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#101A16] text-white p-3 shadow-xs">
                    <div className="text-[10.5px] font-semibold text-[#6FE6AF]">
                      {active.rightCard.label}
                    </div>
                    <div className="font-tb text-sm font-bold mt-0.5">
                      {active.rightCard.value}
                    </div>
                    <div className="text-[10.5px] text-white/65 mt-0.5">
                      {active.rightCard.sub}
                    </div>
                  </div>
                </div>

                {/* Floating Left UI Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: 12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="hidden sm:block absolute left-0 bottom-2 w-[14.5rem] rounded-2xl bg-white p-3.5 shadow-[0_20px_30px_rgba(16,26,22,0.1)] border border-[#1A2420]/8"
                >
                  <div className="text-[11px] font-semibold text-[#01A369]">
                    {active.leftCard.label}
                  </div>
                  <div className="font-tb text-base font-bold text-[#1A2420] mt-0.5">
                    {active.leftCard.value}
                  </div>
                  <div className="text-[11px] text-[#1A2420]/60 mt-0.5">{active.leftCard.sub}</div>
                </motion.div>

                {/* Floating Right UI Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: -12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18 }}
                  className="hidden sm:block absolute right-0 top-2 w-[14.5rem] rounded-2xl bg-[#101A16] text-white p-3.5 shadow-[0_20px_30px_rgba(16,26,22,0.18)]"
                >
                  <div className="text-[11px] font-semibold text-[#6FE6AF]">
                    {active.rightCard.label}
                  </div>
                  <div className="font-tb text-base font-bold mt-0.5">
                    {active.rightCard.value}
                  </div>
                  <div className="text-[11px] text-white/65 mt-0.5">{active.rightCard.sub}</div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
