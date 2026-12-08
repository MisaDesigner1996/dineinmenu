import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { QrCode, UtensilsCrossed, Sparkles, Check, ArrowUpRight, Smartphone, Languages } from 'lucide-react';
import { DineMenuIconMark } from '../DineMenuIcons';
import { HandDrawnOval, TabellaHamburger, TabellaShape } from './TabellaShapes';

const NAV_ITEMS = [
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'benefits', label: 'How it works' },
] as const;

export function TabellaHeader({
  onOpenModal,
  onSwitchDesign,
}: {
  onOpenModal: (mode: 'waitlist' | 'enterprise' | 'login') => void;
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');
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
      {/* Slim Option Switcher Strip + DineInMenuApp Announcement */}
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
          <span className="text-white/85 hidden sm:inline">
            <strong className="text-[#6FE6AF]">New</strong> — guest online ordering is live
          </span>
        </div>
      </div>

      {/* Main Single-Row 3-Zone Header */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        <div className="flex items-center gap-10 lg:gap-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            aria-label="DineInMenu home"
          >
            <DineMenuIconMark size={24} />
            <span className="font-tb text-[18px] tracking-[-0.02em] leading-none text-[#01A369]">
              <span className="font-medium">DineIn</span>
              <span className="font-bold">Menu</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#tb-${item.id}`}
                className="font-tb text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onOpenModal('enterprise')}
              className="font-tb text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
            aria-label="Switch language"
            className="hidden lg:inline-flex items-center gap-1.5 font-tb text-sm font-medium text-[#1A2420]/80 hover:text-[#01A369] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Languages className="w-4 h-4" />
            <span>{lang}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="hidden lg:inline-flex items-center font-tb text-sm font-medium text-[#1A2420]/80 hover:text-[#01A369] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Log in
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('waitlist')}
            className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Get started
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
                key={item.id}
                href={`#tb-${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="font-tb text-xl font-medium text-[#1A2420] hover:text-[#01A369] py-1.5 border-b border-[#ECF4F0]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('enterprise');
              }}
              className="font-tb text-xl font-medium text-left text-[#1A2420] hover:text-[#01A369] py-1.5 border-b border-[#ECF4F0] cursor-pointer"
            >
              Contact
            </button>
          </nav>
          <div className="mt-2 flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#ECF4F0] text-[#1A2420] font-tb text-sm font-medium cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              <span>{lang}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('login');
              }}
              className="px-5 py-3 rounded-full border border-[#1A2420]/15 text-[#1A2420] font-tb text-sm font-medium cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('waitlist');
              }}
              className="flex-1 py-3 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
            >
              Get started
            </button>
          </div>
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
        {/* Top Asymmetric Two-Column Hero Header */}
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
                className="tb-title-h1 text-[#1A2420] text-balance"
              >
                Your restaurant, on every table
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
              DineInMenu turns your menu into a digital experience. Guests scan a QR code to browse, order and pay from their phone — and you get powerful insights to grow.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('waitlist')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#6FE6AF] hover:bg-[#01A369] text-[#1A2420] hover:text-white font-tb text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Start free</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#tb-benefits"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#1A2420]/15 hover:border-[#01A369] text-[#1A2420] font-tb text-sm font-medium transition-colors"
              >
                See how it works
              </a>
            </div>
            <p className="font-tb text-xs font-medium text-[#1A2420]/60">
              Trusted by independent restaurants, cafés and chains
            </p>
          </motion.div>
        </div>

        {/* Exact Tabella 6-Cell Staggered Bento Visual Grid with 100% DineInMenuApp Content */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[190px] sm:auto-rows-[230px]">
          {/* Cell 1: Animated Live QR Scan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="rounded-[1.25rem] bg-[#ECF4F0] p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#017A4F]">
              <span>QR menus</span>
              <span>EN / AR</span>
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
              0 app download required
            </div>
          </motion.div>

          {/* Cell 2 (col-span-2): Wide Bistro Live Menu Showcase (Exact dinemenuapp.com/en Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="col-span-2 rounded-[1.25rem] bg-[#101A16] relative overflow-hidden p-4 sm:p-6 flex flex-col justify-between text-white"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#6FE6AF] text-[#101A16] font-tb text-sm font-bold flex items-center justify-center shrink-0">
                  B
                </div>
                <div>
                  <div className="font-tb text-sm font-semibold text-white leading-tight">
                    Bistro
                  </div>
                  <div className="font-caveat text-base sm:text-lg text-[#6FE6AF] leading-none">
                    A menu your guests will love
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-white/80 tabular-nums shrink-0">
                3 min to your first live menu
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-9 rounded-xl bg-white text-[#1A2420] px-3.5 py-2.5 shadow-sm divide-y divide-[#1A2420]/8">
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="font-medium">Pasta</span>
                  <span className="font-semibold text-[#01A369] tabular-nums">BHD 6.5</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="font-medium">Grilled Chicken</span>
                  <span className="font-semibold text-[#01A369] tabular-nums">BHD 8.9</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="font-medium">Fresh Salad</span>
                  <span className="font-semibold text-[#01A369] tabular-nums">BHD 4.2</span>
                </div>
              </div>

              <div className="hidden sm:flex sm:col-span-3 items-end justify-end gap-1 h-14 pb-1">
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
          </motion.div>

          {/* Cell 3: Online Ordering Dark Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="rounded-[1.25rem] bg-[#101A16] text-white p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[11px] text-[#6FE6AF]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Smartphone className="w-3.5 h-3.5" /> Online ordering
              </span>
              <span>Browser</span>
            </div>
            <div>
              <div className="font-tb text-base sm:text-lg font-semibold text-white leading-snug">
                Browse, order and pay
              </div>
              <p className="text-[11px] text-white/70 mt-1 leading-snug">
                Guests order and check out from their own phone — no app needed.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/75">
              <span>Built for the phone</span>
              <span className="font-semibold text-[#6FE6AF]">One-tap</span>
            </div>
          </motion.div>

          {/* Cell 4: Reporting & Analytics + Menu Management Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="rounded-[1.25rem] bg-[#ECF4F0] p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#017A4F]">
              <span>Reporting &amp; analytics</span>
              <Sparkles className="w-4 h-4 text-[#01A369] shrink-0" />
            </div>
            <div className="space-y-1.5">
              <div className="rounded-lg bg-white px-2.5 py-2 border border-[#1A2420]/6">
                <div className="text-[10px] font-semibold text-[#01A369]">Menu management</div>
                <div className="text-[11px] font-medium text-[#1A2420] leading-snug">
                  Sections, items, photo options, modifiers &amp; dietary tags
                </div>
              </div>
            </div>
            <div className="text-[11px] font-medium text-[#1A2420]/70">
              See what sells, when, and where guests spend more.
            </div>
          </motion.div>

          {/* Cell 5: Start Free Mint Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="rounded-[1.25rem] bg-[#6FE6AF] text-[#101A16] p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1">
                <UtensilsCrossed className="w-3.5 h-3.5" /> DineInMenu
              </span>
              <span>Free plan</span>
            </div>
            <div>
              <div className="font-caveat text-xl text-[#017A4F]">Get started — it&apos;s free</div>
              <div className="font-tb text-2xl sm:text-3xl font-semibold mt-0.5">
                Start free
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
              {['3 min', '0 apps', '24/7'].map((t, i) => (
                <div
                  key={t}
                  className={`py-1.5 rounded-lg ${
                    i === 0 ? 'bg-[#101A16] text-white' : 'bg-white/75 text-[#101A16]'
                  }`}
                >
                  {t}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cell 6 (col-span-2): Everything Included Dashboard Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="col-span-2 rounded-[1.25rem] bg-[#ECF4F0] p-4 sm:p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[#017A4F]">EVERYTHING INCLUDED</div>
                <div className="font-tb text-lg sm:text-xl font-semibold text-[#1A2420]">
                  Run your whole restaurant from one dashboard
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#017A4F]">
                <Check className="w-4 h-4" /> 24/7 updated
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { title: 'QR menus', sub: 'Open in seconds', meta: 'Any QR code' },
                { title: 'Restaurant website', sub: 'Fast & SEO-ready', meta: 'Easy to find' },
                { title: 'Marketing tools', sub: 'Links & promos', meta: 'Guests to regulars' },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
                  className="rounded-xl bg-white p-2.5 sm:p-3 border border-[#1A2420]/6 flex flex-col justify-between gap-1"
                >
                  <div className="text-[11px] font-semibold text-[#1A2420] truncate">
                    {card.title}
                  </div>
                  <div className="text-[10px] text-[#01A369] font-medium truncate">
                    {card.sub}
                  </div>
                  <div className="text-[11px] font-bold text-[#1A2420] truncate">
                    {card.meta}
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

function MetricStatCard({
  shape,
  valueLabel,
  description,
  delay,
}: {
  shape: 'shape-1' | 'shape-2' | 'shape-3';
  valueLabel: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay }}
      className="flex-1 min-w-[165px]"
    >
      <TabellaShape type={shape} className="w-8 h-8 text-[#01A369]" />
      <div className="tb-title-h1 text-[#1A2420] mt-3 mb-1.5 tabular-nums">{valueLabel}</div>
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
            <h2 className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
              How it works
            </h2>
          </div>

          {/* Right Editorial Copy + Exact 3 Stats from dinemenuapp.com/en */}
          <div className="max-w-[52rem] lg:mr-20">
            <p className="font-tb text-xl sm:text-2xl font-medium text-[#1A2420] leading-[145%]">
              Stop juggling separate tools. DineInMenu brings your menu, ordering, website and insights together. Trusted by independent restaurants, cafés and chains.
            </p>

            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-8 sm:gap-10">
              <MetricStatCard
                shape="shape-1"
                valueLabel="3 min"
                description="to your first live menu"
                delay={0.15}
              />
              <MetricStatCard
                shape="shape-2"
                valueLabel="0"
                description="app download required"
                delay={0.3}
              />
              <MetricStatCard
                shape="shape-3"
                valueLabel="24/7"
                description="menu always updated"
                delay={0.45}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
