import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Globe,
  Search,
  QrCode,
  Star,
  Building2,
  Award,
  Check,
  Menu,
  X,
} from 'lucide-react';
import { DineMenuIconMark, DineInMenuWordmark } from '../DineMenuIcons';
import { ModalKind } from '../Modals';

interface HappenBoardHeroProps {
  onOpenModal: (modal: ModalKind) => void;
  onOpenTour: () => void;
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}

type SystemTabId = 'QR Menu' | 'Reviews' | 'Corporate Discount Systems' | 'Loyalty Systems';

const SYSTEM_TABS: {
  id: SystemTabId;
  shortLabel: string;
  title: string;
  subtitle: string;
  metric: string;
  image: string;
  imageAlt: string;
  cards: { label: string; value: string; badge: string; img?: string }[];
}[] = [
  {
    id: 'QR Menu',
    shortLabel: 'QR Menu',
    title: 'Mobile-First QR Menu',
    subtitle:
      'Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required. Print-ready QR codes for tables, menus and windows.',
    metric: '3 min setup · Live 24/7',
    image: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    imageAlt: 'Scan QR menu card opening Bistro mobile digital menu',
    cards: [
      {
        label: 'Pasta',
        value: 'BHD 6.5',
        badge: 'Table QR',
        img: '/src/assets/images/bistro_pasta_plate_1797512217966.jpg',
      },
      {
        label: 'Grilled Chicken',
        value: 'BHD 8.9',
        badge: 'Window QR',
        img: '/src/assets/images/bistro_grilled_chicken_1797512218558.jpg',
      },
      {
        label: 'Fresh Salad',
        value: 'BHD 4.2',
        badge: 'Menu QR',
        img: '/src/assets/images/bistro_fresh_salad_1797512220508.jpg',
      },
    ],
  },
  {
    id: 'Reviews',
    shortLabel: 'Reviews',
    title: 'Guest Reviews System',
    subtitle:
      'Capture direct guest ratings right inside the table QR experience while dining memories are fresh, and display authentic restaurant owner feedback.',
    metric: '4.9 ★ Guest Feedback',
    image: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
    imageAlt: 'Restaurant review summary displaying 4.9 stars and verified guest quote',
    cards: [
      { label: 'Post-menu rating prompt', value: '5-Star Flow', badge: 'Reviews' },
      { label: 'Dish feedback tags', value: 'Guest Favorites', badge: 'Dish Notes' },
      { label: 'Public review showcase', value: 'Owner Insights', badge: 'Trust' },
    ],
  },
  {
    id: 'Corporate Discount Systems',
    shortLabel: 'Corporate',
    title: 'Corporate Discount Systems',
    subtitle:
      'Run structured corporate discount programs for nearby companies, partner offices, and corporate dining groups directly inside DineInMenu.',
    metric: '15% Corporate Rate',
    image: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
    imageAlt: 'Corporate dining pass card and verified 15% company discount bill summary',
    cards: [
      { label: 'Corporate Partner', value: '15% Off', badge: 'Partner Tiers' },
      { label: 'Weekday Office Lunch', value: '10% Off', badge: 'Lunch Offers' },
      { label: 'Verified Staff Dining', value: 'QR Links', badge: 'Active' },
    ],
  },
  {
    id: 'Loyalty Systems',
    shortLabel: 'Loyalty',
    title: 'Loyalty Systems',
    subtitle:
      'Turn first-time table visitors into regular guests with built-in loyalty programs, visit milestones, and recurring promotions.',
    metric: '5/6 Visits · Reward Next',
    image: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    imageAlt: 'Digital loyalty rewards card with emerald visit checkmarks and gift reward',
    cards: [
      { label: 'Visit stamp milestones', value: '5 table scans', badge: 'Stamps' },
      { label: 'Member-only promotions', value: 'Member Offer', badge: 'Promotions' },
      { label: 'Redemption tracking', value: 'Repeat visits', badge: 'Analytics' },
    ],
  },
];

