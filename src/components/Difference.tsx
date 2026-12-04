import React from 'react';
import { Compass, Cpu, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    title: 'Intelligent Technology',
    icon: Cpu,
    className: 'pillar-node-tech',
  },
  {
    title: 'Strategic Guidance',
    icon: Compass,
    className: 'pillar-node-guidance',
  },
  {
    title: 'Human Understanding',
    icon: HeartHandshake,
    className: 'pillar-node-human',
  },
];

export const Difference: React.FC = () => {
  return (
    <section id="difference" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="difference-layout">
          <div className="difference-copy">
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

          <div className="pillar-ecosystem" role="group" aria-label="Aagoi's three pillars">
            <svg className="pillar-connections" viewBox="0 0 520 390" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="pillar-signal-gradient" x1="120" y1="70" x2="420" y2="320" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60AADE" />
                  <stop offset="1" stopColor="#3DCCC7" />
                </linearGradient>
              </defs>
              <ellipse cx="260" cy="195" rx="178" ry="130" className="pillar-orbit motion-animation" />
              <ellipse cx="260" cy="195" rx="147" ry="105" className="pillar-orbit-inner" />
              <path d="M260 66v76M217 238l-77 67M303 238l77 67" className="pillar-link-base" />
              <path d="M260 66v76M217 238l-77 67M303 238l77 67" className="pillar-signal motion-animation" />
              <circle cx="260" cy="106" r="4" className="pillar-signal-node motion-animation" />
              <circle cx="169" cy="270" r="4" className="pillar-signal-node motion-animation" />
              <circle cx="351" cy="270" r="4" className="pillar-signal-node motion-animation" />
            </svg>

            <div className="pillar-center">
              <span>Aagoi</span>
              <small>Career Support</small>
            </div>
            {pillars.map(({ title, icon: Icon, className }) => (
              <div key={title} className={`pillar-node ${className}`}>
                <span className="pillar-node-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="pillar-node-title">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
