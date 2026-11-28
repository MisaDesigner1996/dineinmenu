/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Menu, X, Youtube, Instagram, Linkedin, Leaf, ShieldCheck, Zap } from 'lucide-react';
import { ActionPillButton, DineMenuIconMark, DineMenuWordmark } from './components/DineMenuIcons';
import { HeroShowcase } from './components/HeroShowcase';
import { ToolkitSection } from './components/ToolkitSection';
import { AiAssistantSection } from './components/AiAssistantSection';
import { BentoFeaturesSection } from './components/BentoFeaturesSection';
import { VideoTestimonialsSection } from './components/VideoTestimonialsSection';
import { ShowcaseAndProof } from './components/ShowcaseAndProof';
import { HappenBoardOption } from './components/HappenBoardOption';
import { Modals, ModalKind } from './components/Modals';

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2'>('option2');
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [promoApplied, setPromoApplied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openPricingWithPromo = () => {
    setPromoApplied(true);
    setActiveModal('pricing');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
    {designOption === 'option2' ? (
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
    <div className="min-h-screen bg-white text-[#0A0A0A] flex flex-col">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#0A0A0A] text-white px-4 py-2 text-[11.5px] sm:text-[12px] font-medium">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 bg-white/10 rounded px-1 py-0.5">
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
          </div>
          <button
            type="button"
            onClick={openPricingWithPromo}
            className="hover:underline underline-offset-4 cursor-pointer mx-auto"
          >
            Launch offer is live! Get 25% off any annual restaurant plan with code{' '}
            <span className="font-bold tracking-wide text-[#6EE7B7]">DINEMENU25</span>
          </button>
        </div>
      </div>

      {/* Hero Section with Floating Nav + Luminous Mint Backdrop */}
      <section className="relative overflow-hidden pb-16 sm:pb-24">
        {/* Mint Gradient Backdrop covering upper 78% just like Spark Plugin */}
        <div className="absolute inset-x-0 top-0 h-[760px] sm:h-[820px] hero-mint-gradient overflow-hidden pointer-events-none">
          {/* Subtle Giant Geometric Background Arcs matching Spark's pink circles */}
          <div className="absolute -left-48 top-20 w-[520px] h-[520px] rounded-full bg-white/25" />
          <div className="absolute -right-48 top-16 w-[540px] h-[540px] rounded-full bg-white/25" />
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-44 w-[900px] h-[420px] rounded-full bg-white/20" />
        </div>

        {/* Floating Pill Navbar */}
        <header className="relative z-30 pt-5 px-4">
          <div className="mx-auto max-w-[660px] rounded-full bg-white/95 backdrop-blur-md border border-black/8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-4 sm:px-5 py-2 flex items-center justify-between gap-4 sm:gap-8">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#"
              className="whitespace-nowrap shrink-0 focus-visible:outline-none"
              aria-label="DineMenu home"
            >
              <DineMenuWordmark />
            </a>

            {/* Zone 2: 4 Single-Line Nav Links */}
            <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-neutral-700">
              <a
                href="#features"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                How it works
              </a>
              <button
                type="button"
                onClick={() => setActiveModal('pricing')}
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Pricing
              </button>
              <a
                href="#faq"
                className="hover:text-[#01A369] transition-colors whitespace-nowrap shrink-0"
              >
                FAQ
              </a>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveModal('pricing')}
                className="px-4 py-2 rounded-full bg-[#0A0A0A] hover:bg-[#01A369] text-white text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Try it for free
              </button>
              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-[#0A0A0A] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden mx-auto max-w-[660px] mt-2 rounded-2xl bg-white border border-black/8 shadow-lg p-4 flex flex-col gap-3 text-sm font-medium">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#0A0A0A]"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#0A0A0A]"
              >
                How it works
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal('pricing');
                }}
                className="py-1.5 text-left text-[#0A0A0A] cursor-pointer"
              >
                Pricing
              </button>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#0A0A0A]"
              >
                FAQ
              </a>
            </div>
          )}
        </header>

        {/* Hero Text Stack */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[820px] mx-auto px-4 pt-12 sm:pt-14 text-center"
        >
          <div className="mb-5 flex justify-center">
            <DineMenuIconMark variant="dark-badge" />
          </div>

          <h1 className="font-display text-[44px] sm:text-[64px] md:text-[74px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#0A0A0A] text-balance">
            Upgrade what your restaurant menu can do.
          </h1>

          <p className="mt-5 text-[15px] sm:text-[17px] font-medium text-[#0A0A0A]/85 max-w-[490px] mx-auto leading-relaxed">
            Digital dining, without the limits. Design, translate and launch interactive QR, tablet and online menus without printing costs.
          </p>

          <div className="mt-7 flex justify-center">
            <ActionPillButton
              label="Get started for free"
              variant="white"
              onClick={() => setActiveModal('pricing')}
            />
          </div>

          <p className="mt-3 text-[11.5px] font-medium text-[#0A0A0A]/70">
            Full access for 14 days. No credit card.
          </p>
        </motion.div>

        {/* Overlapping Interactive Hero Showcase Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mt-12 sm:mt-14"
        >
          <HeroShowcase onOpenTrial={() => setActiveModal('pricing')} />
        </motion.div>
      </section>

      {/* Trusted Bahrain & GCC Restaurant Logos Strip */}
      <section className="py-8 px-4 border-b border-neutral-100 bg-white">
        <div className="max-w-[1040px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <span className="text-[12px] font-medium text-neutral-500 shrink-0 text-center lg:text-left">
            Trusted across Manama, Muharraq &amp; Saar
          </span>
          <div className="w-full flex overflow-x-auto no-scrollbar items-center gap-8 pb-1 -mx-4 px-4 lg:mx-0 lg:px-0 lg:w-auto lg:flex-wrap lg:justify-center lg:gap-x-10 lg:gap-y-4">
            <img
              src="/assets/logos/villa_mamas.png"
              alt="Villa Mamas Bahrain"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain brightness-0 opacity-80 hover:opacity-100 transition-opacity shrink-0"
            />
            <img
              src="/assets/logos/lumee.png"
              alt="Lumee Street Café Bahrain"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity shrink-0"
            />
            <img
              src="/assets/logos/al_bindaira.png"
              alt="Al Bindaira Café & Restaurant Bahrain"
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity shrink-0"
            />
            <img
              src="/assets/logos/bushido.png"
              alt="Bushido by Buddha-Bar Bahrain"
              referrerPolicy="no-referrer"
              className="h-5 sm:h-5.5 w-auto object-contain brightness-0 opacity-80 hover:opacity-100 transition-opacity shrink-0"
            />
            <img
              src="/assets/logos/mirai.png"
              alt="Mirai Restaurant Bahrain"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain brightness-0 opacity-80 hover:opacity-100 transition-opacity shrink-0"
            />
            <img
              src="/assets/logos/al_ghalia.png"
              alt="Al Ghalia Hospitality Bahrain"
              referrerPolicy="no-referrer"
              className="h-5 sm:h-5.5 w-auto object-contain brightness-0 opacity-75 hover:opacity-100 transition-opacity shrink-0"
            />
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="flex-1">
        <ToolkitSection onOpenFeatures={() => setActiveModal('features')} />
        <AiAssistantSection onOpenTrial={() => setActiveModal('pricing')} />
        <BentoFeaturesSection onBrowseAll={() => setActiveModal('features')} />
        <VideoTestimonialsSection />
        <ShowcaseAndProof
          onOpenContact={() => setActiveModal('contact')}
          onOpenTrial={() => setActiveModal('pricing')}
        />
      </main>

      {/* Bottom Full-Width Mint CTA Banner + Scalloped Circle Edge */}
      <section className="relative overflow-hidden cta-mint-gradient pt-24 pb-24 px-4 text-center">
        {/* Soft Architectural Background Circles */}
        <div className="absolute -left-40 top-10 w-[440px] h-[440px] rounded-full bg-white/25 pointer-events-none" />
        <div className="absolute -right-40 top-10 w-[440px] h-[440px] rounded-full bg-white/25 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[640px] mx-auto"
        >
          <div className="mb-5 flex justify-center">
            <DineMenuIconMark variant="dark-badge" />
          </div>

          <h2 className="font-display text-[50px] sm:text-[72px] font-extrabold tracking-[-0.04em] leading-[0.96] text-[#0A0A0A] text-balance">
            Make every
            <br />
            table yours.
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[15.5px] font-medium text-[#0A0A0A]/80">
            Launch 50+ digital menu tools to lift check size and turn guests into regulars.
          </p>

          <div className="mt-7 flex justify-center">
            <ActionPillButton
              label="Get started for free"
              variant="white"
              onClick={() => setActiveModal('pricing')}
            />
          </div>

          <p className="mt-3 text-[11.5px] font-medium text-[#0A0A0A]/70">
            Full access for 14 days. No credit card.
          </p>
        </motion.div>

        {/* Scalloped 2-Row White Circle Divider (100% Spark Plugin bottom transition) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[120px] sm:h-[144px] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="w-full h-full flex flex-col justify-end">
            <div className="flex justify-center -mb-6 sm:-mb-7">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={`top-${i}`}
                  className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white/85 shrink-0 mx-0.5"
                />
              ))}
            </div>
            <div className="flex justify-center -mb-8 sm:-mb-10">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={`bot-${i}`}
                  className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white shrink-0 mx-0.5"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer + Giant Brand Lockup */}
      <footer className="bg-white pt-16 pb-10 px-4 sm:px-6">
        <div className="max-w-[1040px] mx-auto">
          {/* Upper Footer Links & Commitment */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16">
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-[17px] font-bold text-[#0A0A0A] max-w-[260px] leading-snug">
                The ultimate digital menu platform for restaurants.
              </p>
              <div className="flex items-center gap-3 text-[#0A0A0A]">
                <a
                  href="#features"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-[#01A369] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="#how-it-works"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-[#01A369] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#faq"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-[#01A369] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-7 space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-[12.5px]">
                <div className="space-y-2.5">
                  <div className="text-neutral-400 font-medium">Product</div>
                  <ul className="space-y-2 text-[#0A0A0A] font-medium">
                    <li>
                      <a href="#features" className="hover:text-[#01A369] transition-colors">
                        Features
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
                        onClick={() => setActiveModal('pricing')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Pricing
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="text-neutral-400 font-medium">Connect</div>
                  <ul className="space-y-2 text-[#0A0A0A] font-medium">
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('contact')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Partners
                      </button>
                    </li>
                    <li>
                      <a href="#how-it-works" className="hover:text-[#01A369] transition-colors">
                        POS Integrations
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('contact')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Contact us
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="text-neutral-400 font-medium">Resources</div>
                  <ul className="space-y-2 text-[#0A0A0A] font-medium">
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('features')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Menu Templates
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActiveModal('pricing')}
                        className="hover:text-[#01A369] transition-colors cursor-pointer"
                      >
                        Start Free Trial
                      </button>
                    </li>
                    <li>
                      <a href="#faq" className="hover:text-[#01A369] transition-colors">
                        Help Center
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Hospitality Commitment Badges matching Spark's 3 bottom badges */}
              <div>
                <div className="text-[11px] text-neutral-400 mb-3">
                  DineMenu is built for sustainable, zero-paper hospitality
                </div>
                <div className="flex flex-wrap items-center gap-6 text-[11.5px] font-bold text-[#0A0A0A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Leaf className="w-4 h-4 text-[#01A369]" />
                    Zero Paper Menus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#01A369]" />
                    PCI-DSS Checkout
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#01A369]" />
                    99.9% POS Sync
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Giant Brand Lockup + Copyright Bar */}
          <div className="pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <DineMenuIconMark size={64} />
              <div className="font-display text-[44px] sm:text-[72px] font-normal tracking-[-0.04em] leading-none text-[#01A369] select-none">
                <span>DINE</span>
                <span className="font-extrabold text-[#0A0A0A]">MENU</span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-[11.5px] text-neutral-500 pb-1">
              <span>© 2026 DineMenu</span>
              <button
                type="button"
                onClick={() => setActiveModal('contact')}
                className="hover:text-[#0A0A0A] cursor-pointer"
              >
                Privacy Policy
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

      {/* Interactive Modals (Pricing, All Features, Contact) */}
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
