import React, { useState } from 'react';
import { X, FileDown, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';
import {
  submitLeadToCrm,
  formatBudgetWithEmi,
  formatUnitDescriptor,
} from '../utils/crmService';
import { generateUnitPdfBrochure } from '../utils/pdfBrochureGenerator';

export default function LeadCaptureModal({
  isOpen,
  unitRequest, // { item, mode, titleLabel }
  onClose,
  onPdfGenerating,
  onSuccessToast,
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  if (!isOpen || !unitRequest) return null;

  const { item, mode, titleLabel } = unitRequest;
  const unitDescriptor = formatUnitDescriptor(item, mode);
  const rawPrice = item?.priceLakhsDisplay || item?.total_price_lakhs || '37.80 L';
  const budgetInfo = formatBudgetWithEmi(rawPrice);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    onPdfGenerating?.(`Generating & emailing ${titleLabel} Brochure...`);

    try {
      // 1. Generate 2-page A4 jsPDF brochure, extract raw Base64 & trigger browser save
      const pdfResult = await generateUnitPdfBrochure(item, mode);

      // 2. Send lead + Base64 PDF attachment via CORS-free text/plain POST to CRM Webhook
      const crmRes = await submitLeadToCrm({
        name: fullName,
        phone,
        email,
        actionType: 'Brochure PDF Download',
        unit: unitDescriptor,
        budget: budgetInfo,
        pdfFileName: pdfResult.pdfFileName,
        pdfBase64: pdfResult.pdfBase64,
      });

      setDone(true);
      if (crmRes.ok) {
        onSuccessToast?.(
          `Brochure downloaded & emailed to ${email}! Our team will connect shortly.`
        );
      } else {
        onSuccessToast?.(
          `PDF saved locally, but CRM email webhook reported: ${crmRes.error}`
        );
      }

      setTimeout(() => {
        setDone(false);
        setFullName('');
        setPhone('');
        setEmail('');
        onClose();
      }, 1700);
    } finally {
      setSubmitting(false);
      onPdfGenerating?.(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/80 p-4 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label={`Unlock ${titleLabel} Architectural PDF Brochure`}
    >
      <div className="glass-dark-elevated relative w-full max-w-md rounded-3xl p-6 text-[#F7F5F0] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Close brochure gate"
        >
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/20 text-[#10B981]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-heading mt-3 text-2xl font-bold text-white">
              Brochure Downloaded &amp; Emailed!
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Brochure downloaded &amp; emailed to{' '}
              <span className="font-semibold text-[#D4AF37]">{email}</span>! Our team
              will connect shortly.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37] text-[#090D16]">
                <FileDown className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                  VIP Architectural Dossier
                </p>
                <h3 className="font-heading text-2xl font-bold text-white">
                  Download {titleLabel} Brochure
                </h3>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Receive the official 2-page A4 PDF immediately and get a copy emailed to
              your inbox with CAD floor plan, 85% bank EMI &amp; 5-year ROI sheet.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98290 XXXXX"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2 text-[11px] text-emerald-200">
                <span className="font-bold">{unitDescriptor}</span> • {budgetInfo}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-300 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#090D16] shadow-lg transition hover:brightness-110 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Generating &amp; Emailing PDF...</span>
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4" />
                    <span>Download &amp; Email PDF Brochure</span>
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Synced with RERA Desk • Zero Spam Guarantee</span>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
