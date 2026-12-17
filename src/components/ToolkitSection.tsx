import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, Star, Building2, Award, Check, Globe } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

type TabId = 'qr-menu' | 'reviews' | 'corporate' | 'loyalty';

interface TabConfig {
  id: TabId;
  title: string;
  icon: React.ReactNode;
  paragraphs: string[];
  previewTag: string;
  previewHeadline: string;
  previewBadge: string;
  image: string;
  imageAlt: string;
  panelTitle: string;
  panelSubtitle: string;
  items: { label: string; desc: string; enabled: boolean }[];
  chips: string[];
}

const TABS: TabConfig[] = [
  {
    id: 'qr-menu',
    title: 'QR Menu',
    icon: <QrCode className="w-5 h-5" />,
    paragraphs: [
      'Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required.',
      'We give you print-ready QR codes to put on tables, menus and windows. Edit sections, items, prices and availability anytime and changes go live 24/7.',
    ],
    previewTag: 'QR Menu · 3 min setup',
    previewHeadline: 'Bistro Digital Menu',
    previewBadge: 'Always updated 24/7',
    image: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    imageAlt: 'Scan QR menu card opening Bistro mobile menu',
    panelTitle: 'QR Menu Controls',
    panelSubtitle: 'Live in browser',
    items: [
      { label: 'Print-ready table QRs', desc: 'Tables, menus & window stickers', enabled: true },
      { label: 'Sections & photo options', desc: 'Modifiers & dietary tags in minutes', enabled: true },
      { label: 'Instant price updates', desc: 'Changes appear immediately for guests', enabled: true },
    ],
    chips: ['Table QR', 'EN / AR', 'No App', '24/7 Sync'],
  },
  {
    id: 'reviews',
    title: 'Reviews',
    icon: <Star className="w-5 h-5" />,
    paragraphs: [
      'Capture direct guest ratings right inside the table QR experience while dining memories are fresh.',
      'Understand what guests love across your menu and build lasting credibility trusted by independent restaurants, cafés and chains.',
    ],
    previewTag: 'Reviews · Guest Feedback',
    previewHeadline: 'Direct Table Ratings',
    previewBadge: '4.9 ★ Guest Feedback',
    image: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
    imageAlt: 'Restaurant review summary displaying 4.9 stars and verified guest quote',
    panelTitle: 'Review Settings',
    panelSubtitle: 'Owner dashboard',
    items: [
      { label: 'Post-menu rating prompt', desc: 'Collect quick star ratings per table', enabled: true },
      { label: 'Dish feedback tags', desc: 'Spot guest favorites & feedback early', enabled: true },
      { label: 'Public review showcase', desc: 'Highlight trusted owner & guest quotes', enabled: false },
    ],
    chips: ['5-Star Flow', 'Dish Notes', 'Owner Insights', 'Trust'],
  },
  {
    id: 'corporate',
    title: 'Corporate Discount Systems',
    icon: <Building2 className="w-5 h-5" />,
    paragraphs: [
      'Run structured corporate discount programs for nearby companies, partner offices, and corporate dining groups directly inside DineInMenu.',
      'Create verified partner rates and shareable QR links so corporate guests enjoy smooth weekday dining without manual staff verification.',
    ],
    previewTag: 'Corporate Discount Systems',
    previewHeadline: 'Company Partner Perks',
    previewBadge: '15% Corporate Rate',
    image: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
    imageAlt: 'Corporate dining pass card and verified 15% company discount bill summary',
    panelTitle: 'Corporate Rules',
    panelSubtitle: 'Partner access',
    items: [
      { label: 'Partner company tiers', desc: 'Dedicated rates per corporate group', enabled: true },
      { label: 'Shareable corporate links', desc: 'Track corporate redemptions cleanly', enabled: true },
      { label: 'Weekday lunch schedules', desc: 'Apply corporate offers automatically', enabled: true },
    ],
    chips: ['Partner Tiers', 'Lunch Offers', 'QR Links', 'Verified'],
  },
  {
    id: 'loyalty',
    title: 'Loyalty Systems',
    icon: <Award className="w-5 h-5" />,
    paragraphs: [
      'Turn first-time table visitors into regular guests with built-in loyalty programs and recurring promotions.',
      'Track guest visits, reward milestones, and see what promotions genuinely increase repeat order volume.',
    ],
    previewTag: 'Loyalty Systems · Retention',
    previewHeadline: 'Repeat Guest Rewards',
    previewBadge: '5/6 Visits · Reward Next',
    image: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    imageAlt: 'Digital loyalty rewards card with emerald visit checkmarks and gift reward',
    panelTitle: 'Loyalty Controls',
    panelSubtitle: 'Built-in growth',
    items: [
      { label: 'Visit stamp milestones', desc: 'Reward regulars after 5 table scans', enabled: true },
      { label: 'Member-only promotions', desc: 'Share seasonal offers with regulars', enabled: true },
      { label: 'Redemption tracking', desc: 'See which rewards drive repeat visits', enabled: false },
    ],
    chips: ['Stamps', 'Promotions', 'Regulars', 'Analytics'],
  },
];

