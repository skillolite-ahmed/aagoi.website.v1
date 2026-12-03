import React from 'react';
import { Search, Network, MessageSquare, Workflow } from 'lucide-react';
const serviceIcons = [Search, Network, MessageSquare, Workflow];

const ServiceIllustration: React.FC<{ kind: number }> = ({ kind }) => {
  const common = {
    className: 'service-illustration',
    viewBox: '0 0 360 112',
    fill: 'none',
    role: 'presentation',
  } as const;

  if (kind === 0) {
    return (
      <svg {...common}>
        <rect x="34" y="24" width="72" height="64" rx="8" className="illustration-surface" />
        <rect x="126" y="14" width="82" height="76" rx="8" className="illustration-highlight" />
        <rect x="228" y="29" width="66" height="57" rx="8" className="illustration-surface" />
        <path d="M47 42h43M47 53h32M47 68h24M141 34h50M141 46h34M141 68h42M241 46h38M241 58h26" className="illustration-detail" />
        <circle cx="178" cy="81" r="5" className="illustration-node motion-animation" />
        <path d="M22 96h316" className="illustration-guide" />
      </svg>
    );
  }
  if (kind === 1) {
    return (
      <svg {...common}>
        <path d="M180 56 94 27M180 56l86-29M180 56l-76 39M180 56l80 39" className="illustration-connection motion-animation" />
        <rect x="146" y="30" width="68" height="52" rx="14" className="illustration-highlight" />
        <circle cx="94" cy="27" r="16" className="illustration-surface" />
        <circle cx="266" cy="27" r="16" className="illustration-surface" />
        <circle cx="104" cy="95" r="16" className="illustration-surface" />
        <circle cx="260" cy="95" r="16" className="illustration-surface" />
        <circle cx="180" cy="56" r="7" className="illustration-node motion-animation" />
        <circle cx="94" cy="27" r="4" className="illustration-node" />
        <circle cx="266" cy="27" r="4" className="illustration-node" />
        <circle cx="104" cy="95" r="4" className="illustration-node" />
        <circle cx="260" cy="95" r="4" className="illustration-node" />
      </svg>
    );
  }
  if (kind === 2) {
    return (
      <svg {...common}>
        <rect x="91" y="14" width="122" height="84" rx="11" className="illustration-surface" />
        <path d="M110 36h80M110 48h56M110 70h78" className="illustration-detail" />
        <path d="M234 51h35a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-15l-12 9v-9h-8a12 12 0 0 1-12-12V63a12 12 0 0 1 12-12Z" className="illustration-highlight" />
        <path d="M244 68h25M244 77h17" className="illustration-detail" />
        <circle cx="107" cy="26" r="4" className="illustration-node motion-animation" />
        <path d="M68 57h18" className="illustration-connection motion-animation" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M57 56h245" className="illustration-connection motion-animation" />
      <rect x="42" y="31" width="72" height="50" rx="15" className="illustration-surface" />
      <rect x="144" y="31" width="72" height="50" rx="15" className="illustration-highlight" />
      <rect x="246" y="31" width="72" height="50" rx="15" className="illustration-surface" />
      <circle cx="78" cy="56" r="6" className="illustration-node" />
      <circle cx="180" cy="56" r="6" className="illustration-node motion-animation" />
      <circle cx="282" cy="56" r="6" className="illustration-node" />
      <path d="M71 97h218" className="illustration-guide" />
    </svg>
  );
};

const services = [
  {
    num: '01',
    title: 'Opportunity Research',
    description:
      'We actively research job opportunities aligned with your experience, career goals, preferences and target roles focusing on relevance rather than simply collecting vacancies.',
    note: 'Relevant opportunities, thoughtfully identified.',
  },
  {
    num: '02',
    title: 'Company & Contact Discovery',
    description:
      'Beyond job listings, we explore suitable companies and identify relevant HR professionals, recruiters and potential referral connections to help you approach opportunities more strategically.',
    note: 'Know where to look and whom to approach.',
  },
  {
    num: '03',
    title: 'Personalised Outreach Preparation',
    description:
      'We prepare tailored outreach messages based on the opportunity and contact. You receive ready-to-use messages to review and send through your own professional accounts.',
    note: 'The groundwork prepared. The connection remains yours.',
  },
  {
    num: '04',
    title: 'Career Search Coordination',
    description:
      'We organise opportunities, contacts, outreach progress and follow-up actions, while providing profile, resume and application support where relevant throughout your career search.',
    note: 'An organised search. A clearer path forward.',
  },
];

export const Approach: React.FC = () => {
  return (
    <section id="approach" className="py-16 sm:py-20 lg:py-24 bg-[#F7F9FC] border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-aligned Section header */}
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-12 lg:mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            We Do the Groundwork. You Take the Next Step.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            Aagoi takes care of the time-consuming groundwork behind your career move from researching relevant opportunities and companies to identifying professional contacts and preparing personalised outreach. We bring the research, preparation and coordination together, so you can focus on reviewing opportunities, building connections and moving forward.
          </p>
        </div>

        {/* 2×2 Editorial Grid */}
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
            <div
              key={service.num}
              className={`service-card service-card-${index + 1} group`}
            >
              <div className="service-body">
                <div className="service-top"><span className="service-icon"><Icon size={25} strokeWidth={1.7}/></span>
                {/* Large Numeral in brand blue */}
                <div className="service-number">
                  {service.num}
                </div>
                </div>
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#152D46] mb-3">
                  {service.title}
                </h3>
                {/* Description */}
                <p className="text-base sm:text-[17px] text-[#526477] leading-relaxed mb-5 sm:mb-6">
                  {service.description}
                </p>
              </div>
              <div className={`service-art service-art-${index + 1}`} aria-hidden="true">
                <ServiceIllustration kind={index} />
              </div>
              {/* Supporting note under a hairline */}
              <div className="pt-3 border-t border-[#E5EAF0]">
                <span className="service-note text-sm font-medium">
                  {service.note}
                </span>
              </div>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
};
