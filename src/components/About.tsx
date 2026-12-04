import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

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

const ComparisonIllustration: React.FC<{ structured: boolean }> = ({ structured }) => {
  if (structured) {
    return (
      <svg viewBox="0 0 440 128" className="comparison-illustration" aria-hidden="true">
        <path d="M56 64h328" className="comparison-workflow-track" />
        <path d="M56 64h328" className="comparison-flow motion-animation" />
        <rect x="22" y="29" width="104" height="70" rx="13" className="comparison-workflow-card" />
        <rect x="168" y="29" width="104" height="70" rx="13" className="comparison-workflow-card comparison-workflow-card-featured" />
        <rect x="314" y="29" width="104" height="70" rx="13" className="comparison-workflow-card" />
        <circle cx="45" cy="51" r="8" className="comparison-blue-node" />
        <path d="M42 51h6M45 48v6" className="comparison-node-mark" />
        <path d="M61 49h47M38 68h74M38 78h54" className="comparison-workflow-detail" />
        <circle cx="191" cy="51" r="8" className="comparison-teal-node" />
        <path d="m187 51 3 3 5-6" className="comparison-node-check" />
        <path d="M207 49h48M184 68h74M184 78h52" className="comparison-workflow-detail" />
        <circle cx="337" cy="51" r="8" className="comparison-blue-node" />
        <path d="M334 51h6M337 48v6" className="comparison-node-mark" />
        <path d="M353 49h48M330 68h74M330 78h54" className="comparison-workflow-detail" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 440 128" className="comparison-illustration" aria-hidden="true">
      <path d="m72 75 37-41m15 50 42 17m25-61 34 31m28 30 39-48m34 7 37 29m18-47 32 22" className="comparison-scatter-path" />
      <g transform="rotate(-7 71 67)">
        <rect x="36" y="38" width="72" height="58" rx="8" className="comparison-document" />
        <rect x="47" y="49" width="27" height="4" rx="2" className="comparison-document-accent" />
        <path d="M47 61h49M47 70h40M47 80h32" className="comparison-document-line" />
      </g>
      <g transform="rotate(5 163 48)">
        <rect x="128" y="18" width="72" height="58" rx="8" className="comparison-document" />
        <rect x="139" y="29" width="30" height="4" rx="2" className="comparison-document-accent" />
        <path d="M139 41h49M139 50h39M139 60h31" className="comparison-document-line" />
      </g>
      <g transform="rotate(-4 255 81)">
        <rect x="220" y="52" width="72" height="58" rx="8" className="comparison-document" />
        <rect x="231" y="63" width="27" height="4" rx="2" className="comparison-document-accent" />
        <path d="M231 75h49M231 84h38M231 94h32" className="comparison-document-line" />
      </g>
      <g transform="rotate(6 353 49)">
        <rect x="319" y="19" width="68" height="57" rx="8" className="comparison-document" />
        <rect x="330" y="30" width="28" height="4" rx="2" className="comparison-document-accent" />
        <path d="M330 42h45M330 51h36M330 61h27" className="comparison-document-line" />
      </g>
      <circle cx="119" cy="88" r="3" className="comparison-scatter-node" />
      <circle cx="211" cy="65" r="3" className="comparison-scatter-node" />
      <circle cx="307" cy="80" r="3" className="comparison-scatter-node" />
    </svg>
  );
};

const ComparisonCard: React.FC<{
  label: string;
  context: string;
  title: string;
  points: string[];
  note: string;
  structured: boolean;
}> = ({ label, context, title, points, note, structured }) => (
  <article className={`comparison-card ${structured ? 'comparison-focused' : 'comparison-unfocused'}`}>
    <div className="comparison-content">
      <div className="comparison-labels">
        <span className="comparison-label">{label}</span>
        <span className="comparison-context">{context}</span>
      </div>
      <h3 className="comparison-title">{title}</h3>
      <div className={`comparison-visual ${structured ? 'comparison-visual-structured' : 'comparison-visual-unfocused'}`}>
        <ComparisonIllustration structured={structured} />
      </div>
      <ul className="comparison-points">
        {points.map((point) => (
          <li key={point}>
            {structured
              ? <CheckCircle2 className="comparison-point-icon comparison-point-positive" aria-hidden="true" />
              : <XCircle className="comparison-point-icon comparison-point-neutral" aria-hidden="true" />}
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
    <p className="comparison-note">{note}</p>
  </article>
);

export const About: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="comparison-heading max-w-3xl mx-auto text-center">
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

        <div className="comparison-grid">
          <ComparisonCard
            label="WITHOUT A CLEAR STRATEGY"
            context="ACTIVITY WITHOUT DIRECTION"
            title="More applications. Less clarity."
            points={leftPoints}
            note="Effort matters. Direction makes it more purposeful."
            structured={false}
          />
          <ComparisonCard
            label="WITH AAGOI"
            context="A MORE FOCUSED APPROACH"
            title="Relevant. Considered. Supported."
            points={rightPoints}
            note="Relevance over volume. Progress with purpose."
            structured
          />
        </div>
      </div>
    </section>
  );
};
