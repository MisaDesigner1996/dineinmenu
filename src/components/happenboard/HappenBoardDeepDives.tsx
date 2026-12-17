import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, Star, Building2, Award, Check } from 'lucide-react';
import { ModalKind } from '../Modals';

const REVIEWS_QUOTES = [
  {
    q: 'Aisha Al-Sayed · Café owner',
    answer:
      '“Our guests love scanning and ordering from their phones. It’s faster for them and for us.”',
    action: 'See Review Flow',
  },
  {
    q: 'Jassim Noor · Restaurant manager',
    answer:
      '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    action: 'See Live Menu Updates',
  },
  {
    q: 'Mariam Khalid · Bistro owner',
    answer:
      '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    action: 'See Loyalty & Corporate Offers',
  },
];

const CORPORATE_TIERS = [
  { tier: 'Corporate Partner', tag: 'Verified rate', lift: '15% Off' },
  { tier: 'Weekday Office Lunch', tag: 'Lunch offers', lift: '10% Off' },
  { tier: 'Verified Staff Dining', tag: 'Shareable QR', lift: 'Active' },
];

export function HappenBoardDeepDives({
  onOpenModal,
}: {
  onOpenModal: (modal: ModalKind) => void;
}) {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [previewSaved, setPreviewSaved] = useState(false);
  const [corporateApplied, setCorporateApplied] = useState(true);
  const [selectedLang, setSelectedLang] = useState<'EN' | 'AR'>('EN');

  const activeReview = REVIEWS_QUOTES[reviewIndex];

  return (
    <section id="hb-features" className="bg-[#F3FBF7] py-12 sm:py-16 px-4 space-y-16 sm:space-y-24 overflow-x-clip">
      {/* Deep Dive 1: QR Menu (100% Option 1 Content + Crisp Visual) */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <QrCode className="w-3.5 h-3.5" />
              <span>QR Menu</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Mobile QR menu, ready in seconds.
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              Beautiful, mobile-first menus guests open in seconds from any QR code — no app download required. We give you print-ready QR codes to put on tables, menus and windows.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              Explore features
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-10 -top-10 w-[340px] h-[340px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-5 sm:p-6 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 aspect-[4/3] rounded-lg overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
                <img
                  src="/src/assets/images/ui_qr_menu_visual_1797513054939.jpg"
                  alt="Scan QR menu stand opening Bistro mobile menu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="sm:col-span-6 space-y-3">
                <div className="flex items-center justify-between border-b border-[#E5F2EC] pb-2">
                  <span className="font-display text-xs font-bold text-[#1E1E1E]">
                    Bistro · {selectedLang}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
                    className="px-2 py-0.5 rounded-[2px] bg-[#ECFDF5] border border-[#01A369]/25 text-[#017A4F] text-[10px] font-bold cursor-pointer"
                  >
                    {selectedLang === 'EN' ? 'العربية' : 'EN'}
                  </button>
                </div>

                <div className="space-y-2 text-[11.5px]">
                  {[
                    {
                      name: selectedLang === 'EN' ? 'Pasta' : 'باستا',
                      price: 'BHD 6.5',
                    },
                    {
                      name: selectedLang === 'EN' ? 'Grilled Chicken' : 'دجاج مشوي',
                      price: 'BHD 8.9',
                    },
                    {
                      name: selectedLang === 'EN' ? 'Fresh Salad' : 'سلطة طازجة',
                      price: 'BHD 4.2',
                    },
                  ].map((dish) => (
                    <div
                      key={dish.name}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#F8FCFA] border border-[#E2F2EA]"
                    >
                      <span className="font-semibold text-[#1E1E1E]">{dish.name}</span>
                      <span className="font-bold text-[#01A369] tabular-nums">{dish.price}</span>
                    </div>
                  ))}
                </div>

                <div className="text-[10.5px] font-semibold text-[#017A4F]">
                  Edit sections, items &amp; prices anytime — 24/7
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-4">
          {[
            {
              title: 'Mobile-First QR Menu',
              desc: 'Guests open your menu in seconds right from their phone browser with zero app download.',
            },
            {
              title: 'Print-Ready QR Placement',
              desc: 'Place QR codes on tables, printed menus, and windows to connect guests immediately.',
            },
            {
              title: 'Structured Sections & Pricing',
              desc: 'Add sections, items, photos, modifiers, and multilingual labels in minutes.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Dive 2: Guest Reviews System (100% Option 1 Content + Crisp Visual) */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-2 lg:order-1 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-10 -top-8 w-[320px] h-[320px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-5 sm:p-6 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 aspect-[4/3] rounded-lg overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
                <img
                  src="/src/assets/images/ui_reviews_rating_visual_1797513054865.jpg"
                  alt="Restaurant review summary displaying 4.9 stars and guest quote"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="sm:col-span-7 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {REVIEWS_QUOTES.map((item, idx) => (
                    <button
                      key={item.q}
                      type="button"
                      onClick={() => {
                        setReviewIndex(idx);
                        setPreviewSaved(false);
                      }}
                      className={`px-2.5 py-1 rounded-[2px] text-[10px] font-semibold transition-colors cursor-pointer ${
                        reviewIndex === idx
                          ? 'bg-[#01A369] text-white'
                          : 'bg-[#F3FBF7] text-[#1E1E1E] border border-[#D5EDE2] hover:border-[#01A369]'
                      }`}
                    >
                      {item.q.split(' · ')[0]}
                    </button>
                  ))}
                </div>

                <div className="rounded-lg bg-[#ECFDF5] border border-[#01A369]/20 p-3.5 space-y-2.5">
                  <p className="font-serif-editorial text-[12.5px] text-[#1E1E1E] leading-relaxed">
                    {activeReview.answer}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#01A369]/15">
                    <span className="text-[10.5px] font-semibold text-[#017A4F]">
                      {activeReview.q}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewSaved(true);
                        setTimeout(() => setPreviewSaved(false), 1600);
                      }}
                      className="px-2.5 py-1 rounded-[2px] bg-[#1E1E1E] hover:bg-[#01A369] text-white text-[10px] font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                    >
                      {previewSaved ? (
                        <>
                          <Check className="w-3 h-3 text-[#6EE7B7]" />
                          <span>Saved ✓</span>
                        </>
                      ) : (
                        <span>{activeReview.action}</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5" />
              <span>Reviews</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Collect verified guest reviews.
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              Capture direct guest ratings right inside the table QR experience while dining memories are fresh, and build lasting credibility trusted by independent restaurants, cafés and chains.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              See how it works
            </button>
          </motion.div>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-4">
          {[
            {
              title: 'Post-menu rating prompt',
              desc: 'Collect quick 5-star guest ratings per table straight from the QR menu.',
            },
            {
              title: 'Dish feedback tags',
              desc: 'Spot guest favorites across your menu sections and respond to feedback early.',
            },
            {
              title: 'Public review showcase',
              desc: 'Turn great hospitality into trusted social proof for restaurant guests.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Dive 3: Corporate Discount Systems & Loyalty Systems */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>Corporate Discounts &amp; Loyalty Systems</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Turn visitors into corporate &amp; loyal regulars.
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              Running promotions and partner discounts is finally easy. Manage verified corporate discount programs, loyalty visit milestones, and repeat guest offers right alongside your QR menu.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              Get started — it&apos;s free
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-10 -top-8 w-[320px] h-[320px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-4 sm:p-5 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-6 space-y-2.5">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#ECF7F2] border border-[#D5EDE2]">
                  <img
                    src={
                      corporateApplied
                        ? '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg'
                        : '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg'
                    }
                    alt={
                      corporateApplied
                        ? 'Corporate partner 15% discount card applied to bill'
                        : 'Digital loyalty rewards card showing 5 of 6 visits'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCorporateApplied(true)}
                    className={`flex-1 py-1.5 rounded-[2px] text-[10.5px] font-bold cursor-pointer transition-colors ${
                      corporateApplied
                        ? 'bg-[#01A369] text-white'
                        : 'bg-[#F3FBF7] text-[#1E1E1E] border border-[#D5EDE2]'
                    }`}
                  >
                    Corporate Pass
                  </button>
                  <button
                    type="button"
                    onClick={() => setCorporateApplied(false)}
                    className={`flex-1 py-1.5 rounded-[2px] text-[10.5px] font-bold cursor-pointer transition-colors ${
                      !corporateApplied
                        ? 'bg-[#01A369] text-white'
                        : 'bg-[#F3FBF7] text-[#1E1E1E] border border-[#D5EDE2]'
                    }`}
                  >
                    Loyalty Card
                  </button>
                </div>
              </div>

              <div className="sm:col-span-6 space-y-2.5">
                <div className="text-[10px] font-bold uppercase text-[#01A369]">
                  Corporate &amp; Loyalty Controls
                </div>
                {CORPORATE_TIERS.map((row) => (
                  <div
                    key={row.tier}
                    className="flex items-center justify-between text-[11px] bg-[#F8FCFA] px-2.5 py-2 rounded border border-[#E2F2EA]"
                  >
                    <div>
                      <div className="font-bold text-[#1E1E1E]">{row.tier}</div>
                      <div className="text-[9.5px] text-[#5D5D5D]">{row.tag}</div>
                    </div>
                    <span className="font-bold text-[#01A369] tabular-nums">{row.lift}</span>
                  </div>
                ))}
                <div className="rounded bg-[#0A0A0A] text-white p-2.5 text-[11px] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Award className="w-3.5 h-3.5 text-[#6EE7B7]" />
                    Loyalty Rewards
                  </span>
                  <span className="font-bold text-[#6EE7B7]">5 / 6 Visits</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-4">
          {[
            {
              title: 'Corporate Discount Systems',
              desc: 'Manage verified corporate discount programs and special company dining rates cleanly.',
            },
            {
              title: 'Loyalty Systems',
              desc: 'Reward repeat visits with visit stamp milestones and turn everyday diners into regulars.',
            },
            {
              title: 'Reporting & Insights',
              desc: 'See what sells, which corporate offers convert, and how guest loyalty grows over time.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5 Tilted Metric Stickers Row (100% Option 1 Metrics & Plans) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[920px] mx-auto pt-4 pb-3 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 px-1"
      >
        <div className="bg-white border border-[#D5EDE2] px-5 sm:px-6 py-3.5 sm:py-4 text-center -rotate-2 sm:-rotate-6 shadow-xs rounded-[2px]">
          <div className="font-display text-xl sm:text-3xl font-bold text-[#1E1E1E] tabular-nums">3 min</div>
          <div className="font-serif-editorial italic text-[11px] text-[#5D5D5D]">to your first live menu</div>
        </div>

        <div className="bg-[#A7F3D0] px-5 sm:px-6 py-3.5 sm:py-4 text-center rotate-1 sm:-rotate-2 shadow-xs rounded-[2px] border border-[#01A369]/20">
          <div className="font-display text-xl sm:text-3xl font-bold text-[#0A0A0A] tabular-nums">0</div>
          <div className="font-serif-editorial italic text-[11px] text-[#017A4F]">app download required</div>
        </div>

        <div className="bg-[#ECFDF5] border border-[#01A369]/25 px-6 sm:px-7 py-4 sm:py-5 text-center shadow-xs rounded-[2px]">
          <div className="font-display text-xl sm:text-3xl font-bold text-[#017A4F] tabular-nums">24/7</div>
          <div className="font-serif-editorial italic text-[11px] text-[#017A4F]">menu always updated</div>
        </div>

        <div className="bg-[#01A369] text-white px-5 sm:px-6 py-3.5 sm:py-4 text-center rotate-2 sm:rotate-6 shadow-xs rounded-[2px]">
          <div className="font-display text-xl sm:text-3xl font-bold tabular-nums">0 BHD</div>
          <div className="font-serif-editorial italic text-[11px] text-[#D1FAE5]">Starter free plan</div>
        </div>

        <div className="bg-[#1E1E1E] text-white px-5 sm:px-6 py-3.5 sm:py-4 text-center -rotate-2 sm:-rotate-3 shadow-md rounded-[2px]">
          <div className="font-display text-xl sm:text-3xl font-bold tabular-nums">4 in 1</div>
          <div className="font-serif-editorial italic text-[11px] text-white/80">QR · Reviews · Corporate · Loyalty</div>
        </div>
      </motion.div>
    </section>
  );
}
