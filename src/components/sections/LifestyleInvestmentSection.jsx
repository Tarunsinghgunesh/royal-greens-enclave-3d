import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Trees,
  Zap,
  Droplets,
  TrendingUp,
  Coins,
  Building,
  Sparkles,
  Calculator,
  Route,
} from 'lucide-react';

const LIFESTYLE_PILLARS = [
  {
    icon: ShieldCheck,
    title: '24×7 Three-Tier Gated Security',
    desc: 'Boom-barrier entry gate, perimeter masonry walls, CCTV surveillance, and manned security cabin.',
  },
  {
    icon: Route,
    title: '40 FT Tree-Lined Avenues',
    desc: 'Wide dark asphalt boulevards with interlocking paver footpaths, concrete curbs, and LED streetlamps.',
  },
  {
    icon: Zap,
    title: '100% Underground Cabling',
    desc: 'Zero overhead wires—concealed power lines, storm-water drainage, and dedicated water lines.',
  },
  {
    icon: Trees,
    title: 'Central Park & Serenity Temple',
    desc: 'Circular paved jogging walkway, water fountain plaza, shaded seating, and peaceful community temple.',
  },
  {
    icon: Droplets,
    title: 'Zero-Waterlogging Engineering',
    desc: 'Scientifically graded road cambers and rainwater harvesting pits engineered for all-season drainage.',
  },
];

const INVESTMENT_PILLARS = [
  {
    icon: TrendingUp,
    title: '18%–24% Projected Annual Appreciation',
    desc: 'Positioned directly along the fast-expanding NH-21 & Ring Road infrastructure growth corridor.',
  },
  {
    icon: Building,
    title: 'High Rental Yield on Flats',
    desc: 'Phase 2 Royal Heights 2 & 3 BHK residences target strong corporate and family rental demand.',
  },
  {
    icon: Coins,
    title: 'Zero Maintenance Overhead on Plots',
    desc: 'Hold clear-title land assets with minimal holding costs while infrastructure values compound.',
  },
  {
    icon: Sparkles,
    title: '100% Freehold Resale Liquidity',
    desc: 'RERA & JDA approved patta registry enables instant transfer and up to 85% bank loan funding.',
  },
];

