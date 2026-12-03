import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

const leftPoints = [
  'Applying across platforms without a clear focus.',
  'Spending time on opportunities that may not fit your experience.',
  'Managing disconnected steps without a consistent plan.',
];

const rightPoints = [
  'Opportunities considered against your experience and career goals.',
  'A clearer basis for deciding which opportunities to pursue.',
  'Personalised guidance and coordinated support as you move forward.',
];

export const About: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            The Challenge
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            More Applications Do Not Always Mean Better Opportunities.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            A job search can become a cycle of activity without clear direction. Aagoi helps bring greater relevance, structure and personal support to your next career move.
          </p>
        </div>

        {/* Two-column comparison */}
        <div className="comparison-grid grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Column A: Without a Clear Strategy */}
          <div className="comparison-card bg-[#F7F9FC] border border-[#E5EAF0] rounded-2xl p-5 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="comparison-visual comparison-visual-unfocused" aria-hidden="true">
                <svg viewBox="0 0 440 110" fill="none">
                  <path d="M46 74 128 25M128 25l80 58M208 83l88-54M296 29l96 53M46 74l162 9M128 25l168 4" className="comparison-scatter-line" />
                  <rect x="26" y="59" width="48" height="28" rx="7" className="comparison-scatter-card" />
                  <rect x="104" y="11" width="48" height="28" rx="7" className="comparison-scatter-card" />
                  <rect x="185" y="69" width="48" height="28" rx="7" className="comparison-scatter-card" />
                  <rect x="273" y="15" width="48" height="28" rx="7" className="comparison-scatter-card" />
                  <rect x="369" y="68" width="48" height="28" rx="7" className="comparison-scatter-card" />
                  <circle cx="128" cy="25" r="4" className="comparison-scatter-node" />
                  <circle cx="208" cy="83" r="4" className="comparison-scatter-node" />
                  <circle cx="296" cy="29" r="4" className="comparison-scatter-node" />
                </svg>
              </div>
              <div className="comparison-labels flex flex-wrap items-center gap-2 justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#526477]">
                  WITHOUT A CLEAR STRATEGY
                </span>
                <span className="text-xs text-[#526477] font-medium bg-white px-2.5 py-1 rounded-md border border-[#E5EAF0]">
                  ACTIVITY WITHOUT DIRECTION
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#152D46] mb-6">
                More applications. Less clarity.
              </h3>
              <ul className="space-y-4">
                {leftPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3.5 text-base text-[#526477] leading-relaxed">
                    <XCircle className="w-5 h-5 text-[#8A99A8] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-[#E5EAF0] text-sm text-[#526477] font-medium italic">
              Effort matters. Direction makes it more purposeful.
            </div>
          </div>

          {/* Column B: With Aagoi */}
          <div className="comparison-card comparison-positive bg-gradient-to-br from-white via-white to-[#F0F6FB] border-2 border-[#1269A8] rounded-2xl p-5 sm:p-9 flex flex-col justify-between relative shadow-sm">
            <div>
              <div className="comparison-visual comparison-visual-structured" aria-hidden="true">
                <svg viewBox="0 0 440 110" fill="none">
                  <path d="M80 55h100M180 55h80M260 55h100" className="comparison-flow motion-animation" />
                  <rect x="42" y="34" width="76" height="42" rx="12" className="comparison-structured-card" />
                  <rect x="182" y="27" width="76" height="56" rx="16" className="comparison-structured-hub" />
                  <rect x="322" y="34" width="76" height="42" rx="12" className="comparison-structured-card" />
                  <circle cx="80" cy="55" r="5" className="comparison-structured-node" />
                  <circle cx="220" cy="55" r="6" className="comparison-structured-node motion-animation" />
                  <circle cx="360" cy="55" r="5" className="comparison-structured-node" />
                </svg>
              </div>
              <div className="comparison-labels flex flex-wrap items-center gap-2 justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1269A8]">
                  WITH AAGOI
                </span>
                <span className="text-xs font-semibold text-[#087871] bg-[#17A6A0]/10 px-2.5 py-1 rounded-md">
                  A MORE FOCUSED APPROACH
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#152D46] mb-6">
                Relevant. Considered. Supported.
              </h3>
              <ul className="space-y-4">
                {rightPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3.5 text-base text-[#152D46] leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#17A6A0] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-[#E5EAF0] text-sm font-semibold text-[#1269A8]">
              Relevance over volume. Progress with purpose.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
