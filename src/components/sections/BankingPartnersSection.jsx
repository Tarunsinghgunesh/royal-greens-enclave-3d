import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, CheckCircle2, ArrowRight } from 'lucide-react';

const BANK_PARTNERS = [
  {
    name: 'SBI Home Loans',
    tag: 'Govt. PSU Bank',
    accent: '#00569c',
    short: 'SBI',
  },
  {
    name: 'HDFC Bank',
    tag: 'Fast-Track Desk',
    accent: '#004c8f',
    short: 'HDFC',
  },
  {
    name: 'ICICI Bank',
    tag: 'Plot + Home Loan',
    accent: '#b02a30',
    short: 'ICICI',
  },
  {
    name: 'Bank of Baroda',
    tag: 'Low ROI Scheme',
    accent: '#f26522',
    short: 'BOB',
  },
  {
    name: 'LIC Housing Finance',
    tag: 'Up to 30 Yr Tenure',
    accent: '#003b73',
    short: 'LIC HFL',
  },
];

export default function BankingPartnersSection({ onCheckEligibility }) {
  return (
    <section className="border-y border-stone-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#B8860B]">
              <Landmark className="h-3.5 w-3.5" />
              Approved Banking &amp; Finance Partners
            </span>
            <h2 className="font-heading mt-1.5 text-2xl font-bold text-[#111315] sm:text-3xl">
              Up to 85% Plot + Construction &amp; Flat Loan Approved
            </h2>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] sm:text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Instant Eligibility Check • Zero Legal Processing Hassle (APF Registered)
            </p>
          </div>

          <button
            type="button"
            onClick={onCheckEligibility}
            className="inline-flex items-center gap-2 rounded-full border border-[#111315] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111315] transition hover:bg-[#111315] hover:text-[#FAF8F5]"
          >
            <span>Instant Eligibility Check</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {BANK_PARTNERS.map((bank, idx) => (
            <motion.div
              key={bank.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 shadow-sm transition hover:border-[#B8860B]/60 hover:bg-white hover:shadow-md"
            >
              {/* Crisp Custom Institutional SVG Emblem */}
              <svg
                viewBox="0 0 40 40"
                className="h-10 w-10 shrink-0"
                aria-hidden="true"
              >
                <rect width="40" height="40" rx="10" fill={bank.accent} />
                <circle
                  cx="20"
                  cy="20"
                  r="11"
                  fill="none"
                  stroke="#FAF8F5"
                  strokeWidth="2"
                  strokeOpacity="0.85"
                />
                <path
                  d="M14 23 L20 13 L26 23 Z"
                  fill="#FAF8F5"
                  fillOpacity="0.92"
                />
                <rect x="14" y="25" width="12" height="2.4" rx="1" fill="#D4AF37" />
              </svg>

              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-[#111315] sm:text-sm">
                  {bank.name}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500">
                  {bank.tag}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