export default function LifestyleInvestmentSection({ onBookVisitClick }) {
  const [focusTab, setFocusTab] = useState('lifestyle'); // 'lifestyle' | 'invest'
  const [propertyLakhs, setPropertyLakhs] = useState(37.8);
  const [downPaymentPct, setDownPaymentPct] = useState(15);
  const [interestRate, setInterestRate] = useState(8.6);
  const [tenureYears, setTenureYears] = useState(15);
  const [holdingYears, setHoldingYears] = useState(5);
  const [appreciationPct, setAppreciationPct] = useState(21);

  const bannerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const metrics = useMemo(() => {
    const totalInr = propertyLakhs * 100000;
    const downPaymentInr = totalInr * (downPaymentPct / 100);
    const principal = totalInr - downPaymentInr;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const futureValueLakhs =
      propertyLakhs * Math.pow(1 + appreciationPct / 100, holdingYears);
    const gainLakhs = futureValueLakhs - propertyLakhs;

    return {
      loanLakhs: (principal / 100000).toFixed(2),
      emiFormatted: Math.round(emi).toLocaleString('en-IN'),
      futureValueLakhs: futureValueLakhs.toFixed(2),
      gainLakhs: gainLakhs.toFixed(2),
    };
  }, [propertyLakhs, downPaymentPct, interestRate, tenureYears, holdingYears, appreciationPct]);

  return (
    <section id="lifestyle-roi" className="relative overflow-hidden bg-[#FAF8F5] py-16 sm:py-24">
      {/* Parallax Architectural Photography Scrim Banner */}
      <div
        ref={bannerRef}
        className="relative mx-auto mb-16 max-w-7xl overflow-hidden rounded-3xl bg-[#111315] shadow-2xl"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute -inset-y-12 inset-x-0 bg-cover bg-center opacity-45"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt="Luxury modern architectural villa facade"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#111315]/95 via-[#111315]/80 to-[#1B4332]/75" />

        <div className="relative z-10 grid items-center gap-8 px-6 py-12 sm:px-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8860B]/40 bg-[#B8860B]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#E6C567]">
              Architectural Dual Advantage
            </span>
            <h2 className="font-heading mt-4 text-3xl font-semibold text-[#FAF8F5] sm:text-5xl">
              Why Live Here vs.{' '}
              <span className="italic text-[#D4AF37]">Why Invest Here</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
              Engineered equally for multi-generational serenity and disciplined capital
              appreciation. Toggle below to compare everyday living standards with
              long-term asset returns.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => setFocusTab('lifestyle')}
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                focusTab === 'lifestyle'
                  ? 'bg-[#FAF8F5] text-[#111315] shadow-lg'
                  : 'border border-white/25 bg-white/5 text-[#FAF8F5] hover:bg-white/10'
              }`}
            >
              Self-Living Lifestyle
            </button>
            <button
              type="button"
              onClick={() => setFocusTab('invest')}
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                focusTab === 'invest'
                  ? 'bg-[#D4AF37] text-[#111315] shadow-lg'
                  : 'border border-white/25 bg-white/5 text-[#FAF8F5] hover:bg-white/10'
              }`}
            >
              Future Investment &amp; ROI
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Showcase: Left Lifestyle/Investment Cards | Right Interactive ROI & EMI Calculator */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left 6 cols: Interactive Lifestyle vs Investment Pillars */}
          <motion.div
            key={focusTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="font-heading text-2xl font-bold text-[#111315] sm:text-3xl">
                {focusTab === 'lifestyle'
                  ? 'Self-Living Lifestyle Privileges'
                  : 'Future Investment & Wealth Growth'}
              </h3>
              <span className="rounded-full bg-[#1B4332]/10 px-3 py-1 text-xs font-bold text-[#1B4332]">
                {focusTab === 'lifestyle' ? '5 Core Amenities' : '18%–24% CAGR'}
              </span>
            </div>

            <div className="grid gap-3.5">
              {(focusTab === 'lifestyle' ? LIFESTYLE_PILLARS : INVESTMENT_PILLARS).map(
                (item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="flex items-start gap-4 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm transition hover:border-[#B8860B]/50 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111315] text-[#D4AF37]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#111315] sm:text-base">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </motion.div>

          {/* Right 6 cols: Interactive Plot/Flat ROI & Home Loan EMI Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-stone-200 bg-[#111315] p-6 text-[#FAF8F5] shadow-2xl sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B8860B]/20 text-[#D4AF37]">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    Interactive Wealth Planner
                  </p>
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    Plot / Flat ROI &amp; Home Loan EMI
                  </h3>
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-stone-300">Property Value</span>
                  <span className="text-[#D4AF37]">₹ {propertyLakhs.toFixed(1)} Lakhs</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={120}
                  step={0.5}
                  value={propertyLakhs}
                  onChange={(e) => setPropertyLakhs(Number(e.target.value))}
                  className="mt-2 h-1.5 w-full cursor-pointer accent-[#D4AF37]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">Down Payment</span>
                    <span className="text-emerald-400">{downPaymentPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={50}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-emerald-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">Bank Interest Rate</span>
                    <span className="text-emerald-400">{interestRate.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={8.0}
                    max={10.5}
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-emerald-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">Loan Tenure</span>
                    <span className="text-stone-100">{tenureYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={25}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#D4AF37]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">Holding Period ({appreciationPct}%/yr)</span>
                    <span className="text-[#D4AF37]">{holdingYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={holdingYears}
                    onChange={(e) => setHoldingYears(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-400">
                <span>Projected Appreciation Rate:</span>
                <div className="flex gap-1.5">
                  {[18, 21, 24].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setAppreciationPct(rate)}
                      className={`rounded-full px-2.5 py-0.5 font-semibold transition ${
                        appreciationPct === rate
                          ? 'bg-[#D4AF37] text-[#111315]'
                          : 'bg-white/10 text-stone-300 hover:bg-white/20'
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Output Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <div className="rounded-2xl bg-white/5 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Monthly Home Loan EMI
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-[#FAF8F5]">
                  ₹ {metrics.emiFormatted}
                </p>
                <p className="text-[11px] text-stone-400">
                  Loan: ₹ {metrics.loanLakhs} L ({100 - downPaymentPct}%)
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-[#1B4332]/40 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Projected Value ({holdingYears} Yrs)
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-emerald-300">
                  ₹ {metrics.futureValueLakhs} L
                </p>
                <p className="text-[11px] font-semibold text-[#D4AF37]">
                  +₹ {metrics.gainLakhs} L Est. Gain
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookVisitClick}
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#B8860B] to-[#D4AF37] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#111315] shadow-lg transition hover:brightness-110"
            >
              Lock Pre-Approved Bank Rate &amp; Schedule Visit
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
