import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Minus,
  Check,
  QrCode,
  Star,
  Building2,
  Award,
  Smartphone,
  RefreshCw,
} from 'lucide-react';
import { DineMenuIconMark, DineInMenuWordmark } from '../DineMenuIcons';
import { ModalKind } from '../Modals';

const OWNER_REVIEWS = [
  {
    name: 'Aisha Al-Sayed',
    role: 'Café owner',
    quote:
      '“Our guests love scanning and ordering from their phones. It’s faster for them and for us.”',
    avatar: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
    previewImage: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
  },
  {
    name: 'Jassim Noor',
    role: 'Restaurant manager',
    quote:
      '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    avatar: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
    previewImage: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
  },
  {
    name: 'Mariam Khalid',
    role: 'Bistro owner',
    quote:
      '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    avatar: '/src/assets/images/gulf_client_fatima_1795865593720.jpg',
    previewImage: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
  },
];

const SYSTEM_TABS = [
  {
    id: 'qr',
    label: 'QR Menu',
    image: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    dishName: 'Bistro Digital Menu',
    badge: 'Table QR · 0 app',
    title: 'Mobile-First QR Menu & Print-Ready Placement',
    desc: 'Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required. Place QR codes on tables, printed menus, and windows.',
    bullets: [
      'Print-ready table, menu & window QR codes',
      'Edit sections, items, prices & availability 24/7',
      'Multilingual EN / العربية labels in minutes',
    ],
  },
  {
    id: 'reviews',
    label: 'Reviews',
    image: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
    dishName: 'Guest Reviews System',
    badge: '4.9 ★ Feedback',
    title: 'Gather Guest Ratings Straight From the QR Menu',
    desc: 'Capture direct guest feedback while dining memories are fresh and build trusted social proof across your café, bistro, or multi-outlet restaurant.',
    bullets: [
      'Post-menu rating prompt inside the browser flow',
      'Spot guest dish favorites early',
      'Highlight trusted restaurant owner & guest reviews',
    ],
  },
  {
    id: 'corporate',
    label: 'Corporate Discount Systems',
    image: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
    dishName: 'Corporate Partner Pass',
    badge: '15% Corporate Rate',
    title: 'Manage Verified Corporate Discount Programs Cleanly',
    desc: 'Offer dedicated partner company dining rates and shareable QR links so corporate guests enjoy smooth weekday dining without manual staff verification.',
    bullets: [
      'Corporate Partner · 15% Off & Weekday Office Lunch · 10% Off',
      'Shareable corporate QR links & tracking',
      'Verified staff dining privileges in one dashboard',
    ],
  },
  {
    id: 'loyalty',
    label: 'Loyalty Systems',
    image: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    dishName: 'Digital Loyalty Card',
    badge: '5/6 Visits · Reward Next',
    title: 'Reward Repeat Visits & Turn Diners Into Regulars',
    desc: 'Turn first-time table visitors into regular guests with built-in loyalty stamp milestones, member promotions, and clear redemption tracking.',
    bullets: [
      'Visit stamp milestones right on the table menu',
      'Member-only promotions & seasonal offers',
      'Reporting & insights on repeat guest visits',
    ],
  },
];

const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For a single menu getting started with QR.',
    price: '0 BHD',
    period: '/ Monthly',
    featured: false,
    bullets: ['QR Menu', 'Unlimited QR scans', 'Guest reviews', 'Community support'],
  },
  {
    name: 'Growth',
    tagline: 'For growing restaurants that want ordering and loyalty.',
    price: '12.9 BHD',
    period: '/ Monthly',
    badge: 'Most popular',
    featured: true,
    bullets: [
      'Up to 5 QR Menus',
      'Reviews & guest feedback',
      'Loyalty Systems',
      'Priority email support',
    ],
  },
  {
    name: 'Pro',
    tagline: 'For multi-outlet restaurants, corporate perks and teams.',
    price: '29.9 BHD',
    period: '/ Monthly',
    featured: false,
    bullets: [
      'Unlimited QR Menus',
      'Reviews & owner insights',
      'Corporate Discount Systems',
      'Loyalty Systems & dedicated support',
    ],
  },
];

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

