import React from 'react';
import { Cpu, Compass, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    title: 'Intelligent Technology',
    icon: Cpu,
  },
  {
    title: 'Strategic Guidance',
    icon: Compass,
  },
  {
    title: 'Human Understanding',
    icon: HeartHandshake,
  },
];

export const Difference: React.FC = () => {
  return (
    <section id="difference" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading and Paragraph (18px, comfortable line length) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
              The Difference
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
              What Makes Aagoi Different?
            </h2>
            <p className="text-base sm:text-lg text-[#526477] leading-relaxed max-w-xl">
              We go beyond conventional job-search approaches by connecting intelligent technology, strategic guidance and human understanding. Our focus is on relevance over volume, meaningful progress over random applications and long-term professional growth.
            </p>
          </div>

          {/* Right Column: Three connected principles around Aagoi */}
          <div className="lg:col-span-6">
            <div className="pillar-ecosystem" role="group" aria-label="Aagoi's three pillars">
              <svg className="pillar-connections" viewBox="0 0 520 390" fill="none" aria-hidden="true">
                <path d="M260 184 260 65M231 205 115 291M289 205 405 291" className="pillar-signal motion-animation" />
                <circle cx="260" cy="65" r="4" className="pillar-signal-node motion-animation" />
                <circle cx="115" cy="291" r="4" className="pillar-signal-node motion-animation" />
                <circle cx="405" cy="291" r="4" className="pillar-signal-node motion-animation" />
              </svg>
              <div className="pillar-center">
                <span>Aagoi</span>
                <small>Career Support</small>
              </div>
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className={`pillar-card pillar-card-${index + 1}`}>
                    <span className="pillar-card-icon"><Icon size={20} strokeWidth={1.8} /></span>
                    <span>{pillar.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
