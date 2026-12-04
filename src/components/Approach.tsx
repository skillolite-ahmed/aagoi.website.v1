import React from 'react';
import { MessageSquare, Network, Search, Workflow } from 'lucide-react';

type ServiceKind = 'opportunity' | 'discovery' | 'outreach' | 'coordination';

type Service = {
  num: string;
  title: string;
  description: string;
  note: string;
  kind: ServiceKind;
  Icon: typeof Search;
};

const ServiceIllustration: React.FC<{ kind: ServiceKind }> = ({ kind }) => {
  const common = {
    className: 'service-illustration',
    viewBox: '0 0 360 128',
    fill: 'none',
    role: 'presentation',
  } as const;

  if (kind === 'opportunity') {
    return (
      <svg {...common}>
        <rect x="36" y="23" width="100" height="82" rx="10" className="illustration-card" />
        <rect x="48" y="36" width="40" height="5" rx="2.5" className="illustration-muted-line" />
        <path d="M49 53h70M49 63h54M49 78h36" className="illustration-copy" />
        <rect x="130" y="15" width="104" height="92" rx="11" className="illustration-card illustration-card-featured" />
        <rect x="143" y="29" width="48" height="5" rx="2.5" className="illustration-blue-fill" />
        <path d="M144 47h75M144 58h61M144 72h48" className="illustration-copy" />
        <rect x="143" y="84" width="76" height="14" rx="7" className="illustration-teal-fill" />
        <path d="m151 91 3 3 5-6" className="illustration-check" />
        <path d="M196 91h16" className="illustration-teal-line" />
        <rect x="228" y="31" width="96" height="72" rx="10" className="illustration-card" />
        <rect x="241" y="44" width="42" height="5" rx="2.5" className="illustration-muted-line" />
        <path d="M242 61h66M242 71h49M242 84h34" className="illustration-copy" />
        <path d="M18 64h324" className="illustration-baseline" />
        <path d="M134 18v86" className="illustration-scan motion-animation" />
      </svg>
    );
  }

  if (kind === 'discovery') {
    return (
      <svg {...common}>
        <path d="M180 63 89 29M180 63l91-34M180 63 94 104M180 63l86 41" className="illustration-network-base" />
        <path d="M180 63 89 29M180 63l91-34M180 63 94 104M180 63l86 41" className="illustration-network motion-animation" />
        <rect x="145" y="35" width="70" height="56" rx="13" className="illustration-card-featured" />
        <path d="M161 57v-6a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v25h-38V57ZM157 79h46M168 56h24M168 64h18" className="illustration-hub-detail" />
        <circle cx="89" cy="29" r="20" className="illustration-node-ring" />
        <circle cx="271" cy="29" r="20" className="illustration-node-ring" />
        <circle cx="94" cy="104" r="20" className="illustration-node-ring" />
        <circle cx="266" cy="104" r="20" className="illustration-node-ring" />
        <circle cx="89" cy="29" r="4" className="illustration-teal-fill" />
        <circle cx="271" cy="29" r="4" className="illustration-teal-fill" />
        <circle cx="94" cy="104" r="4" className="illustration-teal-fill" />
        <circle cx="266" cy="104" r="4" className="illustration-teal-fill" />
        <text x="89" y="58" textAnchor="middle" className="illustration-label">HR</text>
        <text x="271" y="58" textAnchor="middle" className="illustration-label">RECRUITER</text>
        <text x="94" y="80" textAnchor="middle" className="illustration-label">COMPANY</text>
        <text x="266" y="80" textAnchor="middle" className="illustration-label">REFERRAL</text>
        <circle cx="180" cy="63" r="4" className="illustration-pulse motion-animation" />
      </svg>
    );
  }

  if (kind === 'outreach') {
    return (
      <svg {...common}>
        <rect x="60" y="13" width="240" height="102" rx="13" className="illustration-message-panel" />
        <path d="M60 39h240" className="illustration-panel-divider" />
        <circle cx="77" cy="26" r="3" className="illustration-teal-fill" />
        <circle cx="88" cy="26" r="3" className="illustration-blue-fill" />
        <text x="105" y="29" className="illustration-eyebrow">MESSAGE DRAFT</text>
        <rect x="78" y="51" width="151" height="22" rx="9" className="illustration-bubble motion-animation" />
        <path d="M92 60h84M92 66h61" className="illustration-message-line" />
        <rect x="144" y="80" width="135" height="20" rx="9" className="illustration-bubble illustration-bubble-teal motion-animation" />
        <path d="M158 88h70M158 94h49" className="illustration-message-line" />
        <circle cx="286" cy="91" r="14" className="illustration-review" />
        <path d="m280 91 4 4 8-9" className="illustration-review-check" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M70 62h218" className="illustration-workflow-track" />
      <path d="M70 62h218" className="illustration-workflow-progress motion-animation" />
      <rect x="42" y="34" width="82" height="56" rx="12" className="illustration-step" />
      <rect x="139" y="34" width="82" height="56" rx="12" className="illustration-step illustration-step-active" />
      <rect x="236" y="34" width="82" height="56" rx="12" className="illustration-step" />
      <circle cx="61" cy="52" r="5" className="illustration-blue-fill" />
      <path d="M73 51h37M59 66h48M59 75h34" className="illustration-step-copy" />
      <path d="m155 53 5 5 10-12M181 52h26M155 69h51M155 77h36" className="illustration-step-active-copy" />
      <circle cx="254" cy="52" r="5" className="illustration-teal-fill" />
      <path d="M266 51h38M252 66h49M252 75h34" className="illustration-step-copy" />
      <circle cx="83" cy="103" r="3" className="illustration-step-dot" />
      <circle cx="180" cy="103" r="3" className="illustration-step-dot motion-animation" />
      <circle cx="277" cy="103" r="3" className="illustration-step-dot" />
      <text x="83" y="25" textAnchor="middle" className="illustration-label">OPPORTUNITIES</text>
      <text x="180" y="25" textAnchor="middle" className="illustration-label">OUTREACH</text>
      <text x="277" y="25" textAnchor="middle" className="illustration-label">FOLLOW-UP</text>
    </svg>
  );
};

const services: Service[] = [
  {
    num: '01',
    title: 'Opportunity Research',
    description:
      'We actively research job opportunities aligned with your experience, career goals, preferences and target roles focusing on relevance rather than simply collecting vacancies.',
    note: 'Relevant opportunities, thoughtfully identified.',
    kind: 'opportunity',
    Icon: Search,
  },
  {
    num: '02',
    title: 'Company & Contact Discovery',
    description:
      'Beyond job listings, we explore suitable companies and identify relevant HR professionals, recruiters and potential referral connections to help you approach opportunities more strategically.',
    note: 'Know where to look and whom to approach.',
    kind: 'discovery',
    Icon: Network,
  },
  {
    num: '03',
    title: 'Personalised Outreach Preparation',
    description:
      'We prepare tailored outreach messages based on the opportunity and contact. You receive ready-to-use messages to review and send through your own professional accounts.',
    note: 'The groundwork prepared. The connection remains yours.',
    kind: 'outreach',
    Icon: MessageSquare,
  },
  {
    num: '04',
    title: 'Career Search Coordination',
    description:
      'We organise opportunities, contacts, outreach progress and follow-up actions, while providing profile, resume and application support where relevant throughout your career search.',
    note: 'An organised search. A clearer path forward.',
    kind: 'coordination',
    Icon: Workflow,
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const { Icon } = service;
  return (
    <article className="service-card group">
      <div className="service-body">
        <div className="service-top">
          <span className="service-icon" aria-hidden="true">
            <Icon size={22} strokeWidth={1.8} />
          </span>
          <span className="service-number">{service.num}</span>
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
      </div>
      <div className={`service-art service-art-${service.kind}`} aria-hidden="true">
        <ServiceIllustration kind={service.kind} />
      </div>
      <div className="service-footer">
        <span className="service-note">{service.note}</span>
      </div>
    </article>
  );
};

export const Approach: React.FC = () => {
  return (
    <section id="approach" className="py-16 sm:py-20 lg:py-24 bg-[#F4F8FC] border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="service-grid">
          {services.map((service) => (
            <ServiceCard key={service.num} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};
