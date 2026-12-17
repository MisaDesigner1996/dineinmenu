import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronLeft, ChevronRight, Check, Building2, Award, QrCode } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

const MENU_FILTERS = [
  { key: 'All', count: 3, items: 'Pasta (BHD 6.5) · Grilled Chicken (BHD 8.9) · Fresh Salad (BHD 4.2)' },
  { key: 'Pasta', count: 1, items: 'Pasta — BHD 6.5 · Prepared fresh to order' },
  { key: 'Grill', count: 1, items: 'Grilled Chicken — BHD 8.9 · Served hot' },
  { key: 'Salads', count: 1, items: 'Fresh Salad — BHD 4.2 · Crisp garden greens' },
];

const REVIEWS = [
  {
    quote: '“Our guests love scanning and ordering from their phones. It’s faster for them and for us.”',
    author: 'Aisha Al-Sayed',
    venue: 'Café owner',
  },
  {
    quote: '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    author: 'Jassim Noor',
    venue: 'Restaurant manager',
  },
  {
    quote: '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    author: 'Mariam Khalid',
    venue: 'Bistro owner',
  },
];

const CORPORATE_TIERS = [
  'Corporate Partner · 15% Off',
  'Weekday Office Lunch · 10% Off',
  'Verified Staff Dining · Active',
];

