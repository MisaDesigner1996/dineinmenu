import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  QrCode,
  Star,
  Building2,
  Award,
  ArrowUpRight,
  ArrowRight,
  Check,
  Languages,
  Menu,
  X,
  Plus,
  Minus,
} from 'lucide-react';
import { DineMenuIconMark } from './DineMenuIcons';

export type ModalMode = 'register' | 'login' | 'contact' | 'privacy' | 'terms' | null;

const FEATURE_PILLARS = [
  {
    number: '01',
    id: 'qr-menu',
    title: 'QR Menu',
    subtitle: 'Give every table a digital menu',
    description:
      'Beautiful, mobile-first menus guests open in seconds from any QR code. Edit sections, items, prices and availability from the dashboard and changes go live immediately.',
    highlight: 'We give you print-ready QR codes to put on tables, menus and windows.',
    icon: QrCode,
  },
  {
    number: '02',
    id: 'reviews',
    title: 'Reviews',
    subtitle: 'Loved by restaurant owners',
    description:
      'Collect direct guest feedback and trusted owner reviews seamlessly through your digital menu experience.',
    highlight: 'Trusted by independent restaurants, cafés and chains.',
    icon: Star,
  },
  {
    number: '03',
    id: 'corporate-discounts',
    title: 'Corporate Discount Systems',
    subtitle: 'Run smarter promotions',
    description:
      'Manage dedicated corporate offers and promotions through shareable links and QR codes.',
    highlight: 'Manage offers and measure what works without lifting a pen.',
    icon: Building2,
  },
  {
    number: '04',
    id: 'loyalty-systems',
    title: 'Loyalty Systems',
    subtitle: 'Promotions that turn visitors into regulars',
    description:
      'Reach repeat customers with structured loyalty programs and offers built into your digital menu.',
    highlight: 'Turn first-time table scans into repeat guests.',
    icon: Award,
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Create your account',
    body: 'Sign up free and add your restaurant details, logo and brand colors.',
  },
  {
    step: '2',
    title: 'Build your menu',
    body: 'Add sections and items with photos, descriptions, sizes and modifiers — or import what you have.',
  },
  {
    step: '3',
    title: 'Publish & grow',
    body: 'Print your QR codes, share your link and watch orders and visitors come in.',
  },
] as const;

const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For a single menu getting started with QR.',
    price: '0 BHD',
    period: '/ Monthly',
    featured: false,
    cta: 'Start free',
    modal: 'register' as const,
    items: [
      'QR Menu',
      'Unlimited QR scans',
      'Guest reviews',
      'Community support',
    ],
  },
  {
    name: 'Growth',
    tagline: 'For growing restaurants that want ordering and insights.',
    price: '12.9 BHD',
    period: '/ Monthly',
    featured: true,
    badge: 'Most popular',
    cta: 'Choose Growth',
    modal: 'register' as const,
    items: [
      'Up to 5 QR Menus',
      'Reviews & guest feedback',
      'Loyalty Systems',
      'Priority email support',
    ],
  },
  {
    name: 'Pro',
    tagline: 'For multi-outlet restaurants and advanced workflows.',
    price: '29.9 BHD',
    period: '/ Monthly',
    featured: false,
    cta: 'Choose Pro',
    modal: 'contact' as const,
    items: [
      'Unlimited QR Menus',
      'Reviews & owner insights',
      'Corporate Discount Systems',
      'Loyalty Systems & dedicated support',
    ],
  },
] as const;

const ORIGINAL_REVIEWS = [
  {
    quote:
      "“Our guests love scanning and ordering from their phones. It's faster for them and for us.”",
    author: 'Aisha Al-Sayed',
    role: 'Café owner',
    initial: 'A',
  },
  {
    quote:
      '“We updated our menu in two minutes and every guest saw it instantly. Pure game changer.”',
    author: 'Jassim Noor',
    role: 'Restaurant manager',
    initial: 'J',
  },
  {
    quote:
      '“Running promotions is finally easy. Order volume genuinely changed for us.”',
    author: 'Mariam Khalid',
    role: 'Bistro owner',
    initial: 'M',
  },
] as const;

const ORIGINAL_FAQS = [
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
] as const;

