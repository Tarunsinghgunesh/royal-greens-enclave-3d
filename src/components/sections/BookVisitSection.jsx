import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';
import { submitLeadToCrm, formatBudgetWithEmi } from '../../utils/crmService';

const INTEREST_OPTIONS = [
  'Residential Plot',
  '2BHK Flat',
  '3BHK Flat',
  'Commercial',
];

export default function BookVisitSection({ prefillSelection }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interestedIn, setInterestedIn] = useState('Residential Plot');
  const [preferredUnit, setPreferredUnit] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [showToast, setShowToast] = useState(false);

  // Auto-fill when user clicks "Book Site Visit" from the 3D Explorer Drawer
  useEffect(() => {
    if (!prefillSelection) return;
    setSubmittedData(null);
    setInterestedIn(prefillSelection.interestedIn || 'Residential Plot');
    setPreferredUnit(prefillSelection.unitLabel || '');
  }, [prefillSelection]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      fullName,
      phone,
      email,
      interestedIn,
      preferredUnit: preferredUnit || 'Any Available Corner/Park Facing',
      visitDate,
    };

    try {
      await submitLeadToCrm({
        name: fullName,
        phone,
        email,
        actionType: 'Site Visit Enquiry',
        unit: `${payload.preferredUnit} (${interestedIn})`,
        budget:
          interestedIn === '3BHK Flat'
            ? formatBudgetWithEmi(75.9)
            : interestedIn === '2BHK Flat'
            ? formatBudgetWithEmi(55.3)
            : formatBudgetWithEmi(37.8),
        visitDate,
      });
      setSubmittedData(payload);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappRedirectUrl = submittedData
    ? `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${PROJECT_CONFIG.brandName}, I just booked a site visit!\n` +
          `• Name: ${submittedData.fullName}\n` +
          `• Phone: ${submittedData.phone}\n` +
          `• Interested In: ${submittedData.interestedIn}\n` +
          `• Preferred Plot/Unit: ${submittedData.preferredUnit}\n` +
          `• Visit Date: ${submittedData.visitDate}`
      )}`
    : `https://wa.me/${PROJECT_CONFIG.whatsappNumber}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PROJECT_CONFIG.siteAddress
  )}`;

  return (
    <section
      id="book-visit"
      className="relative border-t border-stone-200 bg-[#FAF8F5] py-16 sm:py-24"
    >
      {/* Confirmation Toast */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-[#111315] px-5 py-3.5 text-[#FAF8F5] shadow-2xl ring-1 ring-[#D4AF37]/40">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="text-xs font-bold text-white">Site Visit Confirmed!</p>
            <p className="text-[11px] text-stone-300">
              Our visit coordinator will call you shortly.
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111315] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            <CalendarCheck className="h-3.5 w-3.5" />
            Schedule A Guided Tour
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-[#111315] sm:text-5xl">
            Book Your Private Site Visit
          </h2>
          <p className="mt-3 text-sm text-stone-600 sm:text-base">
            Experience the actual 40 ft avenues, landscaped central park, and plot
            demarcations in person with our engineering &amp; sales team.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Site Office, Map Card, Timings & Direct Support */}
          <div className="space-y-5 lg:col-span-5">
            {/* Styled Location Map Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-52 w-full bg-gradient-to-br from-[#0B1120] via-slate-800 to-emerald-950 p-5 text-white">
                {/* Architectural Grid Overlay */}
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.25) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                {/* Highway Corridor Line */}
                <div className="absolute left-0 right-0 top-1/2 h-2 -rotate-6 bg-amber-400/25" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#F4D06F] backdrop-blur-md">
                      <Navigation className="h-3 w-3" />
                      Site Location Map
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      5 Min from Ring Road
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-heading text-sm font-bold text-white">
                          {PROJECT_CONFIG.projectName}
                        </p>
                        <p className="text-xs text-slate-300">
                          {PROJECT_CONFIG.siteAddress}
                        </p>
                      </div>
                    </div>

                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#0B1120] shadow transition hover:bg-[#F4D06F]"
                    >
                      <span>Open Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Site &amp; Corporate Office
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-700">
                      {PROJECT_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Site Visit Timings
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-700">
                      {PROJECT_CONFIG.visitTimings}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Support Card */}
            <div className="rounded-2xl bg-[#0B1120] p-6 text-white shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                Instant Concierge Desk
              </p>
              <h3 className="font-heading mt-1 text-lg font-bold">
                Need Immediate Pricing or Bank Loan Help?
              </h3>
              <p className="mt-1.5 text-xs text-slate-300">
                Speak directly with our senior project advisor for instant allotment
                status and complimentary pick-up for your site tour.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={PROJECT_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{PROJECT_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${PROJECT_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Frosted-Glass Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-pearl rounded-3xl p-6 sm:p-8">
              {prefillSelection && !submittedData && (
                <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-600" />
                    Pre-filled from 3D Explorer: {prefillSelection.unitLabel} (
                    {prefillSelection.interestedIn})
                  </span>
                </div>
              )}

              {submittedData ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading mt-4 text-2xl font-extrabold text-slate-900">
                    Site Visit Request Confirmed!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you, <span className="font-semibold">{submittedData.fullName}</span>.
                    We have reserved your guided site inspection for{' '}
                    <span className="font-semibold text-emerald-700">
                      {submittedData.preferredUnit}
                    </span>{' '}
                    ({submittedData.interestedIn}) on{' '}
                    <span className="font-semibold">{submittedData.visitDate}</span>.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappRedirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#1ebe5d]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98290 XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Interested In
                      </label>
                      <select
                        value={interestedIn}
                        onChange={(e) => setInterestedIn(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                      >
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Preferred Plot / Unit Number
                      </label>
                      <input
                        type="text"
                        value={preferredUnit}
                        onChange={(e) => setPreferredUnit(e.target.value)}
                        placeholder="e.g. Plot 16 or Unit A-302"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Email Address * (For Instant Brochure &amp; Pin)
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Preferred Visit Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-gradient-to-r from-[#090D16] via-slate-900 to-[#1B4332] px-6 py-3.5 text-sm font-bold text-[#D4AF37] shadow-lg transition hover:brightness-110 disabled:opacity-70"
                  >
                    {submitting
                      ? 'Syncing with CRM Desk...'
                      : 'Confirm Site Visit & Get Location Pin'}
                  </button>

                  <p className="text-center text-[11px] text-slate-400">
                    100% Privacy Guaranteed • Zero Spam • Instant RERA Brochure on Visit
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
