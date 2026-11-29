import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Award } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

const CARD_ACCENTS = [
  'border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-white',
  'border-amber-200 bg-gradient-to-br from-amber-50/80 via-white to-white',
  'border-sky-200 bg-gradient-to-br from-sky-50/80 via-white to-white',
  'border-teal-200 bg-gradient-to-br from-teal-50/80 via-white to-white',
];

export default function StoriesMarqueeSection() {
  const repeated = [...PROJECT_CONFIG.stories, ...PROJECT_CONFIG.stories];

  return (
    <section className="overflow-hidden bg-[#0F172A] py-16 text-[#FAF8F5] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/45 bg-[#C59B27]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E7C66C]">
              <Award className="h-3.5 w-3.5" />
              Verified Buyer &amp; Investor Stories
            </span>
            <h2 className="font-heading mt-3 text-3xl font-semibold text-[#FAF8F5] sm:text-5xl">
              500+ Families Building{' '}
              <span className="italic text-[#C59B27]">Generational Wealth</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
            Hover over any card to pause and read verified stories from homeowners and
            early investors across Royal Greens Enclave &amp; Royal Heights.
          </p>
        </motion.div>
      </div>

      {/* Continuous Smooth-Scrolling Carousel (Pauses on Hover) */}
      <div className="marquee-wrapper relative mt-10 overflow-hidden py-2">
        <div className="animate-marquee-slow gap-6 px-4">
          {repeated.map((story, idx) => (
            <article
              key={`${story.id}-${idx}`}
              className={`flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border p-6 text-[#0F172A] shadow-xl sm:w-[390px] ${
                CARD_ACCENTS[idx % CARD_ACCENTS.length]
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#15803D] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                    {story.unitTag}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#C59B27]">
                    {Array.from({ length: story.rating || 5 }).map((_, sIdx) => (
                      <Star key={sIdx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Quote className="mt-1 h-5 w-5 shrink-0 text-[#C59B27]" />
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {story.quote}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3.5 border-t border-slate-200/80 pt-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[#C59B27]"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                    {story.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#15803D]">
                    {story.profession}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
