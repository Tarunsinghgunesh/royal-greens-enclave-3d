import React from 'react';
import {
  ShieldCheck,
  Route,
  Zap,
  Lock,
  Trees,
  Landmark,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'JDA / RERA / UIT Approved',
    desc: '100% clear freehold title with instant registry, patta documentation, and zero legal encumbrance.',
  },
  {
    icon: Route,
    title: '40 FT & 30 FT Wide BT Roads',
    desc: 'Heavy-duty bitumen roads lined with white concrete curbs, paver walkways, and LED street lighting.',
  },
  {
    icon: Zap,
    title: 'Underground Electrification',
    desc: 'Concealed power cabling, storm-water drainage, and dedicated water supply lines to every plot.',
  },
  {
    icon: Lock,
    title: '24×7 Gated Security',
    desc: 'Grand entrance arch with boom barriers, perimeter masonry walls, and round-the-clock CCTV monitoring.',
  },
  {
    icon: Trees,
    title: 'Landscaped Green Parks',
    desc: 'Central park with circular jogging track, water fountain plaza, benches, and dense avenue plantation.',
  },
  {
    icon: Landmark,
    title: 'Leading Bank Loan Approved',
    desc: 'Pre-approved financing up to 80% from SBI, HDFC, ICICI, and Axis Bank with fast-track processing.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Story, Vision & Legal Transparency */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
              <Award className="h-3.5 w-3.5" />
              About The Developer
            </span>

            <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl">
              Engineering Trust Across Every Square Foot
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              For over 12 years,{' '}
              <span className="font-semibold text-slate-900">
                {PROJECT_CONFIG.brandName}
              </span>{' '}
              has transformed emerging urban corridors into thriving, self-sustained
              residential communities. Every township we deliver blends meticulous civil
              engineering with 100% transparent documentation.
            </p>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-heading text-sm font-bold text-[#0B1120]">
                Our Legal Transparency Pledge
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {[
                  `RERA Registered Project (${PROJECT_CONFIG.reraNumber})`,
                  'Zero-Deviation Vastu & Master Plan Demarcation',
                  'Live Real-Time Inventory & Transparent Fixed Pricing',
                  'Immediate Plot Possession & Registry Support',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#0B1120] p-4 text-white">
                <p className="font-heading text-2xl font-extrabold text-[#D4AF37]">
                  100%
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  On-Time Infrastructure Handover Record
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                <p className="font-heading text-2xl font-extrabold text-emerald-700">
                  500+
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-800">
                  Families Building Their Dream Homes
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural & Infrastructure Showcase Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1120] to-slate-800 text-[#D4AF37] shadow-sm transition group-hover:from-emerald-600 group-hover:to-teal-700 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading mt-4 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
