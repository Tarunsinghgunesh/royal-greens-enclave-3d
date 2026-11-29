import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Award } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

export default function TestimonialsSection() {
  return (
    <section className="bg-[#111315] py-16 text-[#FAF8F5] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8860B]/40 bg-[#B8860B]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E6C567]">
              <Award className="h-3.5 w-3.5" />
              Homeowner &amp; Investor Chronicles
            </span>
            <h2 className="font-heading mt-3 text-3xl font-semibold text-[#FAF8F5] sm:text-5xl">
              Families &amp; Investors Who{' '}
              <span className="italic text-[#D4AF37]">Trusted Our Address</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-stone-400 sm:text-sm">
            Real stories from medical professionals, founders, and young families across
            our plotted townships and residences.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PROJECT_CONFIG.stories.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition hover:border-[#B8860B]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#1B4332] px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-200">
                    {story.unitTag}
                  </span>
                  <Quote className="h-6 w-6 text-[#B8860B]/60" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-stone-200">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[#B8860B]/50"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {story.name}
                  </h3>
                  <p className="text-xs font-medium text-[#D4AF37]">
                    {story.profession}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
