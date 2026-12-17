import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, Star, Building2, Award, Check, Globe } from 'lucide-react';

type ButtonStyle = 'Default' | 'Solid' | 'Outline' | 'Shadow' | 'Minimal';
type MenuLang = 'EN' | 'AR';
type SystemTab = 'qr' | 'reviews' | 'corporate' | 'loyalty';

interface BistroItem {
  id: string;
  priceBhd: number;
  image: string;
  names: Record<MenuLang, string>;
  descs: Record<MenuLang, string>;
}

const BISTRO_ITEMS: BistroItem[] = [
  {
    id: 'pasta',
    priceBhd: 6.5,
    image: '/src/assets/images/bistro_pasta_plate_1797512217966.jpg',
    names: {
      EN: 'Pasta',
      AR: 'باستا',
    },
    descs: {
      EN: 'Fresh pasta prepared to order with herbs and house sauce.',
      AR: 'باستا طازجة محضرة بالطلب مع الأعشاب والصلصة الخاصة.',
    },
  },
  {
    id: 'chicken',
    priceBhd: 8.9,
    image: '/src/assets/images/bistro_grilled_chicken_1797512218558.jpg',
    names: {
      EN: 'Grilled Chicken',
      AR: 'دجاج مشوي',
    },
    descs: {
      EN: 'Tender grilled chicken breast served hot with seasonal sides.',
      AR: 'صدر دجاج مشوي طري يقدم ساخناً مع أطباق جانبية موسمية.',
    },
  },
  {
    id: 'salad',
    priceBhd: 4.2,
    image: '/src/assets/images/bistro_fresh_salad_1797512220508.jpg',
    names: {
      EN: 'Fresh Salad',
      AR: 'سلطة طازجة',
    },
    descs: {
      EN: 'Crisp garden greens tossed lightly with house dressing.',
      AR: 'خضروات طازجة مقرمشة مع تتبيلة المطعم الخاصة.',
    },
  },
];

const SYSTEM_TABS: { key: SystemTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { key: 'qr', label: 'QR Menu', shortLabel: 'QR Menu', icon: <QrCode className="w-3 h-3" /> },
  { key: 'reviews', label: 'Reviews', shortLabel: 'Reviews', icon: <Star className="w-3 h-3" /> },
  {
    key: 'corporate',
    label: 'Corporate Discount Systems',
    shortLabel: 'Corporate',
    icon: <Building2 className="w-3 h-3" />,
  },
  {
    key: 'loyalty',
    label: 'Loyalty Systems',
    shortLabel: 'Loyalty',
    icon: <Award className="w-3 h-3" />,
  },
];

