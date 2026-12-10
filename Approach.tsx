import React from 'react';
import { Search, Network, MessageSquare, Workflow } from 'lucide-react';
const serviceIcons = [Search, Network, MessageSquare, Workflow];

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
            Amanah Careers takes care of the time-consuming groundwork behind your career move from researching relevant opportunities and companies to identifying professional contacts and preparing personalised outreach. We bring the research, preparation and coordination together, so you can focus on reviewing opportunities, building connections and moving forward.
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
              <div className={`service-art service-art-${index + 1}`} aria-hidden="true"><i/><i/><i/><i/><i/></div>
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
