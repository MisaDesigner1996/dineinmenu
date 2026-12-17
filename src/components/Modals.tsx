import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Search } from 'lucide-react';
import { DineInMenuWordmark } from './DineMenuIcons';

export type ModalKind = 'pricing' | 'features' | 'contact' | 'login' | 'privacy' | 'terms' | null;

const PLANS = [
  {
    name: 'Starter',
    priceBhd: '0 BHD',
    period: '/ Monthly',
    desc: 'For a single menu getting started with QR.',
    bullets: [
      'QR Menu',
      'Unlimited QR scans',
      'Guest reviews',
      'Community support',
    ],
  },
  {
    name: 'Growth',
    priceBhd: '12.9 BHD',
    period: '/ Monthly',
    popular: true,
    desc: 'For growing restaurants that want ordering and loyalty.',
    bullets: [
      'Up to 5 QR Menus',
      'Reviews & guest feedback',
      'Loyalty Systems',
      'Priority email support',
    ],
  },
  {
    name: 'Pro',
    priceBhd: '29.9 BHD',
    period: '/ Monthly',
    desc: 'For multi-outlet restaurants, corporate perks and teams.',
    bullets: [
      'Unlimited QR Menus',
      'Reviews & owner insights',
      'Corporate Discount Systems',
      'Loyalty Systems & dedicated support',
    ],
  },
];

const ALL_FEATURES = [
  {
    cat: 'QR Menu',
    title: 'Mobile-First QR Menus',
    desc: "Beautiful menus guests open in seconds right in their phone's browser from any QR code.",
  },
  {
    cat: 'QR Menu',
    title: 'Print-Ready QR Codes',
    desc: 'Print-ready QR codes to place on tables, menus and windows.',
  },
  {
    cat: 'QR Menu',
    title: 'Instant Dashboard Edits',
    desc: 'Edit sections, items, prices and availability anytime — changes appear 24/7 immediately.',
  },
  {
    cat: 'Reviews',
    title: 'Guest Review Collection',
    desc: 'Capture direct table feedback and verified ratings while guests are dining.',
  },
  {
    cat: 'Reviews',
    title: 'Owner & Venue Insights',
    desc: 'Turn real customer feedback into trusted social proof for your restaurant.',
  },
  {
    cat: 'Corporate Discount Systems',
    title: 'Corporate Partner Rates',
    desc: 'Offer structured corporate discounts to local companies and partner employees.',
  },
  {
    cat: 'Corporate Discount Systems',
    title: 'Shareable Corporate Links',
    desc: 'Manage corporate dining promotions and track redemptions from one dashboard.',
  },
  {
    cat: 'Loyalty Systems',
    title: 'Visit Stamps & Regular Perks',
    desc: 'Reward repeat guests and turn first-time QR scans into loyal regulars.',
  },
];