const BISTRO_ITEMS = [
  {
    label: 'PASTA',
    title: 'Pasta',
    meta: 'BHD 6.5 · Fresh pasta prepared to order',
    img: '/src/assets/images/bistro_pasta_plate_1797512217966.jpg',
  },
  {
    label: 'GRILL',
    title: 'Grilled Chicken',
    meta: 'BHD 8.9 · Tender grilled chicken breast',
    img: '/src/assets/images/bistro_grilled_chicken_1797512218558.jpg',
  },
  {
    label: 'SALADS',
    title: 'Fresh Salad',
    meta: 'BHD 4.2 · Crisp garden greens',
    img: '/src/assets/images/bistro_fresh_salad_1797512220508.jpg',
  },
];

function StampTicket({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[288px] bg-[#1E1E1E] text-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] pointer-events-auto">
      <div
        aria-hidden="true"
        className="w-full h-[6px] overflow-hidden flex justify-between px-1 pointer-events-none select-none"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 -mt-[5px]" />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-y-2 left-0 w-[6px] overflow-hidden flex flex-col justify-between pointer-events-none select-none"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 -ml-[5px]" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-2 right-0 w-[6px] overflow-hidden flex flex-col justify-between pointer-events-none select-none"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 ml-[1px]" />
        ))}
      </div>

      <div className="px-7 py-6">
        <div className="w-8 h-8 rounded-full bg-[#01A369] text-white flex items-center justify-center mb-3.5 shadow-xs">
          {icon}
        </div>
        <h3 className="font-display text-[15px] font-bold mb-2">{title}</h3>
        <p className="font-serif-editorial text-[13px] text-white/85 leading-relaxed">{desc}</p>
      </div>

      <div
        aria-hidden="true"
        className="w-full h-[6px] overflow-hidden flex justify-between px-1 pointer-events-none select-none"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 mt-[1px]" />
        ))}
      </div>
    </div>
  );
}

