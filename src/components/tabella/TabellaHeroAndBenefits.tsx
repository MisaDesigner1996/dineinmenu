import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { QrCode, UtensilsCrossed, Sparkles, Check, ArrowUpRight, Globe, CreditCard } from 'lucide-react';
import { DineMenuWordmark } from '../DineMenuIcons';
import { HandDrawnOval, TabellaHamburger, TabellaShape } from './TabellaShapes';

const NAV_ITEMS = ['benefits', 'constructor', 'features', 'testimonials', 'pricing'] as const;

export function TabellaHeader({
  onOpenModal,
  onSwitchDesign,
}: {
  onOpenModal: (mode: 'waitlist' | 'enterprise') => void;
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 60) {
        setVisible(true);
      } else if (y > lastScrollY.current + 8 && !mobileOpen) {
        setVisible(false);
      } else if (y < lastScrollY.current - 6) {
        setVisible(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-transform duration-300 bg-white/95 backdrop-blur-md border-b border-[#1A2420]/6 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Slim Option Switcher Strip */}
      <div className="bg-[#101A16] text-white px-4 py-1.5 text-[11px]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 bg-white/10 rounded px-1 py-0.5">
            {(['option1', 'option2', 'option3'] as const).map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => onSwitchDesign(opt)}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                  opt === 'option3'
                    ? 'bg-[#01A369] text-white'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Option {idx + 1}
              </button>
            ))}
          </div>
          <span className="text-white/75 hidden sm:inline">
            25% off annual plans across Bahrain &amp; GCC · Code{' '}
            <strong className="text-[#6FE6AF]">DINEMENU25</strong>
          </span>
        </div>
      </div>

      {/* Main Single-Row 3-Zone Header */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        <div className="flex items-center gap-10 lg:gap-12">
          <a href="#" className="whitespace-nowrap shrink-0" aria-label="DineMenu home">
            <DineMenuWordmark />
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#tb-${item}`}
                className="font-tb text-sm font-medium capitalize text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('waitlist')}
            className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Get Started
          </button>

          <div className="lg:hidden">
            <TabellaHamburger toggled={mobileOpen} onClick={() => setMobileOpen((v) => !v)} />
          </div>
        </div>
      </div>

      {/* Mobile Full-Height Nav Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="lg:hidden bg-white border-t border-[#1A2420]/10 px-6 py-6 flex flex-col gap-4 shadow-lg"
        >
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#tb-${item}`}
                onClick={() => setMobileOpen(false)}
                className="font-tb text-xl font-medium capitalize text-[#1A2420] hover:text-[#01A369] py-1.5 border-b border-[#ECF4F0]"
              >
                {item}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal('waitlist');
            }}
            className="mt-2 w-full py-3.5 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
          >
            Get Started
          </button>
        </motion.div>
      )}
    </header>
  );
}

export function TabellaHero({
  onOpenModal,
}: {
  onOpenModal: (mode: 'waitlist' | 'enterprise') => void;
}) {
  return (
    <section className="pt-8 sm:pt-14 pb-12 sm:pb-20 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Asymmetric Two-Column Hero Header matching Tabella */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7 relative">
            <div className="relative inline-block">
              <HandDrawnOval
                active={true}
                strokeColor="#01A369"
                delay={0.6}
                className="w-[7.5rem] sm:w-[11rem] h-auto mb-2 -ml-2"
              />
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="tb-title-h1 capitalize text-[#1A2420] text-balance"
              >
                Your ultimate digital menu &amp; dining platform
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 space-y-5 lg:pb-1"
          >
            <div className="flex items-center gap-2.5">
              {[QrCode, UtensilsCrossed, Sparkles].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-[0.65rem] bg-[#ECF4F0] text-[#017A4F] flex items-center justify-center"
                >
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>
            <p className="font-tb text-base sm:text-[17px] font-medium text-[#1A2420]/75 leading-relaxed max-w-[27rem]">
              Design, translate, and launch interactive QR, iPad tablet, and online menus across Bahrain—with zero printing costs and live POS sync.
            </p>
            <div>
              <button
                type="button"
                onClick={() => onOpenModal('waitlist')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Exact Tabella 6-Cell Staggered Bento Visual Grid with Live Motion UI Scenes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[190px] sm:auto-rows-[230px]">
          {/* Cell 1: Animated Live QR Scan Card (replaces Pre_comp_1) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="rounded-[1.25rem] bg-[#ECF4F0] p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#017A4F]">
              <span>Table 08 · Adliya</span>
              <span>EN / عربي</span>
            </div>
            <div className="mx-auto relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-sm flex items-center justify-center">
              <QrCode className="w-12 h-12 sm:w-14 sm:h-14 text-[#1A2420]" />
              <motion.div
                animate={{ y: [-26, 26, -26] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-2 h-0.5 bg-[#01A369] shadow-[0_0_8px_#01A369]"
              />
            </div>
            <div className="text-[11px] font-medium text-[#1A2420]/70 text-center">
              Instant QR scan · No app download
            </div>
          </motion.div>

          {/* Cell 2 (col-span-2): Wide Architectural Restaurant Showcase (replaces hero-2.webp) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="col-span-2 rounded-[1.25rem] bg-[#101A16] relative overflow-hidden"
          >
            <img
              src="/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg"
              alt="Bahrain dining room running DineMenu QR and tablet menus"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101A16]/85 via-[#101A16]/25 to-transparent p-4 sm:p-6 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <span className="font-caveat text-lg sm:text-2xl text-[#6FE6AF]">
                  Villa Mamas &amp; Block 338 Ready
                </span>
                <span className="text-[11px] font-semibold text-white/80 tabular-nums">
                  645 Orders Today
                </span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-[11px] text-white/70">Today&apos;s Direct Revenue</div>
                  <div className="font-tb text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    BHD 35,980
                  </div>
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[38, 52, 46, 68, 84, 96].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleY: 0.3 }}
                      animate={{ scaleY: [0.6, 1, 0.75] }}
                      transition={{ duration: 2.2, delay: i * 0.15, repeat: Infinity }}
                      style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                      className="w-2 rounded-t bg-[#6FE6AF]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cell 3: Animated Bilingual Menu Card (replaces Pre_comp_2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="rounded-[1.25rem] bg-[#101A16] text-white p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[11px] text-[#6FE6AF]">
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> 30+ Languages
              </span>
              <span>RTL</span>
            </div>
            <div className="space-y-2">
              <div className="rounded-xl bg-[#1C2B25] p-2.5 flex items-center justify-between text-xs">
                <span className="truncate">Hammour Machboos</span>
                <span className="font-semibold text-[#6FE6AF] tabular-nums shrink-0 ml-1">
                  BHD 9.50
                </span>
              </div>
              <div className="rounded-xl bg-[#1C2B25] p-2.5 flex items-center justify-between text-xs" dir="rtl">
                <span className="truncate">مجبوس هامور مشوي</span>
                <span className="font-semibold text-[#6FE6AF] tabular-nums shrink-0 mr-1">
                  ٩٫٥ د.ب
                </span>
              </div>
            </div>
            <div className="text-[11px] text-white/60">Auto-translated Arabic &amp; English</div>
          </motion.div>

          {/* Cell 4: Animated Dish Photography Studio (replaces Pre_comp_3) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="rounded-[1.25rem] bg-[#ECF4F0] p-3 relative overflow-hidden flex flex-col justify-end"
          >
            <img
              src="/src/assets/images/bahrain_dish_machboos_1795865919038.jpg"
              alt="AI enhanced Grilled Hammour Machboos dish photo"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 rounded-xl bg-white/95 backdrop-blur-xs p-2.5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold text-[#01A369]">DineMenu Media Studio</div>
                <div className="text-xs font-semibold text-[#1A2420]">+29% Dish Taps</div>
              </div>
              <Sparkles className="w-4 h-4 text-[#01A369] shrink-0" />
            </div>
          </motion.div>

          {/* Cell 5: Animated BenefitPay & Split Bill Card (replaces Pre_comp_4_4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="rounded-[1.25rem] bg-[#6FE6AF] text-[#101A16] p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" /> BenefitPay
              </span>
              <span>Apple Pay</span>
            </div>
            <div>
              <div className="font-caveat text-xl text-[#017A4F]">Split &amp; Tip Faster</div>
              <div className="font-tb text-2xl sm:text-3xl font-semibold tabular-nums mt-0.5">
                +24% Check
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
              {['10%', '15%', '20%'].map((t, i) => (
                <div
                  key={t}
                  className={`py-1.5 rounded-lg ${
                    i === 1 ? 'bg-[#101A16] text-white' : 'bg-white/70 text-[#101A16]'
                  }`}
                >
                  {t}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cell 6 (col-span-2): Foodics & Micros Live Sync Feed (replaces Pre_comp_5_4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="col-span-2 rounded-[1.25rem] bg-[#ECF4F0] p-4 sm:p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[#017A4F]">POS &amp; Kitchen Sync</div>
                <div className="font-tb text-lg sm:text-xl font-semibold text-[#1A2420]">
                  Foodics · Oracle Micros · Square
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#017A4F]">
                <Check className="w-4 h-4" /> Synced 99.9%
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { zone: 'Main Hall · T04', status: 'Sent to KDS', amt: 'BHD 18.40' },
                { zone: 'Majlis 02 · Tab', status: 'Paid BenefitPay', amt: 'BHD 42.00' },
                { zone: 'Terrace · T11', status: 'Karak Added', amt: 'BHD 9.80' },
              ].map((ticket, i) => (
                <motion.div
                  key={ticket.zone}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
                  className="rounded-xl bg-white p-2.5 sm:p-3 border border-[#1A2420]/6 flex flex-col justify-between gap-1"
                >
                  <div className="text-[11px] font-semibold text-[#1A2420] truncate">
                    {ticket.zone}
                  </div>
                  <div className="text-[10px] text-[#01A369] font-medium truncate">
                    {ticket.status}
                  </div>
                  <div className="text-xs font-bold text-[#1A2420] tabular-nums">
                    {ticket.amt}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BenefitCounterCard({
  shape,
  target,
  description,
  delay,
}: {
  shape: 'shape-1' | 'shape-2' | 'shape-3';
  target: number;
  description: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      delay,
      onUpdate: (latest) => setCount(Math.floor(latest)),
      onComplete: () => setCount(target),
    });
    return () => controls.stop();
  }, [inView, target, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay }}
      className="flex-1 min-w-[165px]"
    >
      <TabellaShape type={shape} className="w-8 h-8 text-[#01A369]" />
      <div className="tb-title-h1 text-[#1A2420] mt-3 mb-1.5 tabular-nums">{count}%</div>
      <p className="font-tb text-sm sm:text-[15px] font-medium text-[#1A2420]/75 leading-snug">
        {description}
      </p>
    </motion.div>
  );
}

export function TabellaBenefits() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.3 });

  return (
    <section id="tb-benefits" className="relative py-16 sm:py-24 px-4 sm:px-8 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12 relative z-10">
          {/* Left Subtitle with Animated SVG Oval */}
          <div ref={titleRef} className="relative shrink-0 pt-2">
            <HandDrawnOval
              active={titleInView}
              strokeColor="#01A369"
              delay={0.3}
              className="absolute -left-4 -top-1 w-[5.8rem] h-[2.45rem] pointer-events-none"
            />
            <h2 className="relative z-10 font-tb text-base font-medium text-[#1A2420]">Benefits</h2>
          </div>

          {/* Right Editorial Copy + 3 Animated Metric Counters */}
          <div className="max-w-[52rem] lg:mr-20">
            <p className="font-tb text-xl sm:text-2xl font-medium text-[#1A2420] leading-[145%]">
              Consolidate all of your digital menu needs in one place — from Arabic &amp; English QR and iPad ordering to DineMenu IQ sales insights — for effortless Bahrain &amp; GCC hospitality operations.
            </p>

            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-8 sm:gap-10">
              <BenefitCounterCard
                shape="shape-1"
                target={28}
                description="Increase in Average Check Size"
                delay={0.15}
              />
              <BenefitCounterCard
                shape="shape-2"
                target={88}
                description="Guest Menu Satisfaction"
                delay={0.3}
              />
              <BenefitCounterCard
                shape="shape-3"
                target={53}
                description="Faster Table Turnover"
                delay={0.45}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
