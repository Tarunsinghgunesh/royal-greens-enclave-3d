import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, CheckCircle2 } from 'lucide-react';

const BANK_CARDS = [
  {
    name: 'State Bank of India',
    short: 'SBI Home Loans',
    badge: 'Govt. PSU • 8.40% p.a.*',
    bg: 'from-[#00569C] to-[#003366]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="#00A9E0" />
        <circle cx="22" cy="18" r="5.5" fill="#FFFFFF" />
        <rect x="20" y="22" width="4" height="17" fill="#00569C" />
        <rect x="20.5" y="22" width="3" height="17" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'HDFC Bank',
    short: 'HDFC Home Loans',
    badge: 'APF Approved • Fast Track',
    bg: 'from-[#004C8F] to-[#002D5A]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="44" height="44" rx="8" fill="#ED232A" />
        <rect x="9" y="9" width="26" height="26" fill="#FFFFFF" />
        <rect x="14" y="14" width="16" height="16" fill="#004C8F" />
        <rect x="20" y="9" width="4" height="26" fill="#FFFFFF" />
        <rect x="9" y="20" width="26" height="4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'ICICI Bank',
    short: 'ICICI Home Finance',
    badge: 'Plot + Villa Construction',
    bg: 'from-[#9A2126] to-[#6B1216]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="44" height="44" rx="10" fill="#F37E20" />
        <circle cx="22" cy="15" r="4.5" fill="#FFFFFF" />
        <path d="M14 33 C14 23, 30 23, 30 33 Z" fill="#9A2126" />
        <path d="M18 33 C18 27, 26 27, 26 33 Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Bank of Baroda',
    short: 'BOB Home Advantage',
    badge: 'Zero Prepayment Penalty',
    bg: 'from-[#E85D1A] to-[#B8410C]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="44" height="44" rx="10" fill="#F26522" />
        <path d="M11 14 H28 C32 14 32 21 27 22 C33 23 33 31 27 31 H11 Z" fill="#FFFFFF" />
        <rect x="16" y="18" width="9" height="3" rx="1" fill="#F26522" />
        <rect x="16" y="24" width="10" height="3" rx="1" fill="#F26522" />
      </svg>
    ),
  },
  {
    name: 'Punjab National Bank',
    short: 'PNB Pride Housing',
    badge: 'Special Govt. Employee ROI',
    bg: 'from-[#8B1538] to-[#5E0A24]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="44" height="44" rx="10" fill="#8B1538" />
        <circle cx="22" cy="22" r="14" fill="#FDB913" />
        <text
          x="22"
          y="26"
          textAnchor="middle"
          fontSize="11"
          fontWeight="900"
          fill="#8B1538"
        >
          PNB
        </text>
      </svg>
    ),
  },
  {
    name: 'LIC Housing Finance',
    short: 'LIC HFL Griha Prakash',
    badge: 'Up to 30 Yr Tenure',
    bg: 'from-[#003B73] to-[#002247]',
    logo: (
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="44" height="44" rx="10" fill="#003B73" />
        <path d="M22 9 L26 17 L18 17 Z" fill="#FDB913" />
        <path d="M14 29 C14 21, 30 21, 30 29" fill="none" stroke="#FDB913" strokeWidth="3" />
        <rect x="14" y="31" width="16" height="3" rx="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
];

export default function BankingMarqueeSection() {
  const repeated = [...BANK_CARDS, ...BANK_CARDS];

  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C59B27]">
              <Landmark className="h-3.5 w-3.5" />
              Approved Banking &amp; Finance Partners
            </span>
            <h2 className="font-heading mt-1.5 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              Institutional Financing You Can Rely On
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#15803D]/30 bg-[#15803D]/10 px-4 py-2 text-xs font-bold text-[#15803D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Up to 85% Plot + Home Loan Approved</span>
          </div>
        </motion.div>
      </div>

      {/* Smooth Continuous Infinite Marquee (Pauses on Hover) */}
      <div className="marquee-wrapper relative mt-8 overflow-hidden py-2">
        <div className="animate-marquee gap-5 px-4">
          {repeated.map((bank, idx) => (
            <div
              key={`${bank.name}-${idx}`}
              className={`flex w-72 shrink-0 items-center gap-4 rounded-2xl bg-gradient-to-br ${bank.bg} p-4 text-white shadow-lg ring-1 ring-black/10 transition hover:scale-[1.02]`}
            >
              {bank.logo}
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">{bank.name}</p>
                <p className="text-[11px] font-medium text-white/80">{bank.short}</p>
                <span className="mt-1.5 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FDE68A]">
                  {bank.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