export function BistroMenuCard() {
  return (
    <div className="rounded-2xl bg-white border border-[#1A2420]/10 p-5 sm:p-7 shadow-[0_20px_50px_rgba(16,26,22,0.06)]">
      <div className="flex items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-[#1A2420]/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#ECF4F0] text-[#017A4F] font-tb text-base font-bold flex items-center justify-center shrink-0">
            B
          </div>
          <div className="min-w-0">
            <div className="font-tb text-base font-bold text-[#1A2420] leading-tight">
              Bistro
            </div>
            <div className="text-xs text-[#1A2420]/60 mt-0.5 truncate">
              A menu your guests will love
            </div>
          </div>
        </div>
        <QrCode className="w-6 h-6 text-[#01A369] shrink-0" aria-hidden="true" />
      </div>

      <div className="divide-y divide-[#1A2420]/8 my-1 sm:my-2">
        {[
          { item: 'Pasta', price: 'BHD 6.5' },
          { item: 'Grilled Chicken', price: 'BHD 8.9' },
          { item: 'Fresh Salad', price: 'BHD 4.2' },
        ].map((row) => (
          <div
            key={row.item}
            className="flex items-center justify-between gap-3 py-3 sm:py-3.5 text-sm sm:text-[15px]"
          >
            <span className="font-medium text-[#1A2420]">{row.item}</span>
            <span className="font-semibold text-[#01A369] tabular-nums shrink-0">{row.price}</span>
          </div>
        ))}
      </div>

      <div className="pt-3.5 sm:pt-4 border-t border-[#1A2420]/8 text-center text-xs font-medium text-[#1A2420]/55">
        Get started — it&apos;s free
      </div>
    </div>
  );
}

