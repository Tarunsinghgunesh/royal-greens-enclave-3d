import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Navigation,
  Layers,
  Building2,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

export default function HeroSection({
  onEnterStreetWalk,
  onExplorePlots,
  onExploreTowers,
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#090D16] py-14 text-white sm:py-20"
    >
      {/* Full-Bleed Local Walkthrough Video (/hero-walkthrough.mp4) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          className="h-full w-full object-cover"
        >
          <source src="/hero-walkthrough.mp4" type="video/mp4" />
        </video>

        {/* Dark Obsidian Gradient Overlay for Instant Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090D16]/80 via-[#090D16]/50 to-[#090D16]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090D16]/85 via-[#090D16]/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* RERA & Clear Title Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#090D16]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#D4AF37] backdrop-blur-xl"
          >
            <ShieldCheck className="h-4 w-4 text-[#10B981]" />
            <span>RERA Approved • 100% Clear Freehold Title • 500+ Happy Families</span>
          </motion.div>

          {/* Luxury Display Headline & Slogan */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-heading mt-6 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[74px]"
          >
            Crafted for Generations.{' '}
            <span className="italic text-[#D4AF37]">Engineered for Today.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            {PROJECT_CONFIG.heroSubheadline}
          </motion.p>

          {/* Starting Price & Easy EMI Highlight Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#D4AF37]/50 bg-[#090D16]/80 px-4 py-3 text-xs font-semibold text-white shadow-xl backdrop-blur-xl sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>
              <span className="font-bold text-[#D4AF37]">Plots Starting ₹28.5 L*</span>
              <span className="mx-2 text-white/30">|</span>
              <span>Easy EMI from ₹19,400/mo</span>
              <span className="mx-2 text-white/30">•</span>
              <span className="font-bold text-[#10B981]">85% Bank Loan Approved</span>
            </span>
          </motion.div>

          {/* Frosted-Glass Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onEnterStreetWalk}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-300 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090D16] shadow-xl shadow-[#D4AF37]/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Navigation className="h-4 w-4" />
              <span>Walk 360° Colony</span>
            </button>

            <button
              type="button"
              onClick={onExplorePlots}
              className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/50 bg-[#10B981]/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-xl transition hover:bg-[#10B981] hover:text-white"
            >
              <Layers className="h-4 w-4" />
              <span>Explore Plots 1–32</span>
            </button>

            <button
              type="button"
              onClick={onExploreTowers}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xl transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <Building2 className="h-4 w-4 text-[#D4AF37]" />
              <span>Explore Sky Towers</span>
            </button>
          </motion.div>

          {/* Site Location & RERA ID */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              {PROJECT_CONFIG.siteAddress}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
              RERA Reg: {PROJECT_CONFIG.reraNumber}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
