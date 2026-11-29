import React, { useState } from 'react';
import { Trees, Calendar, MessageCircle, Menu, X, ShieldCheck } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

const NAV_LINKS = [
  { label: 'Estate', href: '#home' },
  { label: 'Founder & Legacy', href: '#legacy' },
  { label: '3D Plots', href: '#plots-3d' },
  { label: 'Sky Towers', href: '#flats-3d' },
  { label: 'Residences', href: '#inventory-explorer' },
  { label: 'Connectivity', href: '#location' },
];

export default function Navbar({ onScheduleClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${PROJECT_CONFIG.brandName}, I would like to arrange a private architectural tour.`
  )}`;

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090D16]/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-3 text-white"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#D4AF37] shadow-inner">
            <Trees className="h-5 w-5 stroke-[1.9]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-base font-bold tracking-widest text-white sm:text-lg">
                {PROJECT_CONFIG.brandName}
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#D4AF37] xl:inline-flex">
                <ShieldCheck className="h-3 w-3 text-[#10B981]" />
                RERA Approved
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wider text-slate-300">
              {PROJECT_CONFIG.tagline}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90 transition hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#10B981] transition hover:bg-[#10B981] hover:text-white"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => {
              if (onScheduleClick) onScheduleClick();
              else handleNavClick('#book-visit');
            }}
            className="hidden items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold tracking-wide text-[#090D16] shadow-lg shadow-[#D4AF37]/25 transition hover:brightness-110 sm:inline-flex"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Schedule Visit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090D16]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-white/10 hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('#book-visit')}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#090D16]"
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule Visit</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
