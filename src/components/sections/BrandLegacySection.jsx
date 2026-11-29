import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, Award, Building2, Route, Trees, Quote } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

const LEGACY_MILESTONES = [
  {
    year: '2014',
    title: 'Foundation of Architectural Integrity',
    metric: '100% Clear Title Charter',
    desc: 'Established with a singular civil-engineering mandate: deliver fully demarcated, litigation-free townships before accepting public bookings.',
    icon: Award,
  },
  {
    year: '2018',
    title: 'First JDA & RERA Integrated Township',
    metric: '40 FT BT Avenues',
    desc: 'Completed Royal Meadows Estate ahead of schedule with underground cabling, storm-water drainage, and tree-lined boulevards.',
    icon: Route,
  },
  {
    year: '2022',
    title: '1,200+ Handovers & Institutional APF',
    metric: '5+ National Banks Approved',
    desc: 'Crossed 1,200 happy families with pre-approved project finance from SBI, HDFC, ICICI, Bank of Baroda, and LIC HFL.',
    icon: Building2,
  },
  {
    year: '2026',
    title: 'Royal Greens Enclave & Royal Heights',
    metric: 'Plots 1–32 + Sky Towers',
    desc: 'Flagship twin-phase estate uniting serene plotted living with modern 2 & 3 BHK sky residences around Central Park.',
    icon: Trees,
  },
];

export default function BrandLegacySection() {
  const founder = PROJECT_CONFIG.team[0];

  return (
    <section id="legacy" className="relative bg-[#F7F5F0] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Sticky Left Founder's Vision & Legal Credentials */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-white/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#090D16] backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                Founder&apos;s Vision &amp; Legal Clarity
              </span>

              <h2 className="font-heading mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[#090D16] sm:text-5xl">
                Twelve Years of{' '}
                <span className="italic text-[#B8860B]">Uncompromising Craft</span>
              </h2>
            </div>

            {/* Founder's Spotlight Glass Card */}
            <div className="glass-pearl spotlight-card rounded-3xl p-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-[#D4AF37]"
                />
                <div>
                  <p className="font-heading text-xl font-bold text-[#090D16]">
                    {founder.name}
                  </p>
                  <p className="text-xs font-semibold text-[#10B981]">
                    {founder.designation} • {founder.experience}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  &ldquo;When a family invests their life savings in land or a residence,
                  they deserve wide roads already laid, underground power already live,
                  and a 100% clear freehold title from day one.&rdquo;
                </p>
              </div>
            </div>

            {/* Glassmorphic Credentials Panel */}
            <div className="glass-light rounded-3xl p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Verified Statutory Credentials
              </p>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-slate-700 sm:text-sm">
                {[
                  `RERA Registration: ${PROJECT_CONFIG.reraNumber}`,
                  '100% Freehold Clear Title & Instant Patta Registry',
                  'Up to 85% Bank Finance Approved (SBI, HDFC, ICICI)',
                  'Zero-Deviation Vastu Demarcation & Underground Utilities',
                ].map((cred) => (
                  <li key={cred} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Smooth-Gliding Right-Side Glassmorphic Milestone Cards */}
          <div className="space-y-5 lg:col-span-7">
            {LEGACY_MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.year}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="glass-light spotlight-card group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#090D16] text-[#D4AF37] shadow-md transition group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-heading text-3xl font-bold text-[#D4AF37]">
                          {item.year}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-[#090D16]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-[11px] font-bold text-[#047857]">
                      {item.metric}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
