import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink, Compass } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

export default function LocationConnectivitySection() {
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PROJECT_CONFIG.siteAddress
  )}`;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-[#090D16] py-16 text-[#F7F5F0] sm:py-22"
    >
      <div
        className="pointer-events-none absolute -right-28 top-0 h-80 w-80 rounded-full bg-[#D4AF37]/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Nearby Connectivity Hub & Distance Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <span className="glass-obsidian inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              <Compass className="h-3.5 w-3.5" />
              Interactive Nearby Connectivity Hub
            </span>

            <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              Seamless Access to{' '}
              <span className="italic text-[#D4AF37]">Every Urban Hub</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Positioned along the high-growth NH-21 Ring Road Corridor—combining direct
              40 ft boulevard highway access with schools, hospitals, and retail within
              minutes.
            </p>

            {/* 5 Infrastructure Connectivity Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECT_CONFIG.connectivityLandmarks.map((item) => (
                <div
                  key={item.title}
                  className="glass-obsidian spotlight-card rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#D4AF37]/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[11px] font-bold text-[#090D16] shadow-[0_0_12px_rgba(212,175,55,0.45)]">
                      <Clock className="h-3 w-3" />
                      {item.time}
                    </span>
                    <span className="text-[11px] font-bold text-[#10B981]">
                      {item.distance}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#F7F5F0]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090D16] shadow-lg shadow-[#D4AF37]/25 transition hover:brightness-110"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Sleek Full-Height Dark-Gold Framed Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="glass-obsidian overflow-hidden rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0B0F19]/90 px-5 py-3.5 text-xs text-[#F7F5F0]">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" />
                  {PROJECT_CONFIG.siteAddress}
                </span>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#D4AF37] hover:underline"
                >
                  <span>Full Map</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative h-[420px] w-full bg-[#0B0F19]">
                <iframe
                  title="Royal Greens Enclave Location Map"
                  src="https://www.google.com/maps?q=Ajmer+Road,+Jaipur,+Rajasthan&output=embed"
                  className="h-full w-full border-0 opacity-90 contrast-110 grayscale-[25%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