export function HappenBoardHero({
  onOpenModal,
  onOpenTour,
  onSwitchDesign,
}: HappenBoardHeroProps) {
  const [heroView, setHeroView] = useState<'QR Menu' | 'Reviews' | 'Corporate' | 'Loyalty'>('QR Menu');
  const [menuLang, setMenuLang] = useState<'EN' | 'AR'>('EN');
  const [activeStudioTab, setActiveStudioTab] = useState<SystemTabId>('QR Menu');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeStudio = SYSTEM_TABS.find((t) => t.id === activeStudioTab) || SYSTEM_TABS[0];

  const activeHeroVisual =
    heroView === 'QR Menu'
      ? {
          img: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
          alt: 'Scan QR menu stand opening Bistro mobile digital menu',
          eyebrow: 'QR Menu · 3 min setup',
          headline: 'Mobile QR menu, ready in seconds.',
          badge: '0 app download required',
        }
      : heroView === 'Reviews'
      ? {
          img: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
          alt: 'Restaurant review summary showing 4.9 stars and guest quote',
          eyebrow: 'Reviews · Guest Feedback',
          headline: 'Collect verified guest reviews.',
          badge: '4.9 ★ Guest Feedback',
        }
      : heroView === 'Corporate'
      ? {
          img: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
          alt: 'Corporate dining partner pass with 15% discount applied to bill',
          eyebrow: 'Corporate Discount Systems',
          headline: 'Corporate dining discounts built in.',
          badge: 'Corporate Partner · 15% Off',
        }
      : {
          img: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
          alt: 'Digital loyalty stamp card showing 5 of 6 visits and reward unlocked',
          eyebrow: 'Loyalty Systems · Retention',
          headline: 'Reward regulars with every visit.',
          badge: '5 / 6 Visits · Reward Next',
        };

  return (
    <>
      {/* Top Announcement Utility Bar */}
      <div className="w-full bg-[#1E1E1E] text-white text-[11px] px-4 py-2">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#6EE7B7]" />
              <span>{menuLang}</span>
            </button>
            <span className="text-white/25">|</span>
            <div className="inline-flex items-center gap-1 bg-white/10 rounded-[2px] px-1 py-0.5">
              <button
                type="button"
                onClick={() => onSwitchDesign('option1')}
                className="px-2 py-0.5 rounded-[2px] text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors"
              >
                Option 1
              </button>
              <button
                type="button"
                onClick={() => onSwitchDesign('option2')}
                className="px-2 py-0.5 rounded-[2px] bg-[#01A369] text-white text-[10px] font-bold cursor-pointer"
              >
                Option 2
              </button>
              <button
                type="button"
                onClick={() => onSwitchDesign('option3')}
                className="px-2 py-0.5 rounded-[2px] text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors"
              >
                Option 3
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-white/90">
            <span className="font-semibold text-[#6EE7B7]">New</span>
            <span>— guest online ordering is live ·</span>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="underline underline-offset-4 font-semibold text-white hover:text-[#6EE7B7] cursor-pointer"
            >
              Start free
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-white/90">
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="hidden sm:inline-flex items-center gap-1 hover:text-white cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Features</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="inline-flex items-center gap-1 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Start free</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating White Navigation Box inside Light Mint-Green #F3FBF7 canvas */}
      <div className="bg-[#F3FBF7] pt-3 px-4 relative z-30">
        <header className="max-w-[1160px] mx-auto bg-white border border-[#D5EDE2] rounded-[3px] shadow-[0_2px_12px_rgba(1,163,105,0.06)] px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#" className="shrink-0" aria-label="DineInMenu home">
            <DineInMenuWordmark />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-[12.5px] font-medium text-[#1E1E1E]">
            <a href="#hb-features" className="hover:text-[#01A369] whitespace-nowrap">
              Features
            </a>
            <a href="#hb-pricing" className="hover:text-[#01A369] whitespace-nowrap">
              Pricing
            </a>
            <a href="#hb-suite" className="hover:text-[#01A369] whitespace-nowrap">
              How it works
            </a>
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="hover:text-[#01A369] cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('login')}
              className="hidden sm:inline-flex px-4 py-2 text-[12px] font-medium text-[#1E1E1E] bg-white border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-3 sm:px-4 py-2 text-[11.5px] sm:text-[12px] font-semibold text-white bg-[#01A369] hover:bg-[#017A4F] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Get started
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-[2px] border border-[#D5EDE2] text-[#1E1E1E] hover:border-[#01A369] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="lg:hidden max-w-[1160px] mx-auto mt-2 bg-white border border-[#D5EDE2] rounded-[3px] shadow-md p-4 space-y-2.5 text-[13px] font-medium text-[#1E1E1E]">
            <a
              href="#hb-features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-[#01A369]"
            >
              Features
            </a>
            <a
              href="#hb-pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-[#01A369]"
            >
              Pricing
            </a>
            <a
              href="#hb-suite"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-[#01A369]"
            >
              How it works
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('contact');
              }}
              className="block w-full text-left py-1.5 hover:text-[#01A369] cursor-pointer"
            >
              Contact
            </button>
            <div className="pt-2.5 border-t border-[#E5F2EC] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('login');
                }}
                className="flex-1 py-2 text-center text-[12px] font-medium border border-[#D5EDE2] rounded-[2px] cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('pricing');
                }}
                className="flex-1 py-2 text-center text-[12px] font-semibold text-white bg-[#01A369] rounded-[2px] cursor-pointer"
              >
                Get started
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hero Section on Light Green #F3FBF7 */}
      <section className="relative bg-gradient-to-b from-[#F3FBF7] via-[#ECFDF5]/60 to-[#F3FBF7] pt-10 sm:pt-16 pb-14 sm:pb-16 px-4 overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[780px] mx-auto text-center"
        >
          <h1 className="font-display text-[38px] sm:text-[52px] md:text-[60px] font-normal tracking-[-0.035em] leading-[1.03] text-[#1E1E1E] text-balance">
            Your restaurant,{' '}
            <span className="text-[#01A369] font-semibold">on every table</span>
          </h1>

          <p className="font-serif-editorial mt-5 text-[15.5px] sm:text-[17.5px] text-[#4B5563] max-w-[600px] mx-auto leading-[1.45]">
            DineInMenu turns your menu into a digital experience. Guests scan a QR code to browse, order and pay from their phone — and you get powerful insights to grow.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-6 py-3 bg-[#01A369] hover:bg-[#017A4F] text-white text-[12.5px] font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              Start free
            </button>
            <a
              href="#hb-suite"
              className="px-5 py-3 bg-white hover:bg-[#ECFDF5] text-[#1E1E1E] text-[12.5px] font-semibold border border-[#D5EDE2] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              See how it works →
            </a>
          </div>
          <p className="mt-3 text-[11.5px] font-medium text-[#4B5563]">
            Trusted by independent restaurants, cafés and chains
          </p>
        </motion.div>

        {/* Executive Hero Showcase: Crisp Option 1 UI Visual + Live Bistro Menu Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[1000px] mx-auto mt-10"
        >
          <div className="rounded-2xl bg-white overflow-hidden shadow-[0_32px_90px_rgba(1,84,54,0.12)] border border-[#D5EDE2] grid grid-cols-1 md:grid-cols-12">
            {/* Left Column: Uncropped Option 1 System Visual Card */}
            <div className="relative md:col-span-6 bg-[#ECF7F2] flex flex-col justify-between p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-[4px] shadow-xs border border-[#D5EDE2]">
                  <span className="w-5.5 h-5.5 rounded-md bg-[#ECFDF5] text-[#017A4F] font-display text-[11px] font-extrabold flex items-center justify-center">
                    B
                  </span>
                  <span className="font-display text-xs font-bold text-[#1E1E1E]">Bistro</span>
                  <span className="text-[#D1D5DB]">|</span>
                  <span className="text-[11px] font-semibold text-[#017A4F]">DineInMenu</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-white text-[10px] font-semibold text-[#017A4F] border border-[#D5EDE2]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#01A369]" />
                  {activeHeroVisual.badge}
                </span>
              </div>

              <div className="my-4 rounded-xl overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
                <div className="aspect-[4/3] w-full bg-[#ECF7F2]">
                  <img
                    src={activeHeroVisual.img}
                    alt={activeHeroVisual.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#017A4F] mb-1">
                    {activeHeroVisual.eyebrow}
                  </div>
                  <h2 className="font-display text-xl sm:text-[24px] font-bold text-[#1E1E1E] tracking-tight leading-[1.15]">
                    {activeHeroVisual.headline}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenTour}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[3px] bg-[#01A369] hover:bg-[#017A4F] text-white text-[12px] font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>See how it works</span>
                  </button>
                  <span className="px-3 py-2 rounded-[3px] bg-white text-[#017A4F] border border-[#D5EDE2] text-[11px] font-bold tracking-tight">
                    Get started — it&apos;s free
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean KPI Summary + Interactive Bistro Menu & 4 Modules */}
            <div className="md:col-span-6 bg-[#F4FBF7] p-5 sm:p-7 flex flex-col justify-between gap-4 border-t md:border-t-0 md:border-l border-[#E2F2EA]">
              {/* Top KPI Summary Card (Exact Option 1 Metrics) */}
              <div className="rounded-xl bg-white p-3.5 border border-[#D5EDE2] shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10.5px] font-semibold text-[#017A4F] mb-2.5">
                  <span>DineInMenu Dashboard</span>
                  <span className="px-2 py-0.5 rounded-[2px] bg-[#ECFDF5] text-[#01A369] font-bold">
                    A menu your guests will love
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  <div className="px-2 sm:px-2.5 py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC]">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      First Menu
                    </div>
                    <div className="font-display text-[13px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums">
                      3 min
                    </div>
                  </div>
                  <div className="px-2 sm:px-2.5 py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC]">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      App Download
                    </div>
                    <div className="font-display text-[13px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums">
                      0
                    </div>
                  </div>
                  <div className="px-2 sm:px-2.5 py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC]">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      Updated
                    </div>
                    <div className="font-display text-[13px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums">
                      24/7
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Live Bistro Menu & Module Selector */}
              <div className="rounded-xl bg-white p-3.5 sm:p-4 border border-[#D5EDE2] shadow-sm flex-1 flex flex-col justify-between">
                <div>
                  <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-1 bg-[#F3FBF7] p-1 rounded-lg mb-3 border border-[#E2F2EA]">
                    {(['QR Menu', 'Reviews', 'Corporate', 'Loyalty'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setHeroView(tab)}
                        className={`sm:flex-1 py-1.5 rounded-md text-[10.5px] font-semibold transition-colors cursor-pointer ${
                          heroView === tab
                            ? 'bg-[#01A369] text-white shadow-2xs'
                            : 'text-[#5D5D5D] hover:text-[#1E1E1E]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {BISTRO_ITEMS.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center gap-3 p-2 rounded-lg bg-[#F8FCFA] border border-[#E6F3EC] hover:border-[#01A369]/40 transition-colors"
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-md object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="text-[11.5px] font-bold text-[#1E1E1E] truncate">
                              {item.title}
                            </span>
                            <span className="text-[9px] font-bold text-[#017A4F] bg-[#D1FAE5] px-1.5 py-0.5 rounded-[2px] shrink-0">
                              {item.label}
                            </span>
                          </div>
                          <div className="text-[10.5px] text-[#5D5D5D] truncate mt-0.5">{item.meta}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#E6F3EC] flex flex-wrap items-center justify-between gap-1.5 text-[10.5px]">
                  <span className="font-semibold text-[#4B5563]">Table QR · Reviews · Corporate · Loyalty</span>
                  <span className="font-bold text-[#01A369] shrink-0">Live 24/7 ✓</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Exact Option 1 Trust Strip & 3 Key Metrics */}
        <div className="max-w-[920px] mx-auto mt-10 sm:mt-14 pt-6 border-t border-[#D5EDE2] text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-2 mb-6 sm:mb-7 text-[11.5px] sm:text-[12px] font-semibold text-[#1E1E1E]">
            <span className="inline-flex items-center gap-1.5">
              <QrCode className="w-4 h-4 text-[#01A369]" /> QR Menu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#01A369]" /> Reviews
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#01A369]" /> Corporate Discount Systems
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#01A369]" /> Loyalty Systems
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 max-w-[620px] mx-auto">
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                3 min
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1 leading-tight">
                to your first live menu
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                0
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1 leading-tight">
                app download required
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                24/7
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1 leading-tight">
                menu always updated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White Scalloped Section: "Run your whole restaurant from one dashboard." + STICKY Dashboard & Scrolling Stamp Cards */}
      <section id="hb-suite" className="relative bg-[#F3FBF7] pt-4 pb-8 overflow-x-clip">
        <div className="hidden md:block absolute left-6 xl:left-16 top-0 z-20 bg-[#A7F3D0] text-[#0A0A0A] px-5 py-3.5 -rotate-[8deg] shadow-md rounded-[2px] border border-[#01A369]/20 text-center">
          <div className="font-serif-editorial text-[11px] font-semibold leading-snug">
            Everything Included
            <br />
            in One Dashboard
          </div>
        </div>

        <div className="h-[28px] w-full hb-scalloped-edge-top" aria-hidden="true" />

        <div className="bg-white px-4 pt-8 pb-16 relative">
          <div className="max-w-[720px] mx-auto text-center mb-10">
            <h2 className="font-display text-[30px] sm:text-[40px] font-normal tracking-[-0.03em] leading-[1.1] text-[#1E1E1E]">
              Run your whole restaurant from one dashboard.
            </h2>
            <p className="font-serif-editorial text-[15px] text-[#5D5D5D] mt-3">
              Stop juggling separate tools. DineInMenu brings your QR menu, guest reviews, corporate discount systems, and loyalty programs together.
            </p>
          </div>

          <div className="relative max-w-[960px] mx-auto">
            {/* STICKY PINNED DASHBOARD */}
            <div className="lg:sticky lg:top-20 z-10 max-w-[820px] mx-auto">
              <div className="rounded-xl bg-[#1E1E1E] p-2.5 sm:p-3.5 shadow-[0_28px_70px_rgba(1,163,105,0.14)]">
                <div className="rounded-lg bg-white overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#1E1E1E] text-white flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2">
                      <DineMenuIconMark size={16} />
                      <span className="font-display font-bold">DineInMenu Dashboard</span>
                    </div>
                    <span className="text-[#6EE7B7] font-medium">{activeStudio.metric}</span>
                  </div>

                  <div className="grid grid-cols-12 min-h-[300px]">
                    {/* Left Module Rail (Strictly the 4 Core Systems) */}
                    <div className="col-span-12 sm:col-span-3 bg-[#F7FCF9] border-b sm:border-b-0 sm:border-r border-[#E2F2EA] p-2.5 grid grid-cols-2 sm:flex sm:flex-col gap-1.5">
                      {SYSTEM_TABS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveStudioTab(t.id)}
                          className={`text-left px-2.5 py-1.5 rounded-[3px] text-[10.5px] font-semibold truncate transition-colors cursor-pointer ${
                            activeStudioTab === t.id
                              ? 'bg-[#01A369] text-white shadow-2xs'
                              : 'text-[#4B5563] hover:text-[#1E1E1E] hover:bg-white'
                          }`}
                        >
                          {t.shortLabel}
                        </button>
                      ))}
                    </div>

                    {/* Right Active Workspace Canvas */}
                    <div className="col-span-12 sm:col-span-9 p-4 sm:p-6 bg-white flex flex-col justify-between gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                        <div className="sm:col-span-7">
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#1E1E1E]">
                            {activeStudio.title}
                          </h3>
                          <p className="font-serif-editorial text-xs text-[#5D5D5D] mt-1 leading-relaxed">
                            {activeStudio.subtitle}
                          </p>
                          <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#017A4F]">
                            <Check className="w-3.5 h-3.5 text-[#01A369]" />
                            <span>Changes appear immediately for guests</span>
                          </div>
                        </div>
                        <div className="sm:col-span-5 aspect-[4/3] rounded-lg overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
                          <img
                            src={activeStudio.image}
                            alt={activeStudio.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeStudio.cards.map((c) => (
                          <div
                            key={c.label}
                            className="rounded-lg border border-[#D5EDE2] bg-[#F8FCFA] overflow-hidden flex flex-col justify-between"
                          >
                            {c.img && (
                              <div className="h-24 sm:h-20 w-full overflow-hidden">
                                <img
                                  src={c.img}
                                  alt={c.label}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div className="p-3 flex flex-col justify-between flex-1 gap-1.5">
                              <span className="inline-block self-start px-1.5 py-0.5 rounded-[2px] bg-[#D1FAE5] text-[9.5px] font-bold text-[#017A4F] uppercase tracking-wide">
                                {c.badge}
                              </span>
                              <div>
                                <div className="font-display text-[11.5px] font-bold text-[#1E1E1E] leading-snug">
                                  {c.label}
                                </div>
                                <div className="font-display text-xs font-extrabold text-[#01A369] mt-0.5 tabular-nums">
                                  {c.value}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SCROLLING OVERLAY LAYER: 3 Serrated StampTickets (100% Option 1 Systems) */}
            <div className="relative z-20 mt-8 lg:-mt-[95px] pt-4 lg:pt-8 pb-6 lg:pb-8 pointer-events-auto lg:pointer-events-none">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-[#CBE5D8]"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:block lg:space-y-36 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-start"
                >
                  <StampTicket
                    icon={<QrCode className="w-4 h-4" />}
                    title="QR Menu & Placement"
                    desc="Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required. Print-ready QRs for tables, menus, and windows."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-end"
                >
                  <StampTicket
                    icon={<Star className="w-4 h-4" />}
                    title="Guest Reviews System"
                    desc="Gather guest ratings straight from the QR menu while dining memories are fresh and turn great service into trusted social proof."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-start"
                >
                  <StampTicket
                    icon={<Building2 className="w-4 h-4" />}
                    title="Corporate Discounts & Loyalty"
                    desc="Manage verified corporate discount programs for nearby partner offices and built-in visit milestones that turn everyday diners into regulars."
                  />
                </motion.div>
              </div>
            </div>
          </div>

          <div className="mt-14 text-center relative z-20">
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-6 py-2.5 bg-[#01A369] hover:bg-[#017A4F] text-white text-[12px] font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              Get started — it&apos;s free
            </button>
            <div className="mt-2 text-[11px] font-serif-editorial text-[#5D5D5D]">
              Start free. Upgrade when you need more menus, seats or features.
            </div>
          </div>
        </div>

        <div className="h-[28px] w-full hb-scalloped-edge-bottom" aria-hidden="true" />
      </section>
    </>
  );
}
