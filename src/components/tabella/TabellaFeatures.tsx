import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { QrCode, Smartphone, BarChart3, Check, Globe, UtensilsCrossed, Megaphone } from 'lucide-react';
import { HandDrawnOval, TabellaShape } from './TabellaShapes';

interface FeatureItem {
  id: number;
  tab: string;
  shape: 'shape-1' | 'shape-2' | 'shape-4';
  title: string;
  content: string;
  leftCard: { label: string; value: string; sub: string };
  rightCard: { label: string; value: string; sub: string };
}

const FEATURES: FeatureItem[] = [
  {
    id: 0,
    tab: 'QR & Ordering',
    shape: 'shape-4',
    title: 'A menu your guests will love',
    content:
      'Every detail built for the phone — fast loading, gorgeous photography and one-tap ordering. Guests scan a QR code to browse, order and pay from their phone — no app needed.',
    leftCard: {
      label: 'QR menus',
      value: 'Open in seconds',
      sub: 'Beautiful, mobile-first menus from any QR code.',
    },
    rightCard: {
      label: 'Online ordering',
      value: 'No app needed',
      sub: 'Guests order and check out from their own phone.',
    },
  },
  {
    id: 1,
    tab: 'Menu management',
    shape: 'shape-1',
    title: 'Menu management in minutes',
    content:
      'Add sections, items, photo options, modifiers and dietary tags in minutes. Edit sections, items, prices and availability from the dashboard and changes go live immediately.',
    leftCard: {
      label: '3 min',
      value: 'First live menu',
      sub: 'Edit sections, items & prices anytime',
    },
    rightCard: {
      label: '24/7',
      value: 'Always updated',
      sub: 'Changes go live immediately across every table',
    },
  },
  {
    id: 2,
    tab: 'Website & insights',
    shape: 'shape-2',
    title: 'Website, marketing & analytics',
    content:
      'A fast, SEO-ready website that makes it easy for new guests to find you. Shareable links, QR codes and promotions turn visitors into regulars — plus reporting & analytics.',
    leftCard: {
      label: 'Marketing tools',
      value: 'Links & promos',
      sub: 'Turn visitors into regulars',
    },
    rightCard: {
      label: 'Reporting & analytics',
      value: 'Live insights',
      sub: 'See what sells, when, and where guests spend more',
    },
  },
];