export function DineInMenuModal({
  mode,
  onClose,
}: {
  mode: ModalMode;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!mode) {
      setSubmitted(false);
      setError('');
    }
  }, [mode]);

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'login' && password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'contact' && !name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#101A16]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-[460px] rounded-2xl bg-white p-5 sm:p-8 shadow-2xl border border-[#1A2420]/10 relative my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 w-11 h-11 rounded-full bg-[#ECF4F0] hover:bg-[#6FE6AF] text-[#1A2420] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {mode === 'privacy' || mode === 'terms' ? (
              <div className="space-y-4 pr-8">
                <p className="text-xs font-medium text-[#1A2420]/55">Last updated: Sept 1, 2026</p>
                <h3 className="font-tb text-2xl font-bold text-[#1A2420]">
                  {mode === 'privacy' ? 'Privacy policy' : 'Terms of service'}
                </h3>
                <p className="text-sm text-[#1A2420]/70 leading-relaxed">
                  {mode === 'privacy'
                    ? 'This Privacy Policy explains how DineInMenu collects, uses, and protects information when you use our website and services. We never sell your personal data, and guest interactions are used only to operate your restaurant on the platform.'
                    : 'These Terms of Service govern your use of the DineInMenu platform. By creating an account or using the service, you agree to these terms. You retain ownership of the content you upload, and paid plans can be upgraded, downgraded, or canceled at any time.'}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#101A16] text-white text-sm font-semibold hover:bg-[#01A369] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : submitted ? (
              <div className="space-y-4 pr-6">
                <div className="w-11 h-11 rounded-full bg-[#ECF4F0] text-[#01A369] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-tb text-2xl font-bold text-[#1A2420]">
                  {mode === 'contact'
                    ? 'Message received'
                    : mode === 'login'
                    ? 'Signed in'
                    : 'Your menu is minutes away'}
                </h3>
                <p className="text-sm text-[#1A2420]/70 leading-relaxed">
                  {mode === 'contact'
                    ? 'We usually reply within one business day.'
                    : mode === 'login'
                    ? `Signed in as ${email}.`
                    : `Create your free account details have been prepared for ${email}.`}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#101A16] text-white text-sm font-semibold hover:bg-[#01A369] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pr-10">
                  <h3 className="font-tb text-2xl font-bold text-[#1A2420]">
                    {mode === 'contact'
                      ? 'Talk to us'
                      : mode === 'login'
                      ? 'Log in'
                      : "Get started — it's free"}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1A2420]/70 leading-relaxed">
                    {mode === 'contact'
                      ? "Questions, feedback, or help getting set up — we'd love to hear from you."
                      : mode === 'login'
                      ? 'Sign in to your DineInMenu dashboard.'
                      : 'Create your free account and publish your first digital menu today.'}
                  </p>
                </div>

                {mode === 'contact' && (
                  <>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#1A2420]">Your name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#ECF4F0]/70 border border-[#1A2420]/10 text-sm text-[#1A2420] focus:outline-none focus:border-[#01A369]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#1A2420]">Restaurant name</span>
                      <input
                        type="text"
                        value={restaurant}
                        onChange={(e) => setRestaurant(e.target.value)}
                        placeholder="Restaurant name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#ECF4F0]/70 border border-[#1A2420]/10 text-sm text-[#1A2420] focus:outline-none focus:border-[#01A369]"
                      />
                    </label>
                  </>
                )}

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#1A2420]">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@restaurant.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#ECF4F0]/70 border border-[#1A2420]/10 text-sm text-[#1A2420] focus:outline-none focus:border-[#01A369]"
                  />
                </label>

                {mode === 'login' && (
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-[#1A2420]">Password</span>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#ECF4F0]/70 border border-[#1A2420]/10 text-sm text-[#1A2420] focus:outline-none focus:border-[#01A369]"
                    />
                  </label>
                )}

                {mode === 'contact' && (
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-[#1A2420]">Message</span>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Message"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECF4F0]/70 border border-[#1A2420]/10 text-sm text-[#1A2420] focus:outline-none focus:border-[#01A369] resize-none"
                    />
                  </label>
                )}

                {error && <p className="text-xs font-medium text-[#B91C1C]">{error}</p>}

                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {mode === 'contact'
                      ? 'Send message'
                      : mode === 'login'
                      ? 'Log in'
                      : 'Start free'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DineInMenuLanding() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const selectedFeature = FEATURE_PILLARS[activeFeatureIdx];

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#1A2420] flex flex-col overflow-x-clip">
      {/* Sticky Single-Row 3-Zone Header (Consistent md: 768px breakpoint across all zones) */}
      <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#1A2420]/8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            aria-label="DineInMenu home"
          >
            <DineMenuIconMark size={24} />
            <span className="font-tb text-[18px] sm:text-[19px] tracking-[-0.02em] leading-none text-[#1A2420]">
              <span className="font-medium">DineIn</span>
              <span className="font-bold text-[#01A369]">Menu</span>
            </span>
          </a>

          {/* Zone 2: Exact 4 Navigation Links (Desktop md+) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Main navigation">
            <a
              href="#features"
              className="text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
            >
              How it works
            </a>
            <button
              type="button"
              onClick={() => setModalMode('contact')}
              className="text-sm font-medium text-[#1A2420]/70 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Language, Log in, Get started (Desktop md+) + Mobile Hamburger (< md) */}
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'EN' ? 'AR' : 'EN'))}
              aria-label="Language"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#1A2420]/75 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              <span>{lang}</span>
            </button>

            <button
              type="button"
              onClick={() => setModalMode('login')}
              className="hidden md:inline-flex items-center text-sm font-medium text-[#1A2420]/75 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => setModalMode('register')}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get started
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-11 h-11 rounded-full bg-[#ECF4F0] text-[#1A2420] flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer (< md) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white border-t border-[#1A2420]/8 px-4 sm:px-6 py-4 flex flex-col shadow-lg"
            >
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#1A2420] border-b border-[#1A2420]/8"
              >
                Features
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#1A2420] border-b border-[#1A2420]/8"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#1A2420] border-b border-[#1A2420]/8"
              >
                How it works
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalMode('contact');
                }}
                className="min-h-[44px] flex items-center text-left text-base font-medium text-[#1A2420] border-b border-[#1A2420]/8 cursor-pointer"
              >
                Contact
              </button>
              <div className="pt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLang((prev) => (prev === 'EN' ? 'AR' : 'EN'))}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-[#ECF4F0] text-sm font-medium text-[#1A2420] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Languages className="w-4 h-4" />
                  <span>{lang}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setModalMode('login');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-[#1A2420]/15 text-sm font-medium text-[#1A2420] cursor-pointer"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setModalMode('register');
                  }}
                  className="min-h-[44px] flex-1 min-w-[130px] px-5 py-2 rounded-full bg-[#101A16] text-white text-sm font-semibold cursor-pointer"
                >
                  Get started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* 1. Asymmetric Editorial Hero + Bistro Card + 3 Original Metrics */}
        <section className="pt-8 sm:pt-14 lg:pt-20 pb-12 sm:pb-20 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7 space-y-5 sm:space-y-6"
              >
                <p className="text-sm font-semibold text-[#017A4F]">
                  New — guest online ordering is live
                </p>

                <h1 className="font-tb text-[2.25rem] sm:text-[3.5rem] lg:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.05] text-[#1A2420] text-balance">
                  Your restaurant, <span className="text-[#01A369]">on every table</span>
                </h1>

                <p className="text-[15px] sm:text-lg text-[#1A2420]/70 leading-relaxed max-w-[36rem]">
                  DineInMenu turns your menu into a digital experience. Guests scan a QR code to
                  browse, order and pay from their phone — and you get powerful insights to grow.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setModalMode('register')}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Start free</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#how-it-works"
                    className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#1A2420]/15 hover:border-[#01A369] text-sm font-semibold text-[#1A2420] transition-colors"
                  >
                    See how it works
                  </a>
                </div>

                <p className="text-xs font-medium text-[#1A2420]/55 pt-1">
                  Trusted by independent restaurants, cafés and chains
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <BistroMenuCard />
              </motion.div>
            </div>

            {/* 3 Core Original Metrics Strip */}
            <div className="mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-[#1A2420]/10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-10">
              {[
                { value: '3 min', label: 'to your first live menu' },
                { value: '0', label: 'app download required' },
                { value: '24/7', label: 'menu always updated' },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="flex sm:block items-baseline justify-between gap-4 pb-3 sm:pb-0 border-b sm:border-b-0 border-[#1A2420]/8 last:border-b-0 last:pb-0"
                >
                  <div className="font-tb text-2xl sm:text-4xl font-bold text-[#01A369] tabular-nums shrink-0">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-[#1A2420]/70 text-right sm:text-left">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Features Section: Strictly the 4 Requested Features */}
        <section
          id="features"
          className="scroll-mt-20 py-14 sm:py-24 px-4 sm:px-6 bg-[#ECF4F0]/60 border-y border-[#1A2420]/8"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-[40rem] space-y-2.5 sm:space-y-3 mb-8 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-[#017A4F]">
                Everything included
              </p>
              <h2 className="font-tb text-[1.75rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#1A2420] text-balance leading-tight">
                Run your whole restaurant from one dashboard
              </h2>
              <p className="text-[15px] sm:text-base text-[#1A2420]/70 leading-relaxed">
                Stop juggling separate tools. DineInMenu brings your menu, ordering, website and
                insights together.
              </p>
            </div>

            {/* 4-Card Interactive Grid (ONLY QR Menu, Reviews, Corporate Discount Systems, Loyalty Systems) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {FEATURE_PILLARS.map((feat, idx) => {
                const Icon = feat.icon;
                const isActive = activeFeatureIdx === idx;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => setActiveFeatureIdx(idx)}
                    className={`text-left rounded-2xl p-5 sm:p-8 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#101A16] text-white border-[#101A16] shadow-[0_18px_40px_rgba(16,26,22,0.12)]'
                        : 'bg-white text-[#1A2420] border-[#1A2420]/10 hover:border-[#01A369]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#6FE6AF] text-[#101A16]'
                              : 'bg-[#ECF4F0] text-[#01A369]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isActive ? 'text-[#6FE6AF]' : 'text-[#1A2420]/45'
                          }`}
                        >
                          {feat.number}
                        </span>
                      </div>
                    </div>

                    <p
                      className={`text-xs font-medium mb-1 ${
                        isActive ? 'text-white/65' : 'text-[#1A2420]/55'
                      }`}
                    >
                      {feat.subtitle}
                    </p>
                    <h3 className="font-tb text-xl sm:text-2xl font-bold tracking-tight mb-2">
                      {feat.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed mb-4 ${
                        isActive ? 'text-white/80' : 'text-[#1A2420]/70'
                      }`}
                    >
                      {feat.description}
                    </p>
                    <div
                      className={`pt-3.5 border-t text-xs font-medium leading-snug ${
                        isActive
                          ? 'border-white/12 text-[#6FE6AF]'
                          : 'border-[#1A2420]/8 text-[#017A4F]'
                      }`}
                    >
                      {feat.highlight}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Feature Summary Strip */}
            <div className="mt-5 sm:mt-6 rounded-2xl bg-white border border-[#1A2420]/10 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm text-[#1A2420]/80 leading-snug">
                <strong className="font-semibold text-[#1A2420]">{selectedFeature.title}:</strong>{' '}
                {selectedFeature.highlight}
              </div>
              <button
                type="button"
                onClick={() => setModalMode('register')}
                className="min-h-[36px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#01A369] hover:text-[#017A4F] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <span>Start free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Menu Preview + Three Simple Steps (#how-it-works) */}
        <section id="how-it-works" className="scroll-mt-20 py-14 sm:py-24 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto space-y-12 sm:space-y-16">
            {/* Bistro Preview Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <h2 className="font-tb text-[1.75rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#1A2420] text-balance leading-tight">
                  A menu your guests will love
                </h2>
                <p className="text-[15px] sm:text-lg text-[#1A2420]/70 leading-relaxed max-w-[30rem]">
                  Every detail built for the phone — fast loading, gorgeous photography and one-tap
                  ordering.
                </p>
                <a
                  href="#features"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01A369] hover:text-[#017A4F]"
                >
                  <span>Features</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#ECF4F0] p-4 sm:p-8">
                  <BistroMenuCard />
                </div>
              </div>
            </div>

            {/* Online in Three Simple Steps */}
            <div className="pt-10 sm:pt-12 border-t border-[#1A2420]/10">
              <div className="max-w-[36rem] space-y-2 mb-8 sm:mb-10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#017A4F]">
                  How it works
                </p>
                <h3 className="font-tb text-2xl sm:text-3xl font-bold text-[#1A2420]">
                  Online in three simple steps
                </h3>
                <p className="text-sm sm:text-base text-[#1A2420]/70">
                  No designers, no developers, no stress. From signup to a live digital menu in
                  minutes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-white border border-[#1A2420]/10 p-5 sm:p-7 space-y-3"
                  >
                    <span className="inline-flex w-8 h-8 rounded-lg bg-[#ECF4F0] text-[#01A369] font-tb text-sm font-bold items-center justify-center tabular-nums">
                      {item.step}
                    </span>
                    <h4 className="font-tb text-lg font-bold text-[#1A2420]">{item.title}</h4>
                    <p className="text-sm text-[#1A2420]/70 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Pricing Section (Exact Original Sequence: Pricing before Reviews) */}
        <section
          id="pricing"
          className="scroll-mt-20 py-14 sm:py-24 px-4 sm:px-6 bg-[#ECF4F0]/55 border-y border-[#1A2420]/8"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center max-w-[36rem] mx-auto space-y-2.5 sm:space-y-3 mb-10 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-[#017A4F]">Pricing</p>
              <h2 className="font-tb text-[1.75rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#1A2420] text-balance leading-tight">
                Simple pricing that grows with you
              </h2>
              <p className="text-[15px] sm:text-base text-[#1A2420]/70">
                Start free. Upgrade when you need more menus, seats or features.
              </p>
            </div>

            <div className="max-w-[32rem] mx-auto lg:max-w-none grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                    plan.featured
                      ? 'bg-[#101A16] text-white border-[#101A16]'
                      : 'bg-white text-[#1A2420] border-[#1A2420]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-tb text-2xl font-bold">{plan.name}</h3>
                      {'badge' in plan && plan.badge && (
                        <span className="font-caveat text-xl text-[#6FE6AF] shrink-0">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        plan.featured ? 'text-white/70' : 'text-[#1A2420]/65'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              plan.featured ? 'text-[#6FE6AF]' : 'text-[#01A369]'
                            }`}
                          />
                          <span className={plan.featured ? 'text-white/90' : 'text-[#1A2420]/85'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-8 pt-6 border-t ${
                      plan.featured ? 'border-white/15' : 'border-[#1A2420]/10'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-tb text-3xl sm:text-4xl font-bold tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          plan.featured ? 'text-white/65' : 'text-[#1A2420]/60'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalMode(plan.modal)}
                      className={`mt-5 w-full min-h-[46px] py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                        plan.featured
                          ? 'bg-[#6FE6AF] hover:bg-[#01A369] text-[#101A16] hover:text-white'
                          : 'bg-[#ECF4F0] hover:bg-[#101A16] text-[#1A2420] hover:text-white'
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-[#1A2420]/55 leading-relaxed">
              All prices exclude VAT. Billed monthly or annually. Need something custom?{' '}
              <button
                type="button"
                onClick={() => setModalMode('contact')}
                className="underline hover:text-[#01A369] cursor-pointer"
              >
                Contact us
              </button>
            </p>
          </div>
        </section>

        {/* 5. Reviews Section (Verbatim Testimonials from dinemenuapp.com/en) */}
        <section id="reviews" className="scroll-mt-20 py-14 sm:py-24 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center max-w-[32rem] mx-auto mb-10 sm:mb-12 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#017A4F]">Reviews</p>
              <h2 className="font-tb text-[1.75rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#1A2420] text-balance leading-tight">
                Loved by restaurant owners
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {ORIGINAL_REVIEWS.map((review) => (
                <div
                  key={review.author}
                  className="rounded-2xl bg-white border border-[#1A2420]/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <p className="text-[15px] text-[#1A2420]/85 leading-relaxed">{review.quote}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ECF4F0] text-[#017A4F] font-tb text-sm font-bold flex items-center justify-center shrink-0">
                      {review.initial}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#1A2420]">{review.author}</div>
                      <div className="text-xs text-[#1A2420]/55">{review.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section id="faq" className="scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 border-t border-[#1A2420]/8">
          <div className="max-w-[48rem] mx-auto">
            <h2 className="font-tb text-[1.75rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#1A2420] text-center mb-8 sm:mb-10">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-[#1A2420]/10 border-y border-[#1A2420]/10">
              {ORIGINAL_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-3.5 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left text-[15px] sm:text-lg font-semibold text-[#1A2420] hover:text-[#01A369] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 shrink-0 text-[#01A369]" />
                      ) : (
                        <Plus className="w-4 h-4 shrink-0 text-[#1A2420]/50" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2 pb-1 pr-6 text-sm sm:text-[15px] text-[#1A2420]/70 leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Bottom Dark CTA Banner */}
        <section className="py-10 sm:py-16 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto rounded-2xl sm:rounded-[1.75rem] bg-[#101A16] text-white px-5 sm:px-12 py-12 sm:py-20 text-center">
            <div className="max-w-[38rem] mx-auto space-y-4 sm:space-y-5">
              <h2 className="font-tb text-[1.75rem] sm:text-5xl font-bold tracking-[-0.03em] text-balance leading-tight">
                Ready to put your menu on every table?
              </h2>
              <p className="text-[15px] sm:text-lg text-white/75 leading-relaxed">
                Create your free account and publish your first digital menu today.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode('register')}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#6FE6AF] hover:bg-white text-[#101A16] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Get started — it&apos;s free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1A2420]/10 bg-white pt-10 sm:pt-12 pb-8 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between gap-8 sm:gap-10 pb-8 sm:pb-10">
            <div className="space-y-3 max-w-[20rem]">
              <div className="inline-flex items-center gap-2">
                <DineMenuIconMark size={22} />
                <span className="font-tb text-lg font-bold tracking-tight text-[#1A2420]">
                  DineIn<span className="text-[#01A369]">Menu</span>
                </span>
              </div>
              <p className="text-xs text-[#1A2420]/65 leading-relaxed">
                QR menus, digital ordering and restaurant websites that help you grow revenue —
                all in one platform.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-12 gap-y-7 text-sm">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1A2420]/45">
                  Product
                </div>
                <nav className="flex flex-col gap-2">
                  <a href="#features" className="py-0.5 text-[#1A2420]/75 hover:text-[#01A369]">
                    Features
                  </a>
                  <a href="#pricing" className="py-0.5 text-[#1A2420]/75 hover:text-[#01A369]">
                    Pricing
                  </a>
                  <a href="#how-it-works" className="py-0.5 text-[#1A2420]/75 hover:text-[#01A369]">
                    How it works
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalMode('contact')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Contact
                  </button>
                </nav>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1A2420]/45">
                  Company
                </div>
                <nav className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setModalMode('contact')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('register')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Create account
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('login')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Dashboard
                  </button>
                </nav>
              </div>

              <div className="space-y-2.5 col-span-2 sm:col-span-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1A2420]/45">
                  Legal
                </div>
                <nav className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setModalMode('privacy')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Privacy policy
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('terms')}
                    className="py-0.5 text-left text-[#1A2420]/75 hover:text-[#01A369] cursor-pointer"
                  >
                    Terms of service
                  </button>
                </nav>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1A2420]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 text-xs text-[#1A2420]/55">
            <span>© 2026 DineInMenu. All rights reserved.</span>
            <span>Built for restaurants that want to grow.</span>
          </div>
        </div>
      </footer>

      <DineInMenuModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