export function Modals({
  activeModal,
  onClose,
}: {
  activeModal: ModalKind;
  promoApplied?: boolean;
  onTogglePromo?: () => void;
  onClose: () => void;
}) {
  const [selectedPlan, setSelectedPlan] = useState<string>('Growth');
  const [trialEmail, setTrialEmail] = useState('');
  const [venueName, setVenueName] = useState('');
  const [trialSubmitted, setTrialSubmitted] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginSubmitted, setLoginSubmitted] = useState(false);

  const [featureQuery, setFeatureQuery] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const filteredFeatures = ALL_FEATURES.filter(
    (f) =>
      f.title.toLowerCase().includes(featureQuery.toLowerCase()) ||
      f.cat.toLowerCase().includes(featureQuery.toLowerCase()) ||
      f.desc.toLowerCase().includes(featureQuery.toLowerCase())
  );

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialEmail.trim() || !venueName.trim()) return;
    setTrialSubmitted(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || loginPass.trim().length < 4) return;
    setLoginSubmitted(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMsg.trim()) return;
    setContactSent(true);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[920px] my-auto rounded-[24px] bg-white border border-black/10 shadow-[0_32px_90px_rgba(0,0,0,0.22)] p-5 sm:p-8 max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {activeModal === 'pricing' && (
              <div>
                <div className="pr-10 mb-6">
                  <div className="mb-2.5">
                    <DineInMenuWordmark />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                    Simple pricing that grows with you
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    Start free. Upgrade when you need more menus, corporate discounts or loyalty features.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {PLANS.map((plan) => {
                    const isSelected = selectedPlan === plan.name;
                    return (
                      <div
                        key={plan.name}
                        onClick={() => setSelectedPlan(plan.name)}
                        className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#01A369] bg-[#F5FCF9] shadow-sm'
                            : 'border-neutral-200 bg-white hover:border-neutral-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                              {plan.name}
                            </h3>
                            {plan.popular && (
                              <span className="text-[11px] font-semibold text-[#01A369]">
                                Most popular
                              </span>
                            )}
                          </div>
                          <div className="mt-2 flex items-baseline gap-1.5">
                            <span className="font-display text-2xl font-extrabold text-[#0A0A0A] tabular-nums">
                              {plan.priceBhd}
                            </span>
                            <span className="text-xs text-neutral-500">{plan.period}</span>
                          </div>
                          <p className="mt-2 text-xs text-neutral-600 leading-relaxed">{plan.desc}</p>
                          <ul className="mt-4 space-y-2">
                            {plan.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2 text-xs text-neutral-700">
                                <Check className="w-3.5 h-3.5 text-[#01A369] shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {trialSubmitted ? (
                  <div className="rounded-2xl bg-[#ECFDF5] border border-[#01A369]/30 p-5 text-center">
                    <div className="font-display text-lg font-bold text-[#017A4F]">
                      Your {selectedPlan} account for {venueName} is ready
                    </div>
                    <p className="text-xs text-neutral-700 mt-1">
                      Setup instructions have been prepared for {trialEmail}.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleTrialSubmit}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4F5F6]"
                  >
                    <input
                      type="text"
                      required
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder="Restaurant or café name"
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                    />
                    <input
                      type="email"
                      required
                      value={trialEmail}
                      onChange={(e) => setTrialEmail(e.target.value)}
                      placeholder="Work email address"
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#01A369] hover:bg-[#017A4F] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Get started — it&apos;s free
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeModal === 'features' && (
              <div>
                <div className="pr-10 mb-5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                    Core DineInMenu Systems
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    QR Menu, Reviews, Corporate Discount Systems, and Loyalty Systems in one dashboard.
                  </p>
                  <div className="relative mt-4">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={featureQuery}
                      onChange={(e) => setFeatureQuery(e.target.value)}
                      placeholder="Filter (e.g. QR Menu, Reviews, Corporate, Loyalty)..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4F5F6] border border-transparent focus:border-[#01A369] focus:bg-white text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {filteredFeatures.map((feat) => (
                    <div
                      key={feat.title}
                      className="p-4 rounded-2xl bg-[#F7F8F9] border border-black/5"
                    >
                      <div className="text-[11px] font-semibold text-[#01A369] mb-1">
                        {feat.cat}
                      </div>
                      <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                  {filteredFeatures.length === 0 && (
                    <div className="col-span-full py-10 text-center text-sm text-neutral-500">
                      No features match “{featureQuery}”. Try searching QR, Reviews, Corporate, or Loyalty.
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeModal === 'contact' && (
              <div className="max-w-[520px] mx-auto py-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                  Talk to us
                </h2>
                <p className="text-sm text-neutral-600 mt-1 mb-6">
                  Questions, feedback, or help getting set up — we&apos;d love to hear from you.
                </p>
                {contactSent ? (
                  <div className="rounded-2xl bg-[#ECFDF5] border border-[#01A369]/30 p-6 text-center">
                    <div className="font-display text-lg font-bold text-[#017A4F]">
                      Message received
                    </div>
                    <p className="text-sm text-neutral-700 mt-1">
                      We usually reply to {contactEmail} within one business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@restaurant.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        placeholder="Tell us about your restaurant, QR menus, corporate discounts, or loyalty setup..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#0A0A0A] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Send message →
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeModal === 'login' && (
              <div className="max-w-[440px] mx-auto py-2">
                <div className="mb-3">
                  <DineInMenuWordmark />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                  Log in
                </h2>
                <p className="text-sm text-neutral-600 mt-1 mb-6">
                  Sign in to your DineInMenu restaurant dashboard.
                </p>
                {loginSubmitted ? (
                  <div className="rounded-2xl bg-[#ECFDF5] border border-[#01A369]/30 p-6 text-center">
                    <div className="font-display text-lg font-bold text-[#017A4F]">Signed in</div>
                    <p className="text-sm text-neutral-700 mt-1">Welcome back, {loginEmail}.</p>
                  </div>
                ) : (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                        Email address
                      </label>
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@restaurant.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        value={loginPass}
                        onChange={(e) => setLoginPass(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#01A369]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#0A0A0A] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Log in →
                    </button>
                  </form>
                )}
              </div>
            )}

            {(activeModal === 'privacy' || activeModal === 'terms') && (
              <div className="max-w-[560px] mx-auto py-2 space-y-4">
                <p className="text-xs font-medium text-neutral-500">Last updated: Sept 1, 2026</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                  {activeModal === 'privacy' ? 'Privacy policy' : 'Terms of service'}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {activeModal === 'privacy'
                    ? 'This Privacy Policy explains how DineInMenu collects, uses, and protects information when you use our website and services. We never sell your personal data, and guest interactions are used only to operate your restaurant on the platform.'
                    : 'These Terms of Service govern your use of the DineInMenu platform. By creating an account or using the service, you agree to these terms. You retain ownership of the content you upload, and paid plans can be upgraded, downgraded, or canceled at any time.'}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-[#0A0A0A] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