export function ToolkitSection({ onOpenFeatures }: { onOpenFeatures: () => void }) {
  const [activeTabId, setActiveTabId] = useState<TabId>('qr-menu');
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    'Print-ready table QRs': true,
    'Sections & photo options': true,
    'Instant price updates': true,
    'Post-menu rating prompt': true,
    'Dish feedback tags': true,
    'Public review showcase': false,
    'Partner company tiers': true,
    'Shareable corporate links': true,
    'Weekday lunch schedules': true,
    'Visit stamp milestones': true,
    'Member-only promotions': true,
    'Redemption tracking': false,
  });
  const [activeChipIndex, setActiveChipIndex] = useState(0);
  const [pulseStep, setPulseStep] = useState(0);

  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPulseStep((s) => (s + 1) % 2);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  const handleToggle = (label: string) => {
    setToggles((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <section id="how-it-works" className="py-12 sm:py-24 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[1040px] mx-auto">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[650px] mx-auto mb-10 sm:mb-16"
        >
          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#017A4F] mb-2">
            Everything Included
          </div>
          <h2 className="font-display text-[28px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] text-balance">
            Run your whole restaurant from one dashboard.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-[14px] sm:text-[16px] text-neutral-600 leading-relaxed">
            Stop juggling separate tools. DineInMenu brings your QR menu, guest reviews, corporate discount systems, and loyalty programs together.
          </p>
          <div className="mt-5 sm:mt-7 flex justify-center">
            <ActionPillButton label="See how it works" variant="black" onClick={onOpenFeatures} />
          </div>
        </motion.div>

        {/* 2-Column Split: Vertical Feature Tabs + Right Interactive Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left 4 Feature Tabs */}
          <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <div
                  key={tab.id}
                  className={`transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setActiveChipIndex(0);
                    }}
                    className="w-full flex items-center gap-3.5 text-left py-1 cursor-pointer group"
                  >
                    <span className={isActive ? 'text-[#01A369]' : 'text-neutral-500 group-hover:text-[#01A369]'}>
                      {tab.icon}
                    </span>
                    <span className="font-display text-[17px] sm:text-[21px] font-bold tracking-tight text-[#0A0A0A]">
                      {tab.title}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-2.5 pl-0 sm:pl-8 space-y-2.5 text-[13.5px] text-neutral-600 leading-relaxed"
                      >
                        {tab.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Mint-Framed Dual Live Preview Cards */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-[#D1FAE5] via-[#B4F4D7] to-[#8EEAC0] p-3.5 sm:p-7 min-h-0 sm:min-h-[410px] flex flex-col sm:grid sm:grid-cols-12 gap-4 items-stretch sm:items-center overflow-hidden">
              {/* Left Bistro + Relevant System Photo Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:col-span-6 rounded-2xl bg-white border border-black/8 shadow-[0_18px_40px_rgba(0,0,0,0.12)] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-100 bg-[#FAFCFB]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-[#ECFDF5] text-[#017A4F] font-display text-xs font-extrabold flex items-center justify-center shrink-0">
                        B
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold text-[#0A0A0A]">Bistro</div>
                        <div className="text-[9.5px] text-neutral-500 truncate">{activeTab.previewTag}</div>
                      </div>
                    </div>
                    <Globe className="w-3.5 h-3.5 text-[#01A369] shrink-0" />
                  </div>

                  {/* Matched Crisp UI Visual with Zero Cropping */}
                  <div className="p-2.5 bg-[#ECF7F2]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECF7F2]">
                      <motion.img
                        src={activeTab.image}
                        alt={activeTab.imageAlt}
                        referrerPolicy="no-referrer"
                        animate={{ scale: pulseStep === 1 ? 1.02 : 1 }}
                        transition={{ duration: 2.2, ease: 'easeInOut' }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="mt-2 px-1 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-display text-[12.5px] font-bold text-[#0A0A0A] leading-tight truncate">
                          {activeTab.previewHeadline}
                        </div>
                        <div className="text-[10.5px] text-[#017A4F] font-semibold mt-0.5">
                          {activeTab.previewBadge}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-white text-[#0A0A0A] border border-black/8 text-[9.5px] font-bold shrink-0">
                        {activeTab.chips[activeChipIndex]}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Module Chips */}
                  <div className="p-3 bg-white flex flex-wrap items-center justify-between gap-1.5">
                    {activeTab.chips.map((w, idx) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setActiveChipIndex(idx)}
                        className={`px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-colors ${
                          activeChipIndex === idx
                            ? 'bg-[#01A369] text-white'
                            : 'bg-neutral-100 text-neutral-600 hover:bg-[#D1FAE5]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Right Settings Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab.id}-panel`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:col-span-6 rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/5 overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 bg-[#FAFAFA]">
                    <span className="text-[11px] font-semibold text-neutral-700">
                      DineInMenu Dashboard
                    </span>
                    <span className="text-[10px] font-semibold text-[#01A369]">Live</span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-baseline justify-between gap-2.5 mb-3">
                      <h3 className="font-display text-[15.5px] font-bold leading-tight text-[#0A0A0A]">
                        {activeTab.panelTitle}
                      </h3>
                      <span className="text-[10px] font-semibold text-[#01A369] whitespace-nowrap shrink-0">
                        {activeTab.panelSubtitle}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {activeTab.items.map((item) => {
                        const isOn = toggles[item.label] ?? item.enabled;
                        return (
                          <div
                            key={item.label}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-neutral-100"
                          >
                            <div className="min-w-0">
                              <div className="text-[11.5px] font-semibold text-[#0A0A0A] truncate">
                                {item.label}
                              </div>
                              <div className="text-[10px] text-neutral-500 truncate">{item.desc}</div>
                            </div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={isOn}
                              onClick={() => handleToggle(item.label)}
                              className={`w-8 h-4.5 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                                isOn ? 'bg-[#01A369]' : 'bg-neutral-300'
                              }`}
                            >
                              <span
                                className={`block w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform ${
                                  isOn ? 'translate-x-3.5' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[10.5px] text-neutral-500">
                      <span className="inline-flex items-center gap-1 text-[#017A4F] font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        Saved immediately
                      </span>
                      <span>Active: {activeTab.chips[activeChipIndex]}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
