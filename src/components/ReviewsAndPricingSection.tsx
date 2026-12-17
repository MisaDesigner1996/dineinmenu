import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, MessageSquareQuote } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

const AUTHENTIC_REVIEWS = [
  {
    quote:
      '“Our guests love scanning and ordering from their phones. It’s faster for them and for us.”',
    author: 'Aisha Al-Sayed',
    role: 'Café owner',
    avatar: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
    previewImage: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    previewAlt: 'Scan QR card opening mobile Bistro menu',
  },
  {
    quote:
      '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    author: 'Jassim Noor',
    role: 'Restaurant manager',
    avatar: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
    previewImage: '/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg',
    previewAlt: 'Restaurant review summary displaying 4.9 stars and verified guest quote',
  },
  {
    quote:
      '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    author: 'Mariam Khalid',
    role: 'Bistro owner',
    avatar: '/src/assets/images/gulf_client_fatima_1795865593720.jpg',
    previewImage: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    previewAlt: 'Digital loyalty promotion card for returning guests',
  },
];

const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For a single menu getting started with QR.',
    price: '0 BHD',
    period: '/ Monthly',
    featured: false,
    bullets: [
      'QR Menu',
      'Unlimited QR scans',
      'Guest reviews',
      'Community support',
    ],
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

export function ReviewsAndPricingSection({
  onSelectPlan,
  onOpenContact,
}: {
  onSelectPlan: () => void;
  onOpenContact: () => void;
}) {
  return (
    <>
      {/* Loved by restaurant owners — Exact authentic reviews from dinemenuapp.com/en with relevant visuals */}
      <section id="reviews" className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
        <div className="max-w-[1040px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12"
          >
            <div className="max-w-[560px]">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#01A369] mb-2">
                <MessageSquareQuote className="w-4 h-4" />
                <span>Reviews</span>
              </div>
              <h2 className="font-display text-[28px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] text-balance">
                Loved by restaurant owners
              </h2>
            </div>
            <p className="text-[14px] sm:text-[14.5px] text-neutral-600 max-w-[390px] leading-relaxed">
              Trusted by independent restaurants, cafés and chains running QR menus, reviews, corporate discounts, and loyalty programs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {AUTHENTIC_REVIEWS.map((review) => (
              <div
                key={review.author}
                className="rounded-[20px] sm:rounded-[22px] bg-[#F5F6F7] border border-black/[0.05] overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECF7F2]">
                  <img
                    src={review.previewImage}
                    alt={review.previewAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#01A369] text-[#01A369]" />
                      ))}
                    </div>
                    <p className="font-display text-[15px] font-semibold text-[#0A0A0A] leading-snug">
                      {review.quote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/8 flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover object-top border border-black/10 shrink-0 bg-[#ECFDF5]"
                    />
                    <div>
                      <div className="text-[13.5px] font-bold text-[#0A0A0A]">{review.author}</div>
                      <div className="text-[11.5px] text-neutral-500">{review.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple pricing that grows with you — Exact plans from dinemenuapp.com/en/pricing */}
      <section id="pricing" className="py-12 sm:py-20 px-4 sm:px-6 bg-[#FAFCFB] border-y border-neutral-100 overflow-x-clip">
        <div className="max-w-[1040px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-[560px] mx-auto mb-10 sm:mb-14"
          >
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#017A4F] mb-2">
              Pricing
            </div>
            <h2 className="font-display text-[28px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] text-balance">
              Simple pricing that grows with you
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15.5px] text-neutral-600 leading-relaxed">
              Start free. Upgrade when you need more menus, seats or features.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[22px] p-6 sm:p-8 flex flex-col justify-between border transition-shadow ${
                  plan.featured
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-[0_24px_60px_rgba(0,0,0,0.14)]'
                    : 'bg-white text-[#0A0A0A] border-black/8'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    {plan.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#01A369] text-white text-[10.5px] font-semibold">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      plan.featured ? 'text-white/70' : 'text-neutral-500'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-5 pb-5 border-b border-current/10 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-extrabold tabular-nums">
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        plan.featured ? 'text-white/65' : 'text-neutral-500'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-[13px]">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#6EE7B7]' : 'text-[#01A369]'
                          }`}
                        />
                        <span className={plan.featured ? 'text-white/90' : 'text-neutral-700'}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <ActionPillButton
                    label={plan.name === 'Starter' ? 'Start free' : `Choose ${plan.name}`}
                    variant={plan.featured ? 'white' : 'black'}
                    onClick={plan.name === 'Pro' ? onOpenContact : onSelectPlan}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-neutral-500">
            All prices exclude VAT. Need something custom?{' '}
            <button
              type="button"
              onClick={onOpenContact}
              className="underline hover:text-[#01A369] cursor-pointer font-medium"
            >
              Contact us
            </button>
          </p>
        </div>
      </section>
    </>
  );
}
