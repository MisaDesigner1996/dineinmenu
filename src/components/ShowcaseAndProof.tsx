import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, Smartphone, Award, Plus, Minus, Star, ShieldCheck, Building2 } from 'lucide-react';
import { ActionPillButton, DineMenuIconMark } from './DineMenuIcons';

const BENEFITS = [
  {
    icon: <QrCode className="w-6 h-6 text-[#01A369]" />,
    title: '3 min to your first live menu.',
    desc: 'Create your account, add your sections and items, and print QR codes for tables, menus, and windows.',
  },
  {
    icon: <Smartphone className="w-6 h-6 text-[#01A369]" />,
    title: '0 app download required.',
    desc: "Your menu opens right in the phone's browser from any QR code — fast loading on every guest device.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#01A369]" />,
    title: '24/7 menu & loyalty control.',
    desc: 'Update prices or availability anytime, collect reviews, and manage corporate discounts and loyalty rewards.',
  },
];

const FAQS = [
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
];

export function ShowcaseAndProof({
  onOpenContact,
  onOpenTrial,
}: {
  onOpenContact: () => void;
  onOpenTrial: () => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedDemoTab, setSelectedDemoTab] = useState<'qr menu' | 'reviews' | 'corporate & loyalty'>('qr menu');

  return (
    <>
      {/* 3-Column Core Metrics / Benefits Row */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white overflow-x-clip">
        <div className="max-w-[980px] mx-auto w-full min-w-0 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="min-w-0 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
                {b.icon}
              </div>
              <h3 className="font-display text-[16px] sm:text-[17px] font-bold tracking-tight text-[#0A0A0A] leading-snug">
                {b.title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-neutral-500 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Bleed Laptop Workspace Showcase matching Option 1 aesthetic */}
      <section className="w-full py-6 sm:py-10 overflow-x-clip">
        <div className="relative w-full bg-gradient-to-b from-[#17231E] via-[#1D2D26] to-[#121A16] py-10 sm:py-24 px-4 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 25%, rgba(1,163,105,0.45), transparent 45%), radial-gradient(circle at 80% 75%, rgba(110,231,183,0.28), transparent 45%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[920px] mx-auto"
          >
            {/* Laptop Screen Frame */}
            <div className="rounded-t-[24px] bg-[#0B0D0C] p-3 sm:p-4 border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              <div className="rounded-[14px] bg-white overflow-hidden">
                {/* Inside Screen Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-b border-neutral-100 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 shrink-0">
                    <DineMenuIconMark size={18} />
                    <span className="font-display text-xs font-bold text-[#0A0A0A]">
                      DineInMenu Dashboard
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar order-3 sm:order-2 w-full sm:w-auto pt-1 sm:pt-0">
                    {(['qr menu', 'reviews', 'corporate & loyalty'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSelectedDemoTab(tab)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors cursor-pointer shrink-0 ${
                          selectedDemoTab === tab
                            ? 'bg-[#01A369] text-white'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={onOpenTrial}
                    className="order-2 sm:order-3 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-[10.5px] font-semibold hover:bg-[#01A369] transition-colors cursor-pointer shrink-0"
                  >
                    Start free
                  </button>
                </div>

                {/* Screen Main Content */}
                <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[300px]">
                  {/* Left Sidebar */}
                  <div className="md:col-span-3 min-w-0 border-b md:border-b-0 md:border-r border-neutral-100 p-3 sm:p-4 bg-[#FCFCFC] space-y-2 md:space-y-3 text-left">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Core Systems
                    </div>
                    <div className="flex overflow-x-auto no-scrollbar gap-1.5 md:block md:space-y-1.5 text-[11px] sm:text-[11.5px] font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoTab('qr menu')}
                        className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 w-auto md:w-full text-left cursor-pointer ${
                          selectedDemoTab === 'qr menu'
                            ? 'bg-[#ECFDF5] text-[#017A4F] font-semibold'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        QR Menu
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDemoTab('reviews')}
                        className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 w-auto md:w-full text-left cursor-pointer ${
                          selectedDemoTab === 'reviews'
                            ? 'bg-[#ECFDF5] text-[#017A4F] font-semibold'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        Reviews
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDemoTab('corporate & loyalty')}
                        className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 w-auto md:w-full text-left cursor-pointer ${
                          selectedDemoTab === 'corporate & loyalty'
                            ? 'bg-[#ECFDF5] text-[#017A4F] font-semibold'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        Corporate Discounts
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDemoTab('corporate & loyalty')}
                        className="px-2.5 py-1.5 text-neutral-600 whitespace-nowrap shrink-0 w-auto md:w-full text-left hover:bg-neutral-100 rounded-lg cursor-pointer"
                      >
                        Loyalty Systems
                      </button>
                    </div>
                  </div>

                  {/* Center Editorial Canvas */}
                  <div className="md:col-span-9 min-w-0 p-5 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white via-[#F7FCFA] to-[#ECFDF5]">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-semibold text-[#01A369] mb-1">
                          {selectedDemoTab === 'qr menu' && 'QR Menu · Print-ready codes & instant edits'}
                          {selectedDemoTab === 'reviews' && 'Reviews · Collect & display guest feedback'}
                          {selectedDemoTab === 'corporate & loyalty' &&
                            'Corporate Discount & Loyalty Systems'}
                        </div>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08]">
                          A menu your guests
                          <br />
                          will love
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-left">
                        <div className="p-3 rounded-xl bg-white border border-black/6 shadow-2xs">
                          <div className="text-[10px] text-neutral-500">First Live Menu</div>
                          <div className="font-display text-xl font-bold text-[#01A369] tabular-nums">
                            3 min
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-black/6 shadow-2xs">
                          <div className="text-[10px] text-neutral-500">App Download</div>
                          <div className="font-display text-xl font-bold text-[#0A0A0A] tabular-nums">
                            0
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                      {[
                        { label: 'Pasta', val: 'BHD 6.5' },
                        { label: 'Grilled Chicken', val: 'BHD 8.9' },
                        { label: 'Fresh Salad', val: 'BHD 4.2' },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white/90 border border-black/5 px-3.5 py-2.5 flex items-center justify-between sm:block"
                        >
                          <div className="text-[10px] text-neutral-500">{m.label}</div>
                          <div className="font-display text-sm font-bold text-[#01A369] tabular-nums mt-0.5">
                            {m.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base Lip */}
            <div className="mx-auto w-full sm:w-[104%] sm:-ml-[2%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-[#D4D8D6] to-[#9CA3AF] shadow-lg flex items-center justify-center">
              <div className="w-20 sm:w-24 h-1 rounded-full bg-black/20" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Authentic Social Proof Block */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px] mx-auto text-center"
        >
          {/* Owner Portrait Cluster matching authentic dinemenuapp.com/en reviews */}
          <div className="flex items-center justify-center -space-x-2.5 mb-5 sm:mb-6">
            {[
              { src: '/src/assets/images/gulf_client_noora_1795865592561.jpg', label: 'Aisha Al-Sayed' },
              { src: '/src/assets/images/gulf_client_khalid_1795865592404.jpg', label: 'Jassim Noor' },
              { src: '/src/assets/images/gulf_client_fatima_1795865593720.jpg', label: 'Mariam Khalid' },
            ].map((a) => (
              <img
                key={a.label}
                src={a.src}
                alt={a.label}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover object-top shadow-xs bg-[#ECFDF5]"
              />
            ))}
          </div>

          <h2 className="font-display text-[26px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] text-balance">
            Trusted by independent restaurants, cafés and chains.
          </h2>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 text-[15px] text-[#0A0A0A]">
            <div className="flex items-center gap-0.5" aria-label="5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="w-5 h-5 rounded-[3px] bg-[#01A369] text-white flex items-center justify-center"
                >
                  <Star className="w-3.5 h-3.5 fill-white" />
                </span>
              ))}
            </div>
            <span className="text-xs font-medium text-neutral-600">
              Loved by restaurant owners across cafés, restaurants, and bistros
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
              <QrCode className="w-4 h-4 text-[#01A369]" />
              QR Menu
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
              <ShieldCheck className="w-4 h-4 text-[#01A369]" />
              Reviews
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
              <Building2 className="w-4 h-4 text-[#01A369]" />
              Corporate Discounts &amp; Loyalty
            </span>
          </div>
        </motion.div>
      </section>

      {/* 2-Column FAQ Section — Exact 4 Questions from dinemenuapp.com/en */}
      <section id="faq" className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
        <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Left Support Column (appears below FAQ list on mobile, left on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0 space-y-4 sm:space-y-5 order-2 lg:order-1"
          >
            <p className="text-[14px] sm:text-[14.5px] font-medium text-[#0A0A0A] leading-relaxed max-w-[280px]">
              Questions, feedback, or help getting set up — we&apos;d love to hear from you.
            </p>
            <ActionPillButton label="Contact" variant="black" onClick={onOpenContact} />
          </motion.div>

          {/* Right Accordion Column (appears first on mobile so FAQ heading leads) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 min-w-0 order-1 lg:order-2"
          >
            <h2 className="font-display text-[26px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A] mb-5 sm:mb-8 text-balance">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[14.5px] font-medium text-[#0A0A0A] group-hover:text-[#01A369] transition-colors">
                        {item.q}
                      </span>
                      <span className="text-neutral-500 group-hover:text-[#01A369] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-2.5 pr-8 text-[13.5px] text-neutral-600 leading-relaxed"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
