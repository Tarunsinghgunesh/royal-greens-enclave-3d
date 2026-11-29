import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail, MessageCircle, Landmark } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

export default function Footer({ onEnterStreetWalk }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${PROJECT_CONFIG.brandName}, I would like to connect regarding Royal Greens Enclave & Royal Heights.`
  )}`;

  return (
    <footer className="border-t-2 border-[#D4AF37]/40 bg-[#070A12] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Brand Crest Logo (RG), RERA Badge & Trust Tagline */}
          <div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] font-heading text-xl font-bold tracking-wider text-[#070A12] shadow-lg shadow-[#D4AF37]/15">
                RG
              </div>
              <div>
                <p className="font-heading text-lg font-bold tracking-widest text-[#F7F5F0]">
                  {PROJECT_CONFIG.brandName}
                </p>
                <p className="text-[11px] font-medium tracking-wide text-[#D4AF37]">
                  {PROJECT_CONFIG.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400">
              {PROJECT_CONFIG.heroSubheadline}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-[#D4AF37]">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              <span>RERA Reg: {PROJECT_CONFIG.reraNumber} • 100% Clear Title</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 md:grid-cols-1">
              {[
                { label: 'Vision & Legacy', href: '#legacy' },
                { label: '3D VIP Plots (1–32)', href: '#plots-3d' },
                { label: '3D Sky Towers', href: '#flats-3d' },
                { label: '360° Street View', action: 'street' },
                { label: '5-Year ROI & EMI', href: '#lifestyle-roi' },
                { label: 'Connectivity Map', href: '#location' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.action === 'street' && onEnterStreetWalk) {
                        onEnterStreetWalk();
                      } else if (item.href) {
                        scrollTo(item.href);
                      }
                    }}
                    className="text-left text-slate-300 transition hover:text-[#D4AF37]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Site Office & Founder Desk */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Site Office &amp; Founder Desk
            </h3>
            <div className="mt-4 space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>Sector 4 Extension, Near NH-21 Corridor, Jaipur</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#10B981]" />
                <a href={PROJECT_CONFIG.phoneHref} className="font-semibold hover:text-[#D4AF37]">
                  {PROJECT_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a href={`mailto:${PROJECT_CONFIG.email}`} className="hover:text-[#D4AF37]">
                  {PROJECT_CONFIG.email}
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-4 py-2 text-xs font-bold text-emerald-300 transition hover:bg-[#10B981] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Instant WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Approved Bank Partners Summary + Copyright + Agency Credit */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center text-[11px] font-semibold text-slate-400">
            <Landmark className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>
              Approved Bank Partners: SBI Home Loans • HDFC Bank • ICICI Bank • Bank of Baroda • LIC Housing Finance (Up to 85% Loan Approved)
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
            <p>© 2026 Royal Greens Developers. All Rights Reserved.</p>
            <p className="font-medium text-[#D4AF37]">Engineered by TK Web Solutions</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
