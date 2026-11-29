import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Trees, Sparkles, ShieldCheck, Route, ArrowRight } from 'lucide-react';

export default function LifestyleFilmStripSection({ onEnterStreetWalk }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);
  const pillOneY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const pillTwoY = useTransform(scrollYProgress, [0, 1], [-25, 35]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#090D16] py-10 sm:py-14"
      aria-label="VIP Gated Living Walkthrough"
    >
      <motion.div
        style={{ scale }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D4AF37]/25 shadow-2xl"
      >
        <div className="relative h-[64vh] min-h-[440px] w-full overflow-hidden">
          <img
            src="/images/after-villa.jpg"
            alt="VIP gated villa boulevard evening lighting"
            className="animate-ken-burns absolute inset-0 h-full w-full object-cover"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/after-villa.jpg"
            className="relative h-full w-full object-cover opacity-75"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-resort-pool-and-palms-42995-large.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/90 via-[#090D16]/35 to-[#090D16]/65" />

          {/* Floating Frosted-Glass Lifestyle Callouts */}
          <motion.div
            style={{ y: pillOneY }}
            className="glass-obsidian absolute left-5 top-8 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#F7F5F0] md:flex"
          >
            <Route className="h-4 w-4 text-[#D4AF37]" />
            <span>40 FT Palm-Lined Main Boulevard</span>
          </motion.div>

          <motion.div
            style={{ y: pillTwoY }}
            className="glass-obsidian absolute right-6 top-12 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#F7F5F0] md:flex"
          >
            <ShieldCheck className="h-4 w-4 text-[#10B981]" />
            <span>24×7 CCTV Surveillance &amp; Gated Access</span>
          </motion.div>

          {/* Bottom Editorial Overlay */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-6 sm:p-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="glass-obsidian inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                <Sparkles className="h-3.5 w-3.5" />
                VIP Sanctuary Experience
              </span>
              <h2 className="font-heading mt-3 text-3xl font-semibold text-[#F7F5F0] sm:text-5xl">
                Walk the Avenue Before{' '}
                <span className="italic text-[#D4AF37]">You Lay a Brick</span>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-200/90 sm:text-sm">
                Step directly onto our eye-level 360° boulevard inside the 3D estate
                below—inspect palm-lined streets, central fountain park, and corner plots
                from human scale.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="glass-obsidian inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-emerald-300">
                <Trees className="h-4 w-4" />
                <span>Landscaped Central Fountain Park</span>
              </div>
              <button
                type="button"
                onClick={onEnterStreetWalk}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090D16] shadow-lg transition hover:brightness-110"
              >
                <span>Launch 360° Street Walk</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
