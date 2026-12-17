/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MotionConfig } from 'motion/react';
import { Menu, X, Languages, QrCode, Smartphone, RefreshCw, Plus, Minus } from 'lucide-react';
import { ActionPillButton, DineMenuIconMark, DineInMenuWordmark } from './components/DineMenuIcons';
import { HeroShowcase } from './components/HeroShowcase';
import { ToolkitSection } from './components/ToolkitSection';
import { CorporateLoyaltySection } from './components/CorporateLoyaltySection';
import { BentoFeaturesSection } from './components/BentoFeaturesSection';
import { ReviewsAndPricingSection } from './components/ReviewsAndPricingSection';
import { ShowcaseAndProof } from './components/ShowcaseAndProof';
import { HappenBoardOption } from './components/HappenBoardOption';
import { TabellaOption } from './components/TabellaOption';
import { Modals, ModalKind } from './components/Modals';

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2' | 'option3'>('option1');
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [promoApplied, setPromoApplied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navLang, setNavLang] = useState<'EN' | 'AR'>('EN');
  const [openFooterMenus, setOpenFooterMenus] = useState<Record<string, boolean>>({
    Product: true,
    Company: false,
    Legal: false,
  });

  const toggleFooterMenu = (section: string) => {
    setOpenFooterMenus((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
    {designOption === 'option3' ? (
      <TabellaOption
        onSwitchDesign={(opt) => {
          setDesignOption(opt);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    ) : designOption === 'option2' ? (
      <>
        <HappenBoardOption
          onOpenModal={(m) => setActiveModal(m)}
          onSwitchDesign={(opt) => {
            setDesignOption(opt);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        <Modals
          activeModal={activeModal}
          promoApplied={promoApplied}
          onTogglePromo={() => setPromoApplied((p) => !p)}
          onClose={() => setActiveModal(null)}
        />
      </>
    ) : (
    <div className="min-h-screen bg-white text-[#0A0A0A] flex flex-col overflow-x-clip">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#0A0A0A] text-white px-3 sm:px-4 py-2 text-[11px] sm:text-[12px] font-medium">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 bg-white/10 rounded px-1 py-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setDesignOption('option1')}
              className="px-2 py-0.5 rounded bg-[#01A369] text-white text-[10px] font-bold cursor-pointer"
            >
              Option 1
            </button>
            <button
              type="button"
              onClick={() => {
                setDesignOption('option2');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-0.5 rounded text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors"
            >
              Option 2
            </button>
            <button
              type="button"
              onClick={() => {
                setDesignOption('option3');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-0.5 rounded text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors"
            >
              Option 3
            </button>
          </div>
          <button
            type="button"
            onClick={() => setActiveModal('pricing')}
            className="hover:underline underline-offset-4 cursor-pointer text-center sm:mx-auto leading-snug"
          >
            <span className="text-[#6EE7B7] font-semibold">New</span>
            <span> — guest online ordering is live · </span>
            <span className="font-semibold underline underline-offset-2">Start free</span>
          </button>
        </div>
      </div>

      {/* Hero Section with Floating Nav + Luminous Mint Backdrop */}
      <section className="relative overflow-hidden pb-10 sm:pb-24">
        <div className="absolute inset-x-0 top-0 h-[560px] sm:h-[820px] hero-mint-gradient overflow-hidden pointer-events-none">
          <div className="absolute -left-48 top-12 sm:top-20 w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full bg-white/25" />
          <div className="absolute -right-48 top-12 sm:top-16 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px] rounded-full bg-white/25" />
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-44 w-[900px] h-[420px] rounded-full bg-white/20" />
        </div>

        {/* Floating Pill Navbar */}
        <header className="relative z-30 pt-3.5 sm:pt-5 px-3 sm:px-4">
          <div className="mx-auto max-w-[800px] rounded-full bg-white/95 backdrop-blur-md border border-black/8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-5">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#"
              className="whitespace-nowrap shrink-0 focus-visible:outline-none"
              aria-label="DineInMenu home"
            >
              <DineInMenuWordmark />
            </a>

            {/* Zone 2: Exact 4 Nav Links from dinemenuapp.com/en */}
            <nav className="hidden md:flex items-center gap-5 text-[13px] font-medium text-neutral-700">
              <a
                href="#features"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                How it works
              </a>
              <button
                type="button"
                onClick={() => setActiveModal('contact')}
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Zone 3: Language + Log in + Get started */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setNavLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
                aria-label="Language"
                className="hidden sm:inline-flex items-center gap-1 text-[12px] font-medium text-neutral-700 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{navLang}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('login')}
                className="hidden sm:inline-flex text-[12px] font-medium text-neutral-700 hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('pricing')}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0A0A0A] hover:bg-[#01A369] text-white text-[11px] sm:text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get started
              </button>
              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#0A0A0A] cursor-pointer transition-colors"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden mx-auto max-w-[800px] mt-2 rounded-2xl bg-white border border-black/8 shadow-xl p-4 flex flex-col divide-y divide-neutral-100 text-[14px] font-semibold"
              >
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-[#0A0A0A] hover:text-[#01A369]"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-[#0A0A0A] hover:text-[#01A369]"
                >
                  Pricing
                </a>
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-[#0A0A0A] hover:text-[#01A369]"
                >
                  How it works
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveModal('contact');
                  }}
                  className="py-2.5 text-left text-[#0A0A0A] hover:text-[#01A369] cursor-pointer"
                >
                  Contact
                </button>
                <div className="pt-3 mt-1 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setNavLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
                    className="px-3 py-2 rounded-full border border-neutral-200 text-xs font-semibold text-[#0A0A0A] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Languages className="w-3.5 h-3.5" />
                    <span>{navLang}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveModal('login');
                    }}
                    className="px-4 py-2 rounded-full border border-neutral-200 text-xs font-semibold text-[#0A0A0A] cursor-pointer"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveModal('pricing');
                    }}
                    className="flex-1 py-2 rounded-full bg-[#01A369] text-white text-xs font-semibold cursor-pointer"
                  >
                    Get started
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Hero Text Stack — Exact dinemenuapp.com/en Copy inside Option 1 Visual Design */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[820px] mx-auto px-4 pt-7 sm:pt-14 text-center"
        >
          <div className="mb-3.5 sm:mb-5 flex justify-center">
            <DineMenuIconMark variant="dark-badge" />
          </div>

          <h1 className="font-display text-[34px] sm:text-[64px] md:text-[74px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#0A0A0A] text-balance">
            Your restaurant, on every table
          </h1>

          <p className="mt-3.5 sm:mt-5 text-[14px] sm:text-[17px] font-medium text-[#0A0A0A]/85 max-w-[540px] mx-auto leading-relaxed">
            DineInMenu turns your menu into a digital experience. Guests scan a QR code to browse, order and pay from their phone — and you get powerful insights to grow.
          </p>

          <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
            <ActionPillButton
              label="Start free"
              variant="white"
              onClick={() => setActiveModal('pricing')}
            />
            <a
              href="#how-it-works"
              className="px-4 py-2 rounded-full text-[13px] font-semibold text-[#0A0A0A] hover:text-[#017A4F] transition-colors"
            >
              See how it works →
            </a>
          </div>

          <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-[11.5px] font-medium text-[#0A0A0A]/70">
            Trusted by independent restaurants, cafés and chains
          </p>
        </motion.div>

        {/* Overlapping Interactive Hero Showcase Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mt-7 sm:mt-14"
        >
          <HeroShowcase onOpenTrial={() => setActiveModal('pricing')} />
        </motion.div>
      </section>

      {/* Authentic DineInMenu 3 Key Metrics Strip */}
      <section className="py-8 px-4 border-b border-neutral-100 bg-white overflow-x-clip">
        <div className="max-w-[1040px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <span className="text-[12px] font-medium text-neutral-500 shrink-0 text-center lg:text-left">
            Trusted by independent restaurants, cafés and chains
          </span>
          <div className="w-full lg:w-auto grid grid-cols-3 gap-3 sm:gap-10 text-center lg:text-left">
            <div>
              <div className="font-display text-xl sm:text-3xl font-extrabold text-[#01A369] tabular-nums">
                3 min
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-neutral-500 mt-0.5">to your first live menu</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-3xl font-extrabold text-[#01A369] tabular-nums">
                0
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-neutral-500 mt-0.5">app download required</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-3xl font-extrabold text-[#01A369] tabular-nums">
                24/7
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-neutral-500 mt-0.5">menu always updated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections — Strictly QR Menu, Reviews, Corporate Discount Systems & Loyalty Systems */}
      <main className="flex-1">
        <ToolkitSection onOpenFeatures={() => setActiveModal('features')} />
        <CorporateLoyaltySection onOpenTrial={() => setActiveModal('pricing')} />
        <BentoFeaturesSection onBrowseAll={() => setActiveModal('features')} />
        <ReviewsAndPricingSection
          onSelectPlan={() => setActiveModal('pricing')}
          onOpenContact={() => setActiveModal('contact')}
        />
        <ShowcaseAndProof
          onOpenContact={() => setActiveModal('contact')}
          onOpenTrial={() => setActiveModal('pricing')}
        />
      </main>

      {/* Bottom Full-Width Mint CTA Banner + Scalloped Circle Edge */}
      <section className="relative overflow-hidden cta-mint-gradient pt-14 pb-24 sm:pt-24 sm:pb-28 px-4 text-center">
        <div className="absolute -left-40 top-10 w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full bg-white/25 pointer-events-none" />
        <div className="absolute -right-40 top-10 w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full bg-white/25 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[660px] mx-auto"
        >
          <div className="mb-4 sm:mb-5 flex justify-center">
            <DineMenuIconMark variant="dark-badge" />
          </div>

          <h2 className="font-display text-[34px] sm:text-[64px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#0A0A0A] text-balance">
            Ready to put your menu on every table?
          </h2>

          <p className="mt-3.5 sm:mt-4 text-[13.5px] sm:text-[15.5px] font-medium text-[#0A0A0A]/80 max-w-[440px] mx-auto">
            Create your free account and publish your first digital menu today.
          </p>

          <div className="mt-5 sm:mt-7 flex justify-center">
            <ActionPillButton
              label="Get started — it's free"
              variant="white"
              onClick={() => setActiveModal('pricing')}
            />
          </div>
        </motion.div>

        {/* Scalloped 2-Row White Circle Divider */}
        <div
          className="absolute inset-x-0 bottom-0 h-[72px] sm:h-[144px] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="w-full h-full flex flex-col justify-end">
            <div className="flex justify-center -mb-4 sm:-mb-7">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={`top-${i}`}
                  className="w-12 h-12 sm:w-24 sm:h-24 rounded-full bg-white/85 shrink-0 mx-0.5"
                />
              ))}
            </div>
            <div className="flex justify-center -mb-6 sm:-mb-10">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={`bot-${i}`}
                  className="w-12 h-12 sm:w-24 sm:h-24 rounded-full bg-white shrink-0 mx-0.5"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer + Mobile +/- Accordion Menus + Giant Brand Lockup */}
      <footer className="bg-white pt-10 sm:pt-16 pb-8 sm:pb-10 px-4 sm:px-6">
        <div className="max-w-[1040px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-16">
            <div className="md:col-span-5 space-y-4">
              <DineInMenuWordmark />
              <p className="font-display text-[15px] sm:text-[16px] font-bold text-[#0A0A0A] max-w-[300px] leading-snug">
                QR menus, guest reviews, corporate discounts and loyalty systems that help you grow — all in one platform.
              </p>
            </div>

            <div className="md:col-span-7 space-y-8 sm:space-y-10">
              {/* Mobile +/- Accordions (< sm) + Desktop 3-Column Links (sm+) */}
              <div className="border-t border-neutral-200 sm:border-t-0 sm:grid sm:grid-cols-3 sm:gap-6 text-[13px] sm:text-[12.5px]">
                {/* Product */}
                <div className="border-b border-neutral-200 sm:border-b-0 py-3 sm:py-0 sm:space-y-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFooterMenu('Product')}
                    aria-expanded={openFooterMenus.Product}
                    className="sm:hidden w-full flex items-center justify-between text-left font-semibold text-[#0A0A0A] py-0.5 cursor-pointer"
                  >
                    <span>Product</span>
                    {openFooterMenus.Product ? (
                      <Minus className="w-4 h-4 text-[#01A369]" />
                    ) : (
                      <Plus className="w-4 h-4 text-neutral-500" />
                    )}
                  </button>
                  <div className="hidden sm:block text-neutral-400 font-medium">Product</div>
                  <ul
                    className={`${
                      openFooterMenus.Product ? 'block pt-2.5 pb-1' : 'hidden'
                    } sm:block sm:pt-0 sm:pb-0 space-y-2 text-[#0A0A0A] font-medium`}
                  >
                    <li>
                      <a href="#features" className="hover:text-[#01A369] transition-colors">
                        Features
                      </a>
                    </li>
                    <li>
                      <a href="#pricing" className="hover:text-[#01A369] transition-colors">
                        Pricing
                      </a>
                    </li>
                    <li>
                      <a href="#how-it-works" className="hover:text-[#01A369] transition-colors">
                        How it works
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('contact')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Contact
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Company */}
                <div className="border-b border-neutral-200 sm:border-b-0 py-3 sm:py-0 sm:space-y-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFooterMenu('Company')}
                    aria-expanded={openFooterMenus.Company}
                    className="sm:hidden w-full flex items-center justify-between text-left font-semibold text-[#0A0A0A] py-0.5 cursor-pointer"
                  >
                    <span>Company</span>
                    {openFooterMenus.Company ? (
                      <Minus className="w-4 h-4 text-[#01A369]" />
                    ) : (
                      <Plus className="w-4 h-4 text-neutral-500" />
                    )}
                  </button>
                  <div className="hidden sm:block text-neutral-400 font-medium">Company</div>
                  <ul
                    className={`${
                      openFooterMenus.Company ? 'block pt-2.5 pb-1' : 'hidden'
                    } sm:block sm:pt-0 sm:pb-0 space-y-2 text-[#0A0A0A] font-medium`}
                  >
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('contact')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Contact
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('pricing')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Create account
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('login')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Dashboard
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Legal */}
                <div className="border-b border-neutral-200 sm:border-b-0 py-3 sm:py-0 sm:space-y-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFooterMenu('Legal')}
                    aria-expanded={openFooterMenus.Legal}
                    className="sm:hidden w-full flex items-center justify-between text-left font-semibold text-[#0A0A0A] py-0.5 cursor-pointer"
                  >
                    <span>Legal</span>
                    {openFooterMenus.Legal ? (
                      <Minus className="w-4 h-4 text-[#01A369]" />
                    ) : (
                      <Plus className="w-4 h-4 text-neutral-500" />
                    )}
                  </button>
                  <div className="hidden sm:block text-neutral-400 font-medium">Legal</div>
                  <ul
                    className={`${
                      openFooterMenus.Legal ? 'block pt-2.5 pb-1' : 'hidden'
                    } sm:block sm:pt-0 sm:pb-0 space-y-2 text-[#0A0A0A] font-medium`}
                  >
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('privacy')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Privacy policy
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('terms')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Terms of service
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Authentic Platform Highlights */}
              <div>
                <div className="text-[11px] text-neutral-400 mb-3">
                  Built for restaurants that want to grow
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11.5px] font-bold text-[#0A0A0A]">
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
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Giant Brand Lockup + Copyright Bar */}
          <div className="pt-6 sm:pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-6">
              <div className="sm:hidden">
                <DineMenuIconMark size={44} />
              </div>
              <div className="hidden sm:block">
                <DineMenuIconMark size={64} />
              </div>
              <div className="font-display text-[34px] sm:text-[68px] font-normal tracking-[-0.04em] leading-none text-[#0A0A0A] select-none">
                <span className="font-semibold">DineIn</span>
                <span className="font-extrabold text-[#01A369]">Menu</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-neutral-500 pb-1">
              <span>© 2026 DineInMenu. All rights reserved.</span>
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="hover:text-[#0A0A0A] cursor-pointer"
              >
                Privacy policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="hover:text-[#0A0A0A] cursor-pointer"
              >
                Terms of service
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="font-semibold text-[#0A0A0A] hover:text-[#01A369] uppercase tracking-wider cursor-pointer"
              >
                BACK TO TOP
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals (Pricing, Features, Contact, Login, Privacy, Terms) */}
      <Modals
        activeModal={activeModal}
        promoApplied={promoApplied}
        onTogglePromo={() => setPromoApplied((p) => !p)}
        onClose={() => setActiveModal(null)}
      />
    </div>
    )}
    </MotionConfig>
  );
}
