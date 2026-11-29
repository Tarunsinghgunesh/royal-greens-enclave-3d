import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Briefcase, Users } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

function TiltLeadershipCard({ member, idx }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const whatsappHref = `https://wa.me/${member.whatsapp}?text=${encodeURIComponent(
    `Hello ${member.name}, I would like to enquire about Royal Greens Enclave / Royal Heights.`
  )}`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="glass-light spotlight-card group flex flex-col overflow-hidden rounded-3xl hover:border-[#D4AF37]/60 hover:shadow-2xl"
    >
      <div className="relative h-64 w-full overflow-hidden bg-slate-200">
        <img
          src={member.image}
          alt={`${member.name} — ${member.designation}`}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090D16]/85 to-transparent" />
        <span className="glass-dark absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#D4AF37]">
          <Briefcase className="h-3 w-3" />
          {member.experience}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-xl font-bold text-[#090D16]">
          {member.name}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-[#10B981]">
          {member.designation}
        </p>
        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600">
          {member.bio}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-4">
          <a
            href={`tel:${member.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300/70 bg-white/75 px-3 py-2 text-xs font-semibold text-[#090D16] backdrop-blur-md transition hover:bg-[#090D16] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Call</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#10B981] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-600"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function LeadershipTeamSection() {
  return (
    <section id="team" className="border-y border-slate-200/80 bg-[#F7F5F0] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="glass-light inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#090D16]">
            <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
            VIP Leadership &amp; Advisory
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-[#090D16] sm:text-5xl">
            People Behind Every Milestone
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Direct concierge access to our founding directors, chief architect, and
            senior site visit specialists.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_CONFIG.team.map((member, idx) => (
            <TiltLeadershipCard key={member.id} member={member} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