export function HeroShowcase({ onOpenTrial }: { onOpenTrial: () => void }) {
  const [buttonStyle, setButtonStyle] = useState<ButtonStyle>('Solid');
  const [activeSystem, setActiveSystem] = useState<SystemTab>('qr');
  const [lang, setLang] = useState<MenuLang>('EN');
  const [selectedDishId, setSelectedDishId] = useState<string>('pasta');
  const [corporateApplied, setCorporateApplied] = useState<boolean>(true);
  const [guestRating, setGuestRating] = useState<number>(5);
  const [publishedToast, setPublishedToast] = useState(false);

  const selectedDish = BISTRO_ITEMS.find((d) => d.id === selectedDishId) || BISTRO_ITEMS[0];
  const discountRate = activeSystem === 'corporate' && corporateApplied ? 0.15 : 0;
  const effectivePrice = selectedDish.priceBhd * (1 - discountRate);

  const previewPhoto =
    activeSystem === 'qr'
      ? '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg'
      : activeSystem === 'reviews'
      ? '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg'
      : activeSystem === 'corporate'
      ? '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg'
      : '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg';

  const previewPhotoAlt =
    activeSystem === 'qr'
      ? 'Scan QR menu stand opening Bistro mobile digital menu'
      : activeSystem === 'reviews'
      ? 'Restaurant review summary showing 4.9 stars and guest quote'
      : activeSystem === 'corporate'
      ? 'Corporate dining partner pass with 15% discount applied to bill'
      : 'Digital loyalty stamp card showing 5 of 6 visits and reward unlocked';

  const getCtaButtonClass = () => {
    switch (buttonStyle) {
      case 'Solid':
        return 'bg-[#01A369] text-white hover:bg-[#017A4F] border border-transparent';
      case 'Outline':
        return 'bg-transparent text-[#01A369] border-2 border-[#01A369] hover:bg-[#01A369]/10';
      case 'Shadow':
        return 'bg-[#01A369] text-white shadow-[0_10px_24px_rgba(1,163,105,0.35)] hover:bg-[#017A4F]';
      case 'Minimal':
        return 'bg-[#ECFDF5] text-[#017A4F] border border-[#01A369]/25 hover:bg-[#D1FAE5]';
      default:
        return 'bg-[#0A0A0A] text-white hover:bg-neutral-800';
    }
  };

  const handlePublish = () => {
    setPublishedToast(true);
    setTimeout(() => setPublishedToast(false), 2000);
  };

  return (
    <div className="relative mx-auto w-full max-w-[960px] px-4">
      <div className="relative rounded-[20px] bg-white border border-black/10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.16)] overflow-visible">
        {/* Top Interactive Showcase Navigation (4 Core DineInMenu Systems) */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3.5 sm:px-8 py-3 sm:py-4 border-b border-neutral-100 rounded-t-[20px] bg-[#FAFCFB]">
          <div className="order-3 sm:order-1 w-full sm:w-auto flex items-center gap-2 sm:gap-3.5 text-[11px] font-medium text-neutral-500 overflow-x-auto no-scrollbar pt-1 sm:pt-0 border-t border-neutral-100 sm:border-t-0">
            {SYSTEM_TABS.map((t) => {
              const isActive = activeSystem === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveSystem(t.key)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#ECFDF5] text-[#017A4F] font-semibold'
                      : 'hover:text-[#01A369]'
                  }`}
                >
                  {t.icon}
                  <span>{t.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Bistro Sample Venue Header */}
          <div className="order-1 sm:order-2 inline-flex items-center gap-2 shrink-0">
            <span className="w-7 h-7 rounded-lg bg-[#ECFDF5] text-[#017A4F] font-display text-xs font-extrabold flex items-center justify-center">
              B
            </span>
            <span className="font-display text-sm font-bold text-[#0A0A0A]">Bistro</span>
          </div>

          <div className="order-2 sm:order-3 flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-[11px] text-neutral-500 tabular-nums">
              3 min setup · 0 app
            </span>
            <button
              type="button"
              onClick={onOpenTrial}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-[10.5px] sm:text-[11px] font-semibold text-[#0A0A0A] hover:border-[#01A369] transition-colors cursor-pointer whitespace-nowrap"
            >
              <QrCode className="w-3 h-3 text-[#01A369]" />
              <span>Start free</span>
            </button>
          </div>
        </div>

        {/* Main Hero Preview Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 p-4 sm:p-10 min-h-0 md:min-h-[400px] items-center bg-gradient-to-br from-[#F4FBF8] via-white to-[#ECFDF5] rounded-b-[20px]">
          {/* Left Bistro Menu List with Matched Dish Photos */}
          <div className="md:col-span-6 min-w-0 space-y-3.5 sm:space-y-4 pr-0 sm:pr-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[10.5px] font-semibold text-[#017A4F]">
                Bistro · {lang}
              </span>
              <span className="text-[11px] font-medium text-neutral-500">
                A menu your guests will love
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-[34px] font-bold tracking-tight text-[#0A0A0A] leading-[1.08]">
              {activeSystem === 'qr' && 'Mobile QR menu, ready in seconds.'}
              {activeSystem === 'reviews' && 'Collect verified guest reviews.'}
              {activeSystem === 'corporate' && 'Corporate dining discounts built in.'}
              {activeSystem === 'loyalty' && 'Reward regulars with every visit.'}
            </h3>

            <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed max-w-[380px]">
              {activeSystem === 'qr' &&
                'Guests scan your table QR code to open the Bistro menu right in their browser — no app download required.'}
              {activeSystem === 'reviews' &&
                'Capture direct guest ratings after dining and display authentic restaurant owner feedback.'}
              {activeSystem === 'corporate' &&
                'Offer dedicated company partner discounts directly inside your digital menu for corporate teams.'}
              {activeSystem === 'loyalty' &&
                'Turn first-time diners into repeat guests with built-in loyalty milestones and member rewards.'}
            </p>

            {/* Bistro Authentic 3-Item Photo Cards */}
            <div className="pt-1 grid grid-cols-3 gap-2 sm:gap-2.5 max-w-[420px]">
              {BISTRO_ITEMS.map((item) => {
                const isSelected = item.id === selectedDishId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedDishId(item.id)}
                    className={`min-w-0 text-left p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#01A369] shadow-xs'
                        : 'bg-white/85 border-neutral-200/80 hover:border-[#01A369]/50'
                    }`}
                  >
                    <div className="w-full h-16 mb-1.5 overflow-hidden rounded-lg bg-[#ECFDF5]">
                      <img
                        src={item.image}
                        alt={item.names[lang]}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-[#0A0A0A] truncate">
                      {item.names[lang]}
                    </div>
                    <div className="text-[11px] font-bold text-[#01A369] tabular-nums mt-0.5">
                      BHD {item.priceBhd.toFixed(1)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Interactive System Card with Matched Photography */}
          <div className="md:col-span-6 min-w-0 relative lg:pr-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSystem}-${selectedDish.id}-${lang}-${corporateApplied}-${guestRating}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white p-4 border border-neutral-200/75 shadow-sm space-y-3.5"
              >
                {/* Matched Visual Header with Zero Cropping */}
                <div className="rounded-xl overflow-hidden bg-[#ECF7F2] border border-black/5">
                  <div className="relative w-full aspect-[4/3] bg-[#ECF7F2]">
                    <img
                      src={previewPhoto}
                      alt={previewPhotoAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="px-3 py-2 bg-white border-t border-neutral-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5.5 h-5.5 rounded-md bg-[#ECFDF5] text-[#017A4F] font-display text-[11px] font-extrabold flex items-center justify-center">
                        B
                      </span>
                      <span className="font-display text-xs font-bold text-[#0A0A0A]">
                        {activeSystem === 'qr' && `Bistro · ${selectedDish.names[lang]}`}
                        {activeSystem === 'reviews' && 'Bistro · Guest Reviews'}
                        {activeSystem === 'corporate' && 'Corporate Discount System'}
                        {activeSystem === 'loyalty' && 'Loyalty System'}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#017A4F] text-[10px] font-bold tabular-nums">
                      {activeSystem === 'qr' && `BHD ${selectedDish.priceBhd.toFixed(1)}`}
                      {activeSystem === 'reviews' && `${guestRating}.0 ★`}
                      {activeSystem === 'corporate' && (corporateApplied ? '-15% Active' : 'Standard')}
                      {activeSystem === 'loyalty' && '5 / 6 Visits'}
                    </span>
                  </div>
                </div>

                {/* System-Specific Authentic Body */}
                {activeSystem === 'qr' && (
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#0A0A0A]">
                          {selectedDish.names[lang]}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                          {selectedDish.descs[lang]}
                        </p>
                      </div>
                      <span className="font-display text-sm font-bold text-[#01A369] tabular-nums shrink-0">
                        BHD {selectedDish.priceBhd.toFixed(1)}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-neutral-100 text-[11px] text-neutral-600 flex items-center justify-between">
                      <span>Instant browser menu</span>
                      <span className="font-semibold text-[#017A4F]">0 app needed</span>
                    </div>
                  </div>
                )}

                {activeSystem === 'reviews' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0A0A0A]">
                        Rate your dining experience
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setGuestRating(star)}
                            aria-label={`Rate ${star} stars`}
                            className="p-1 rounded-md bg-[#F8FAFC] hover:bg-[#ECFDF5] transition-colors cursor-pointer"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                star <= guestRating
                                  ? 'fill-[#01A369] text-[#01A369]'
                                  : 'text-neutral-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-[11px] text-neutral-600 bg-[#F8FAFC] rounded-xl p-2.5 border border-neutral-100 italic leading-relaxed">
                      “Our guests love scanning and ordering from their phones. It&apos;s faster for
                      them and for us.” — Aisha Al-Sayed
                    </p>
                  </div>
                )}

                {activeSystem === 'corporate' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ECFDF5] border border-[#01A369]/25">
                      <div>
                        <div className="text-xs font-bold text-[#017A4F]">
                          Corporate Partner Rate (-15%)
                        </div>
                        <div className="text-[10.5px] text-neutral-600">
                          Verified company dining privilege
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCorporateApplied((v) => !v)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          corporateApplied
                            ? 'bg-[#01A369] text-white'
                            : 'bg-white text-neutral-600 border border-neutral-200'
                        }`}
                      >
                        {corporateApplied ? 'Applied ✓' : 'Apply'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <span className="text-neutral-500">{selectedDish.names[lang]}</span>
                      <div className="flex items-center gap-2 tabular-nums">
                        {corporateApplied && (
                          <span className="line-through text-neutral-400">
                            BHD {selectedDish.priceBhd.toFixed(1)}
                          </span>
                        )}
                        <span className="font-bold text-[#01A369]">
                          BHD {effectivePrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSystem === 'loyalty' && (
                  <div className="space-y-2.5">
                    <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-semibold text-[#6EE7B7]">
                          LOYALTY REWARD PROGRESS
                        </div>
                        <div className="font-display text-xs font-bold mt-0.5">
                          4 / 5 Visits Completed
                        </div>
                      </div>
                      <Award className="w-5 h-5 text-[#6EE7B7]" />
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <div
                          key={n}
                          className={`h-6 rounded-lg flex items-center justify-center text-[10.5px] font-bold ${
                            n <= 4
                              ? 'bg-[#ECFDF5] text-[#017A4F] border border-[#01A369]/30'
                              : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {n <= 4 ? '✓' : n}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2.5 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-neutral-500">Get started — it&apos;s free</span>
                  <button
                    type="button"
                    onClick={onOpenTrial}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${getCtaButtonClass()}`}
                  >
                    Start free
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Right Inspector Panel */}
        <div className="mt-4 lg:mt-0 lg:absolute lg:-right-6 lg:bottom-5 w-full lg:w-[248px] bg-white rounded-2xl border border-black/10 shadow-[0_24px_50px_rgba(0,0,0,0.14)] overflow-hidden text-left z-20">
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-neutral-100 bg-[#FAFAFA]">
            <span className="text-[10px] font-bold tracking-wider text-neutral-600 uppercase">
              Menu Controls
            </span>
            <button
              type="button"
              aria-label="Switch language"
              onClick={() => setLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-100 text-[10px] font-semibold text-neutral-700 hover:bg-[#01A369]/15 hover:text-[#017A4F] cursor-pointer"
            >
              <Globe className="w-2.5 h-2.5" />
              {lang}
            </button>
          </div>

          <div className="px-3.5 pt-3 pb-2 border-b border-neutral-100">
            <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
              Active module
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1">
              {SYSTEM_TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveSystem(t.key)}
                  className={`px-2 py-1 rounded text-[10px] font-semibold transition-colors cursor-pointer truncate ${
                    activeSystem === t.key
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  {t.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="px-3.5 py-2.5">
            <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
              Button styles
            </div>
            <div className="flex flex-wrap gap-1.5 pb-0.5 lg:block lg:space-y-1 lg:pb-0">
              {(['Default', 'Solid', 'Outline', 'Shadow', 'Minimal'] as ButtonStyle[]).map((style) => {
                const active = buttonStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setButtonStyle(style)}
                    className={`shrink-0 md:w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#01A369]/10 text-[#017A4F] font-semibold'
                        : 'text-neutral-600 bg-neutral-50 md:bg-transparent hover:bg-neutral-50'
                    }`}
                  >
                    <span>{style}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[#01A369]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between px-3.5 py-2.5 border-t border-neutral-100 bg-[#FAFAFA]">
            <button
              type="button"
              onClick={() => {
                setButtonStyle('Solid');
                setLang('EN');
                setActiveSystem('qr');
              }}
              className="text-[10px] font-semibold text-neutral-500 hover:text-[#0A0A0A] cursor-pointer"
            >
              RESET
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="px-3 py-1 rounded-md bg-[#0A0A0A] text-white text-[10px] font-bold tracking-wide hover:bg-[#01A369] transition-colors cursor-pointer"
            >
              {publishedToast ? 'LIVE ✓' : 'PUBLISH'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