export function HappenBoardBottom({
  onOpenModal,
  onOpenTour,
}: {
  onOpenModal: (modal: ModalKind) => void;
  onOpenTour: () => void;
}) {
  const [systemId, setSystemId] = useState(SYSTEM_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const activeSystem = SYSTEM_TABS.find((t) => t.id === systemId) || SYSTEM_TABS[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
  };

  return (
    <div className="bg-white overflow-x-clip">
      {/* Loved by restaurant owners — Exact Option 1 Reviews */}
      <section id="hb-stories" className="py-14 sm:py-20 px-4 bg-white border-t border-[#E5F2EC]">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center mb-10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#01A369] mb-2">
              Reviews
            </div>
            <h2 className="font-display text-[30px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.1] text-[#1E1E1E]">
              Loved by restaurant owners
            </h2>
            <p className="font-serif-editorial text-sm text-[#4B5563] mt-2">
              Trusted by independent restaurants, cafés and chains running QR menus, reviews, corporate discounts, and loyalty programs.
            </p>
          </div>

          {/* Featured Split Card (Aisha Al-Sayed + QR Menu Visual) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-lg bg-[#F3FBF7] border border-[#D5EDE2] p-5 sm:p-6 mb-8">
            <div className="md:col-span-6 aspect-[4/3] rounded-md overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
              <img
                src="/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg"
                alt="Restaurant review summary showing 4.9 stars"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-0.5 text-[#01A369]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-serif-editorial text-[16px] text-[#1E1E1E] leading-relaxed">
                “Our guests love scanning and ordering from their phones. It’s faster for them and for us.”
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/src/assets/images/gulf_client_noora_1795865592561.jpg"
                  alt="Aisha Al-Sayed"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover object-top border border-[#01A369]/30"
                />
                <div>
                  <div className="font-display text-xs font-bold text-[#1E1E1E]">Aisha Al-Sayed</div>
                  <div className="text-[11px] text-[#017A4F] font-medium">Café owner</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Dark Review Cards matching Option 1 Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OWNER_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-md bg-[#1E1E1E] text-white p-5 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] rounded overflow-hidden bg-[#ECF7F2]">
                    <img
                      src={review.previewImage}
                      alt={review.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-0.5 text-[#6EE7B7]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif-editorial text-[12.5px] text-white/90 leading-relaxed">
                    {review.quote}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover object-top shrink-0 border border-white/20"
                  />
                  <div className="min-w-0">
                    <div className="font-display text-[12px] font-bold text-white truncate">
                      {review.name}
                    </div>
                    <div className="text-[10.5px] text-[#6EE7B7] truncate">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Core Systems Showcase ("QR menus, reviews, corporate & loyalty in one platform.") */}
      <section id="hb-solutions" className="py-14 sm:py-20 px-4 bg-[#F3FBF7]">
        <div className="max-w-[920px] mx-auto">
          <h2 className="font-display text-[28px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.1] text-[#1E1E1E] text-center mb-3">
            QR menus, reviews, corporate &amp; loyalty in one platform.
          </h2>
          <p className="font-serif-editorial text-sm text-[#4B5563] text-center max-w-[520px] mx-auto mb-8">
            Built around the four tools restaurants rely on every day — QR Menu, Reviews, Corporate Discount Systems, and Loyalty Systems.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {SYSTEM_TABS.map((tab) => {
              const active = tab.id === systemId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSystemId(tab.id)}
                  className={`px-3 sm:px-3.5 py-2 text-[11px] sm:text-[11.5px] font-semibold transition-colors cursor-pointer rounded-[2px] whitespace-nowrap ${
                    active
                      ? 'bg-[#01A369] text-white'
                      : 'bg-white border border-[#D5EDE2] text-[#1E1E1E] hover:border-[#01A369]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSystem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-lg bg-white p-5 sm:p-8 border border-[#D5EDE2] shadow-xs"
            >
              <div className="order-2 lg:order-1 lg:col-span-6 rounded-md bg-[#ECF7F2] p-4 sm:p-5 border border-[#01A369]/15">
                <div className="rounded-md bg-white p-3.5 shadow-sm border border-[#D5EDE2] max-w-[300px] mx-auto">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-display text-xs font-bold text-[#1E1E1E]">Bistro</span>
                    <span className="text-[10px] font-bold text-[#01A369]">{activeSystem.badge}</span>
                  </div>
                  <div className="aspect-[4/3] rounded overflow-hidden bg-[#ECF7F2] mb-3">
                    <img
                      src={activeSystem.image}
                      alt={activeSystem.dishName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="font-display text-sm font-bold text-[#1E1E1E]">
                    {activeSystem.dishName}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModal('pricing')}
                    className="mt-3 w-full py-2 bg-[#01A369] hover:bg-[#017A4F] text-white text-[11.5px] font-semibold rounded-[2px] transition-colors cursor-pointer"
                  >
                    Start free
                  </button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6 space-y-4">
                <h3 className="font-display text-2xl font-normal text-[#1E1E1E] tracking-tight">
                  {activeSystem.title}
                </h3>
                <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
                  {activeSystem.desc}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {activeSystem.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[12.5px] text-[#1E1E1E]">
                      <Check className="w-4 h-4 text-[#01A369] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('features')}
                    className="px-4 py-2 bg-white border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] text-[12px] font-semibold text-[#1E1E1E] transition-colors cursor-pointer"
                  >
                    Explore features
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Simple pricing that grows with you — 100% Option 1 Plans */}
      <section id="hb-pricing" className="py-20 px-4 bg-white border-t border-[#E5F2EC]">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center max-w-[540px] mx-auto mb-12">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#01A369] mb-2">
              Pricing
            </div>
            <h2 className="font-display text-[32px] sm:text-[40px] font-normal tracking-[-0.03em] leading-[1.08] text-[#1E1E1E]">
              Simple pricing that grows with you
            </h2>
            <p className="font-serif-editorial text-sm text-[#4B5563] mt-2.5">
              Start free. Upgrade when you need more menus, seats or features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-md p-6 flex flex-col justify-between border ${
                  plan.featured
                    ? 'bg-[#1E1E1E] text-white border-[#1E1E1E] shadow-lg'
                    : 'bg-[#F3FBF7] text-[#1E1E1E] border-[#D5EDE2]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    {plan.badge && (
                      <span className="px-2 py-0.5 rounded-[2px] bg-[#01A369] text-white text-[10px] font-bold">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 font-serif-editorial text-xs leading-relaxed ${
                      plan.featured ? 'text-white/75' : 'text-[#5D5D5D]'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                  <div className="mt-5 pb-4 border-b border-current/15 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-extrabold tabular-nums">
                      {plan.price}
                    </span>
                    <span className={`text-xs ${plan.featured ? 'text-white/65' : 'text-[#5D5D5D]'}`}>
                      {plan.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {plan.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#6EE7B7]' : 'text-[#01A369]'
                          }`}
                        />
                        <span className={plan.featured ? 'text-white/90' : 'text-[#1E1E1E]'}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal(plan.name === 'Pro' ? 'contact' : 'pricing')}
                  className={`mt-6 w-full py-2.5 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#01A369] hover:bg-[#02b977] text-white'
                      : 'bg-[#1E1E1E] hover:bg-[#01A369] text-white'
                  }`}
                >
                  {plan.name === 'Starter' ? 'Start free' : `Choose ${plan.name}`}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#5D5D5D]">
            All prices exclude VAT. Need something custom?{' '}
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="underline hover:text-[#01A369] cursor-pointer font-semibold"
            >
              Contact us
            </button>
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions — Exact 4 Questions from Option 1 */}
      <section id="hb-faq" className="py-16 px-4 bg-white border-t border-[#E5F2EC]">
        <div className="max-w-[920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-[32px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.08] text-[#1E1E1E]">
              Frequently asked questions
            </h2>

            <p className="font-serif-editorial text-sm text-[#4B5563] leading-relaxed">
              Questions, feedback, or help getting set up — we&apos;d love to hear from you.
            </p>

            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="px-4 py-2 bg-[#F3FBF7] border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] text-[12px] font-semibold text-[#1E1E1E] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[4px] bg-[#F3FBF7] px-5 py-3.5 border border-[#D5EDE2]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-[13px] font-semibold text-[#1E1E1E]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-[#01A369] shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#1E1E1E] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 font-serif-editorial text-[13px] text-[#4B5563] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="py-10 px-4 text-center bg-white border-t border-[#E5F2EC]">
        <div className="max-w-[780px] mx-auto">
          <div className="font-serif-editorial text-xs text-[#5D5D5D] mb-4">
            Built for restaurants that want to grow
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-display text-sm sm:text-base font-bold text-[#1E1E1E]">
            <span className="inline-flex items-center gap-1.5">
              <QrCode className="w-4 h-4 text-[#01A369]" />
              Print-Ready QR Codes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#01A369]" />
              No App Download Required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-[#01A369]" />
              24/7 Live Menu Updates
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#01A369]" />
              Corporate Discounts &amp; Loyalty
            </span>
          </div>
        </div>
      </section>

      {/* Dark Charcoal 3-Step Strip — Online in Three Steps */}
      <section className="relative bg-[#1E1E1E] text-white py-14 sm:py-20 lg:pb-24 px-4 overflow-x-clip">
        <div className="max-w-[1040px] mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
            {[
              {
                num: '1',
                title: 'Create account',
                desc: 'Start free with your restaurant or café details and access your dashboard in seconds.',
                img: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
                icon: <QrCode className="w-4 h-4 text-white" />,
              },
              {
                num: '2',
                title: 'Build menu',
                desc: 'Add sections, items, photos, modifiers, and multilingual labels in minutes.',
                img: '/src/assets/images/bistro_pasta_plate_1797512217966.jpg',
                icon: <Building2 className="w-4 h-4 text-white" />,
              },
              {
                num: '3',
                title: 'Publish QR',
                desc: 'Put print-ready QR codes on tables, menus, and windows, and turn guests into regulars.',
                img: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
                icon: <Award className="w-4 h-4 text-white" />,
              },
            ].map((step) => (
              <div key={step.num} className="space-y-4">
                <div className="relative h-36 rounded-md overflow-hidden border border-white/10 bg-[#ECF7F2]">
                  <img
                    src={step.img}
                    alt={step.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${step.num === '2' ? 'object-cover' : 'object-contain'}`}
                  />
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-[2px] bg-[#01A369] flex items-center justify-center shadow">
                    {step.icon}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-[2px] bg-[#01A369] text-white flex items-center justify-center font-display text-xs font-bold">
                    {step.num}
                  </span>
                  <div className="flex-1 border-t border-dashed border-white/25" />
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold">{step.title}</h3>
                  <p className="font-serif-editorial text-xs text-white/75 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('pricing')}
            className="mt-10 lg:mt-0 lg:absolute lg:right-4 lg:-bottom-14 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#9CF0C8] text-[#0A0A0A] shadow-xl flex flex-col items-center justify-center text-center p-4 hover:scale-105 transition-transform cursor-pointer mx-auto border border-[#01A369]/30"
          >
            <span className="font-display text-xs font-extrabold">3 min setup</span>
            <span className="font-serif-editorial text-[10px] text-[#017A4F] mt-1 leading-tight">
              Get started — it&apos;s free
            </span>
          </button>
        </div>
      </section>

      {/* Bottom Luminous Mint CTA Card — Exact Option 1 Copy */}
      <section className="py-16 sm:py-20 px-4 bg-[#F3FBF7]">
        <div className="max-w-[900px] mx-auto rounded-2xl cta-mint-gradient border border-[#01A369]/20 pt-10 sm:pt-14 px-5 sm:px-12 pb-0 text-center overflow-hidden shadow-[0_24px_60px_rgba(1,163,105,0.10)]">
          <div className="max-w-[540px] mx-auto">
            <h2 className="font-display text-[30px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]">
              Ready to put your menu on every table?
            </h2>
            <p className="font-serif-editorial text-[14px] sm:text-[15px] text-[#0A0A0A]/80 mt-3 leading-relaxed">
              Create your free account and publish your first digital menu today.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('pricing')}
                className="px-6 py-2.5 bg-[#01A369] hover:bg-[#017A4F] text-white text-[12px] font-semibold rounded-[3px] transition-colors cursor-pointer shadow-xs"
              >
                Get started — it&apos;s free
              </button>
              <button
                type="button"
                onClick={onOpenTour}
                className="px-5 py-2.5 bg-white hover:bg-[#F3FBF7] text-[#0A0A0A] text-[12px] font-semibold border border-[#0A0A0A]/15 rounded-[3px] transition-colors cursor-pointer"
              >
                See how it works
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold text-[#0A0A0A]/85">
              <span>3 min to your first live menu</span>
              <span>0 app download required</span>
              <span>24/7 menu always updated</span>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 max-w-[700px] mx-auto rounded-t-xl bg-white border-t border-x border-[#01A369]/20 shadow-[0_-8px_30px_rgba(1,84,54,0.08)] overflow-hidden text-left">
            <div className="px-4 py-2.5 bg-[#1E1E1E] text-white flex items-center justify-between text-[10.5px]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                <span className="font-display font-bold">DineInMenu · Bistro</span>
              </div>
              <span className="text-[#6EE7B7] font-semibold">Live 24/7 ✓</span>
            </div>

            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 flex items-center gap-3.5">
                <img
                  src="/src/assets/images/bistro_pasta_plate_1797512217966.jpg"
                  alt="Pasta"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover shrink-0 border border-[#D5EDE2]"
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-[#01A369] mb-0.5">
                    Bistro · A menu your guests will love
                  </div>
                  <div className="font-display text-xs sm:text-sm font-bold text-[#1E1E1E] truncate">
                    Pasta · Grilled Chicken · Fresh Salad
                  </div>
                  <div className="text-[11px] text-[#5D5D5D] truncate">
                    BHD 6.5 · BHD 8.9 · BHD 4.2
                  </div>
                </div>
              </div>

              <div className="sm:col-span-5 flex sm:justify-end items-center gap-2.5">
                <div className="px-3 py-2 rounded-md bg-[#F3FBF7] border border-[#D5EDE2]">
                  <div className="text-[9px] uppercase font-bold text-[#5D5D5D]">Setup</div>
                  <div className="font-display text-sm font-extrabold text-[#01A369] tabular-nums">
                    3 min
                  </div>
                </div>
                <div className="px-3 py-2 rounded-md bg-[#ECFDF5] border border-[#01A369]/20">
                  <div className="text-[9px] uppercase font-bold text-[#017A4F]">App</div>
                  <div className="font-display text-sm font-extrabold text-[#1E1E1E] tabular-nums">
                    0
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer + Giant Lockup matching Option 1 Content */}
      <footer className="pt-10 pb-12 px-4 bg-white border-t border-[#D5EDE2]">
        <div className="max-w-[1040px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14">
            <div className="lg:col-span-5 relative bg-[#F3FBF7] border border-[#D5EDE2] p-6 rounded-[3px]">
              <DineInMenuWordmark />
              <p className="font-serif-editorial text-xs text-[#4B5563] mt-3 leading-relaxed">
                QR menus, guest reviews, corporate discounts and loyalty systems that help you grow — all in one platform.
              </p>

              {subscribed ? (
                <div className="mt-4 p-3 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-xs font-semibold">
                  Get started — your free DineInMenu setup is ready.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-1.5">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Work email address"
                    className="flex-1 min-w-0 px-3 py-2 bg-white border border-[#D5EDE2] text-xs focus:outline-none focus:border-[#01A369] rounded-[2px]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-[#01A369] text-white text-xs font-semibold hover:bg-[#017A4F] transition-colors cursor-pointer shrink-0 rounded-[2px]"
                  >
                    Start free
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[12px] text-[#4B5563]">
              <div className="space-y-2.5">
                <div className="font-display font-bold text-[#1E1E1E]">Product</div>
                <ul className="space-y-1.5">
                  <li>
                    <a href="#hb-features" className="hover:text-[#01A369]">Features</a>
                  </li>
                  <li>
                    <a href="#hb-pricing" className="hover:text-[#01A369]">Pricing</a>
                  </li>
                  <li>
                    <a href="#hb-suite" className="hover:text-[#01A369]">How it works</a>
                  </li>
                  <li>
                    <button type="button" onClick={() => onOpenModal('contact')} className="hover:text-[#01A369] cursor-pointer">
                      Contact
                    </button>
                  </li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <div className="font-display font-bold text-[#1E1E1E]">Company</div>
                <ul className="space-y-1.5">
                  <li>
                    <button type="button" onClick={() => onOpenModal('contact')} className="hover:text-[#01A369] cursor-pointer">
                      Contact
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onOpenModal('pricing')} className="hover:text-[#01A369] cursor-pointer">
                      Create account
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onOpenModal('login')} className="hover:text-[#01A369] cursor-pointer">
                      Dashboard
                    </button>
                  </li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <div className="font-display font-bold text-[#1E1E1E]">Legal</div>
                <ul className="space-y-1.5">
                  <li>
                    <button type="button" onClick={() => onOpenModal('privacy')} className="hover:text-[#01A369] cursor-pointer">
                      Privacy policy
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onOpenModal('terms')} className="hover:text-[#01A369] cursor-pointer">
                      Terms of service
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="relative pt-10 pb-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <DineMenuIconMark size={26} />
              <span className="font-display font-extrabold tracking-tight text-sm text-[#01A369]">
                DINEINMENU
              </span>
            </div>

            <div className="relative max-w-[820px] mx-auto">
              <div className="font-display text-[42px] sm:text-[84px] md:text-[106px] font-extrabold tracking-[-0.04em] leading-[0.88] text-[#1E1E1E] select-none">
                <span className="font-semibold">DineIn</span>
                <span className="text-[#01A369]">Menu</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#D5EDE2] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5D5D5D]">
            <span>© 2026 DineInMenu. All rights reserved.</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-semibold text-[#1E1E1E] hover:text-[#01A369] cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