export function BentoFeaturesSection({ onBrowseAll }: { onBrowseAll: () => void }) {
  const [menuFilter, setMenuFilter] = useState('All');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [tierIdx, setTierIdx] = useState(0);
  const [loyaltySlide, setLoyaltySlide] = useState<0 | 1>(0);
  const [isAvailable, setIsAvailable] = useState(true);
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  const activeCategory = MENU_FILTERS.find((d) => d.key === menuFilter) || MENU_FILTERS[0];

  return (
    <section id="features" className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[1040px] mx-auto">
        {/* Big Gradient Statement Headline matching Option 1 aesthetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[780px] mx-auto mb-9 sm:mb-14"
        >
          <h2 className="font-display text-[36px] sm:text-[68px] md:text-[78px] font-extrabold tracking-[-0.04em] leading-[0.95] mint-text-gradient select-none text-balance">
            QR menus, reviews,
            <br />
            corporate &amp; loyalty
            <br />
            in one platform.
          </h2>
          <p className="mt-4 sm:mt-6 text-[14px] sm:text-[15.5px] text-neutral-600 max-w-[490px] mx-auto leading-relaxed">
            Built around the four tools restaurants rely on every day — QR Menu, Reviews, Corporate Discount Systems, and Loyalty Systems.
          </p>
          <div className="mt-5 sm:mt-7 flex justify-center">
            <ActionPillButton label="Explore features" variant="black" onClick={onBrowseAll} />
          </div>
        </motion.div>

        {/* 3x3 Feature Bento Grid — Responsive Vertical Stack on Mobile, 2-Col Tablet, 3-Col Desktop */}
        <div className="w-full min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-5">
          {/* Card 1: Interactive QR Menu Filtering */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#F4F5F6] p-4 sm:p-5 flex flex-col items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full min-w-0 bg-white rounded-full px-2 py-1.5 shadow-xs border border-black/5 flex items-center justify-between gap-1">
                {MENU_FILTERS.map((f) => {
                  const active = f.key === menuFilter;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setMenuFilter(f.key)}
                      className={`px-1.5 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-neutral-600 hover:bg-neutral-100'
                      }`}
                    >
                      {f.key} <span className="opacity-65 tabular-nums">{f.count}</span>
                    </button>
                  );
                })}
                <span className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                  <Search className="w-3 h-3" />
                </span>
              </div>
              <div className="mt-3 text-[11px] text-neutral-500 text-center px-1 line-clamp-1 w-full">
                {activeCategory.items}
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Mobile-First QR Menu
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Guests open your menu in seconds right from their phone browser with zero app download.
              </p>
            </div>
          </div>

          {/* Card 2: Print-Ready QR Codes */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#ECF7F2] p-3 flex flex-col justify-between overflow-hidden border border-black/[0.04]">
              <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden bg-[#ECF7F2]">
                <img
                  src="/src/assets/images/ui_qr_menu_visual_1797513054939.jpg"
                  alt="Scan QR stand opening Bistro digital mobile menu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 shrink-0">
                {['Table QR', 'Window QR', 'Menu QR'].map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1 font-display text-[10px] font-bold text-[#0A0A0A] px-2 py-1 rounded-lg bg-white border border-black/5 shrink-0"
                  >
                    <QrCode className="w-3 h-3 text-[#01A369]" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Print-Ready QR Placement
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Place QR codes on tables, printed menus, and windows to connect guests immediately.
              </p>
            </div>
          </div>

          {/* Card 3: Bistro Menu & Language Switch */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#F4F5F6] p-5 flex items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full rounded-xl bg-white border border-black/6 shadow-sm overflow-hidden">
                <div className="px-3.5 py-2 bg-[#D1FAE5]/65 border-b border-[#01A369]/15 flex items-center justify-between text-[10px] font-bold text-[#0A0A0A]">
                  <span className="text-[#017A4F]">BISTRO MENU</span>
                  <span className="text-neutral-600">EN · العربية</span>
                </div>
                <div className="p-3 space-y-2 text-[11px]">
                  {[
                    {
                      name: 'Pasta',
                      price: 'BHD 6.5',
                      img: '/src/assets/images/bistro_pasta_plate_1797512217966.jpg',
                    },
                    {
                      name: 'Grilled Chicken',
                      price: 'BHD 8.9',
                      img: '/src/assets/images/bistro_grilled_chicken_1797512218558.jpg',
                    },
                    {
                      name: 'Fresh Salad',
                      price: 'BHD 4.2',
                      img: '/src/assets/images/bistro_fresh_salad_1797512220508.jpg',
                    },
                  ].map((dish) => (
                    <div key={dish.name} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={dish.img}
                          alt={dish.name}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-md object-cover shrink-0 bg-[#ECFDF5]"
                        />
                        <span className="font-semibold text-[#0A0A0A] truncate">{dish.name}</span>
                      </div>
                      <span className="font-bold text-[#01A369] tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Structured Sections &amp; Pricing
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Add sections, items, photos, modifiers, and multilingual labels in minutes.
              </p>
            </div>
          </div>

          {/* Card 4: Authentic Guest & Owner Reviews Slider */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#ECF7F2] p-3 flex flex-col justify-between overflow-hidden border border-black/[0.04]">
              <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden bg-[#ECF7F2]">
                <img
                  src="/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg"
                  alt="Restaurant review summary showing 4.9 stars and verified guest feedback"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-2 bg-white rounded-xl px-3 py-1.5 border border-black/5 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold text-[#0A0A0A] truncate">
                    {REVIEWS[reviewIdx].author} · {REVIEWS[reviewIdx].venue}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                    className="w-5.5 h-5.5 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-[#ECFDF5] hover:text-[#01A369] cursor-pointer"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
                    className="w-5.5 h-5.5 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-[#ECFDF5] hover:text-[#01A369] cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Guest Reviews System
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Gather guest ratings straight from the QR menu and turn great service into social proof.
              </p>
            </div>
          </div>

          {/* Card 5: Corporate Discount Systems */}
          <div className="flex flex-col min-w-0">
            <button
              type="button"
              onClick={() => setTierIdx((p) => (p + 1) % CORPORATE_TIERS.length)}
              className="w-full h-[210px] sm:h-[225px] rounded-[20px] bg-[#ECF7F2] p-3 flex flex-col justify-between text-left overflow-hidden border border-black/[0.04] hover:border-[#01A369]/40 transition-colors cursor-pointer group"
            >
              <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden bg-[#ECF7F2]">
                <img
                  src="/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg"
                  alt="Corporate partner 15% discount card applied to restaurant dining bill"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-2 bg-white rounded-xl px-3 py-1.5 border border-black/5 flex items-center justify-between gap-2 shrink-0 w-full">
                <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold text-[#0A0A0A] group-hover:text-[#017A4F] truncate">
                  <Building2 className="w-3.5 h-3.5 text-[#01A369] shrink-0" />
                  <span className="truncate">{CORPORATE_TIERS[tierIdx]}</span>
                </span>
                <span className="text-[10px] font-semibold text-[#01A369] shrink-0">Cycle →</span>
              </div>
            </button>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Corporate Discount Systems
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Manage verified corporate discount programs and special company dining rates cleanly.
              </p>
            </div>
          </div>

          {/* Card 6: Loyalty Systems & Guest Rewards */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#ECF7F2] p-3 flex flex-col justify-between overflow-hidden border border-black/[0.04]">
              <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden bg-[#ECF7F2]">
                <img
                  src="/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg"
                  alt="Digital loyalty stamp card showing 5 of 6 visits and reward unlocked"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-2 bg-white rounded-xl px-3 py-1.5 border border-black/5 flex items-center justify-between gap-2 shrink-0">
                <span className="text-[11px] font-bold text-[#0A0A0A] truncate">
                  {loyaltySlide === 0 ? '5 / 6 Visits · Reward Next' : 'Member Offer Active'}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {[0, 1].map((dot) => (
                    <button
                      key={dot}
                      type="button"
                      aria-label={`Show loyalty view ${dot + 1}`}
                      onClick={() => setLoyaltySlide(dot as 0 | 1)}
                      className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                        loyaltySlide === dot ? 'bg-[#01A369]' : 'bg-neutral-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Loyalty Systems
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Reward repeat visits and turn everyday diners into loyal regulars.
              </p>
            </div>
          </div>

          {/* Card 7: 3-Minute Live Setup (Mint Accent Box) */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-gradient-to-br from-[#A7F3D0] to-[#6EE7B7] p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="w-full max-w-[220px] rounded-xl bg-white/95 shadow-sm px-4 py-4 text-center">
                <div className="font-display text-[22px] font-extrabold text-[#0A0A0A] leading-tight">
                  3 min setup
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-[#017A4F]">
                  Step {activeStep} of 3:{' '}
                  {activeStep === 1
                    ? 'Create account'
                    : activeStep === 2
                    ? 'Build menu'
                    : 'Publish QR'}
                </div>
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  {([1, 2, 3] as const).map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveStep(step)}
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        activeStep === step
                          ? 'bg-[#01A369] text-white'
                          : 'bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      0{step}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Online in Three Steps
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                No designers or developers needed. Go from signup to a live QR menu in minutes.
              </p>
            </div>
          </div>

          {/* Card 8: Instant Self-Service Menu Updates */}
          <div className="flex flex-col min-w-0">
            <div className="h-[210px] sm:h-[225px] rounded-[20px] bg-[#F4F5F6] p-5 flex flex-col items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full max-w-[230px] rounded-xl bg-white border border-black/6 shadow-sm p-3.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#0A0A0A]">
                  <span>Grilled Chicken</span>
                  <span className="tabular-nums text-[#01A369]">BHD 8.9</span>
                </div>
                <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-neutral-100">
                  <span className="text-[10.5px] font-medium text-neutral-500">
                    {isAvailable ? 'Visible on QR Menu' : 'Hidden from Guests'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAvailable((v) => !v)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                      isAvailable
                        ? 'bg-[#ECFDF5] text-[#017A4F]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {isAvailable ? 'Live 24/7' : 'Paused'}
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                24/7 Live Menu Edits
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Edit sections, items, prices, and availability yourself — every guest sees it immediately.
              </p>
            </div>
          </div>

          {/* Card 9: Reporting & Insights (Mint Accent Box) */}
          <div className="flex flex-col min-w-0 sm:col-span-2 lg:col-span-1">
            <div className="relative h-[210px] sm:h-[225px] rounded-[20px] bg-gradient-to-br from-[#A7F3D0] to-[#6EE7B7] p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="w-full max-w-[220px] rounded-xl bg-white/95 shadow-sm p-4 text-center space-y-1.5">
                <div className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#01A369]">
                  <Award className="w-3.5 h-3.5" />
                  <span>INSIGHTS DASHBOARD</span>
                </div>
                <div className="font-display text-[16px] font-bold text-[#0A0A0A]">
                  What Works Best
                </div>
                <div className="flex items-center justify-center gap-1 text-[10.5px] text-neutral-600">
                  <Check className="w-3.5 h-3.5 text-[#01A369]" />
                  <span>Scans, reviews &amp; loyalty tracked</span>
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Reporting &amp; Insights
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                See what sells, which corporate offers convert, and how guest loyalty grows over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
