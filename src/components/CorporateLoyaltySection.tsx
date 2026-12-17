import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Award, QrCode, Check } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

const PROGRAM_MODES = [
  {
    id: 'corporate',
    label: 'Corporate Discount Systems',
    icon: <Building2 className="w-3.5 h-3.5 text-[#01A369]" />,
    badge: '15% Corporate Rate',
    image: '/src/assets/images/ui_corporate_discount_visual_1797513055496.jpg',
    imageAlt: 'Corporate dining partner card and verified 15% company discount summary',
    captionTitle: 'Corporate Partner Pass',
    captionMeta: 'Verified 15% discount',
    result:
      'Partner employees scan your QR menu and unlock verified company dining rates — easy to run and easy to track.',
  },
  {
    id: 'loyalty',
    label: 'Loyalty Systems',
    icon: <Award className="w-3.5 h-3.5 text-[#01A369]" />,
    badge: 'Repeat Guest Perks',
    image: '/src/assets/images/ui_loyalty_stamps_visual_1797513055145.jpg',
    imageAlt: 'Digital loyalty rewards card with stamp checkmarks and reward badge',
    captionTitle: 'Digital Loyalty Card',
    captionMeta: '5/6 Visits · Reward Next',
    result:
      'Turn table visitors into regulars with visit-based rewards and promotions managed directly in your dashboard.',
  },
  {
    id: 'promo',
    label: 'Shareable Links & QR Promos',
    icon: <QrCode className="w-3.5 h-3.5 text-[#01A369]" />,
    badge: 'Live Immediately',
    image: '/src/assets/images/ui_qr_menu_visual_1797513054939.jpg',
    imageAlt: 'Scan menu QR card opening Bistro mobile digital menu',
    captionTitle: 'Table & Window QR',
    captionMeta: '0 app download required',
    result:
      'Share dedicated QR codes and menu links for office lunches, loyal guests, and seasonal dining offers.',
  },
];

export function CorporateLoyaltySection({ onOpenTrial }: { onOpenTrial: () => void }) {
  const [selectedId, setSelectedId] = useState<string>('corporate');
  const activeMode = PROGRAM_MODES.find((p) => p.id === selectedId) || PROGRAM_MODES[0];

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left Visual: Bistro Photography Card + Overlapping Corporate & Loyalty Control Card */}
        <div className="lg:col-span-7 min-w-0 relative pb-2 lg:pb-6 order-2 lg:order-1">
          <div className="relative w-full max-w-[440px] mx-auto lg:mx-0 rounded-2xl bg-[#F4F6F5] border border-black/8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
            {/* Browser Strip */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-neutral-100 text-[9.5px] font-medium text-neutral-500">
              <span>DINEINMENU · BISTRO</span>
              <span>CORPORATE &amp; LOYALTY</span>
            </div>

            <div className="px-5 pt-4 pb-5 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#017A4F] font-display text-sm font-extrabold flex items-center justify-center">
                    B
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-[#0A0A0A]">Bistro</div>
                    <div className="text-[11px] text-neutral-500">A menu your guests will love</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#017A4F] text-[10px] font-bold">
                  {activeMode.badge}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-12 gap-3 items-end">
                {/* Matched Uncropped Corporate / Loyalty Visual */}
                <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-black/8 bg-[#ECF7F2]">
                  <div className="aspect-[4/3] w-full bg-[#ECF7F2]">
                    <img
                      src={activeMode.image}
                      alt={activeMode.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="px-3 py-1.5 bg-white border-t border-neutral-100 flex items-center justify-between text-[10px] font-semibold">
                    <span className="text-[#0A0A0A] truncate">{activeMode.captionTitle}</span>
                    <span className="text-[#01A369] shrink-0">{activeMode.captionMeta}</span>
                  </div>
                </div>

                {/* Right Mini Summary */}
                <div className="col-span-12 sm:col-span-5 space-y-1.5 sm:space-y-2 pb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 leading-snug">
                    One Dashboard
                  </p>
                  <p className="text-[11px] sm:text-[10.5px] text-neutral-500 leading-relaxed">
                    Corporate perks, loyalty stamps, and live QR updates working together.
                  </p>
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#01A369]">
                    <Check className="w-3 h-3" />
                    <span>0 app required</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Mobile Card */}
          <div className="mt-4 lg:mt-0 lg:absolute lg:right-2 lg:bottom-0 w-full max-w-[440px] mx-auto lg:mx-0 lg:w-[238px] rounded-[22px] bg-white border border-black/10 shadow-[0_24px_60px_rgba(0,0,0,0.14)] overflow-hidden z-10">
            <div className="h-10 bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7] px-3.5 flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#0A0A0A]">Guest Perks</span>
              <span className="text-[9.5px] font-semibold text-[#017A4F]">Active</span>
            </div>

            <div className="p-3.5">
              <div className="text-center mb-3">
                <div className="w-7 h-7 rounded-full bg-[#ECFDF5] text-[#01A369] mx-auto mb-1.5 flex items-center justify-center">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div className="font-display text-[13px] font-bold text-[#0A0A0A]">
                  Corporate &amp; Loyalty
                </div>
              </div>

              <div className="space-y-1.5">
                {PROGRAM_MODES.map((item) => {
                  const selected = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-[10.5px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#ECFDF5] border-[#01A369]/50 text-[#017A4F] font-semibold'
                          : 'bg-neutral-50 border-neutral-200/70 text-neutral-700 hover:bg-neutral-100'
                      }`}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2.5 p-2.5 rounded-xl bg-[#0A0A0A] text-white text-[10px] leading-relaxed"
                >
                  {activeMode.result}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Copy Block */}
        <div className="lg:col-span-5 min-w-0 text-center lg:text-left order-1 lg:order-2">
          <div className="text-[12px] font-semibold text-[#01A369] mb-2">
            Corporate Discounts &amp; Loyalty Systems
          </div>
          <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A] text-balance">
            Turn visitors into corporate &amp; loyal regulars.
          </h2>
          <p className="mt-4 text-[14.5px] text-neutral-600 leading-relaxed max-w-[400px] mx-auto lg:mx-0">
            Running promotions and partner discounts is finally easy. Manage corporate rates, loyalty milestones, and repeat guest offers right alongside your QR menu.
          </p>
          <div className="mt-6 flex justify-center lg:justify-start">
            <ActionPillButton label="Get started — it's free" variant="black" onClick={onOpenTrial} />
          </div>
        </div>
      </div>
    </section>
  );
}