function FeatureVisualStage({ activeId }: { activeId: number }) {
  if (activeId === 0) {
    return (
      <div className="w-full h-full bg-white p-4 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#1A2420]/8 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#01A369]/12 text-[#01A369] font-tb text-sm font-bold flex items-center justify-center">
              B
            </div>
            <div>
              <div className="font-tb text-sm font-bold text-[#1A2420]">Bistro</div>
              <div className="text-[11px] text-[#1A2420]/60">A menu your guests will love</div>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#01A369]">Live menu</span>
        </div>

        <div className="divide-y divide-[#1A2420]/8 my-1">
          {[
            { name: 'Pasta', price: 'BHD 6.5' },
            { name: 'Grilled Chicken', price: 'BHD 8.9' },
            { name: 'Fresh Salad', price: 'BHD 4.2' },
          ].map((dish) => (
            <div key={dish.name} className="flex items-center justify-between py-2.5 text-sm">
              <span className="font-medium text-[#1A2420]">{dish.name}</span>
              <span className="font-semibold text-[#01A369] tabular-nums">{dish.price}</span>
            </div>
          ))}
        </div>

        <div className="text-center pt-2 border-t border-[#1A2420]/8 text-xs font-medium text-[#1A2420]/60">
          Get started — it&apos;s free
        </div>
      </div>
    );
  }

  if (activeId === 1) {
    return (
      <div className="w-full h-full bg-[#101A16] text-white p-4 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6FE6AF]">
            <UtensilsCrossed className="w-4 h-4" />
            <span>Menu management</span>
          </div>
          <span className="text-[11px] text-white/70">Changes go live immediately</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: 'Sections & items', value: 'Pasta · Grilled Chicken' },
            { label: 'Photo options', value: 'Mobile-first gallery' },
            { label: 'Modifiers', value: 'Sizes & add-ons' },
            { label: 'Dietary tags', value: 'Availability & prices' },
          ].map((block) => (
            <div
              key={block.label}
              className="rounded-xl bg-[#1C2B25] border border-white/8 p-3 flex flex-col justify-between gap-1"
            >
              <div className="text-[11px] font-semibold text-[#6FE6AF]">{block.label}</div>
              <div className="text-xs font-medium text-white/90 truncate">{block.value}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-white/70 pt-1">
          <span>Edit directly from your dashboard</span>
          <span className="text-[#6FE6AF] font-semibold">24/7 updated</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-4 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wide text-[#01A369]">
          EVERYTHING INCLUDED
        </span>
        <span className="text-[11px] font-medium text-[#1A2420]/60">One dashboard</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-1">
        <div className="rounded-xl bg-[#ECF4F0] p-3 flex flex-col justify-between gap-1.5">
          <Globe className="w-4 h-4 text-[#01A369]" />
          <div className="font-tb text-xs font-bold text-[#1A2420]">Restaurant website</div>
          <div className="text-[11px] text-[#1A2420]/70 leading-snug">
            Fast, SEO-ready website for new guests.
          </div>
        </div>
        <div className="rounded-xl bg-[#ECF4F0] p-3 flex flex-col justify-between gap-1.5">
          <Megaphone className="w-4 h-4 text-[#01A369]" />
          <div className="font-tb text-xs font-bold text-[#1A2420]">Marketing tools</div>
          <div className="text-[11px] text-[#1A2420]/70 leading-snug">
            Shareable links, QR codes &amp; promotions.
          </div>
        </div>
        <div className="rounded-xl bg-[#101A16] text-white p-3 flex flex-col justify-between gap-1.5">
          <BarChart3 className="w-4 h-4 text-[#6FE6AF]" />
          <div className="font-tb text-xs font-bold text-white">Reporting &amp; analytics</div>
          <div className="text-[11px] text-white/75 leading-snug">
            See what sells, when &amp; where guests spend more.
          </div>
        </div>
      </div>

      <div className="text-[11px] font-medium text-[#1A2420]/65">
        Powerful insights to grow independent restaurants, cafés and chains.
      </div>
    </div>
  );
}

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
      const idx = Math.min(2, Math.floor(progress * 3));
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
        window.scrollY + el.getBoundingClientRect().top + (totalScrollable * (idx + 0.15)) / 3;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const active = FEATURES[activeIdx];

  return (
    <section
      id="tb-features"
      ref={sectionRef}
      className="relative py-16 lg:py-0 lg:h-[260vh] px-4 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto lg:sticky lg:top-24 lg:py-12">
        {/* Top Row: Left Animated Title + Right Tab Switcher */}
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
              Run your whole restaurant from one dashboard
            </h2>
          </div>

          {/* Pill Tab Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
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
                  {[QrCode, Smartphone, BarChart3].map((Icon, i) => (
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
                <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-[#017A4F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Changes go live immediately
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-4 h-4" /> EN / AR
                  </span>
                </div>
              </div>

              {/* Right Layered DineInMenu UI Stage + Floating UI Cards */}
              <div className="lg:col-span-7 relative h-[280px] sm:h-[340px] flex items-center justify-center">
                <div className="relative w-full max-w-[33rem] h-[250px] sm:h-[300px] rounded-[1.25rem] overflow-hidden shadow-lg border border-white">
                  <FeatureVisualStage activeId={active.id} />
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
                  <div className="font-tb text-lg font-bold text-[#1A2420] mt-0.5">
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
                  <div className="font-tb text-lg font-bold mt-0.5">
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
