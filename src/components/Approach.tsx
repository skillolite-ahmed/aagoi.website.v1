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

const OpportunityIllustration: React.FC = () => (
  <>
    <svg className="service-illustration service-illustration-desktop" viewBox="0 0 440 180" role="img" aria-label="Job market opportunities are considered against experience, career direction, preferences and halal considerations to highlight relevant opportunities.">
      <defs>
        <linearGradient id="service-opportunity-node-desktop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <text x="66" y="18" textAnchor="middle" className="service-svg-stage">JOB MARKET</text>
      <text x="220" y="18" textAnchor="middle" className="service-svg-stage">YOUR CAREER</text>
      <text x="374" y="18" textAnchor="middle" className="service-svg-stage">RELEVANCE</text>
      <path d="M116 56H142M116 108H142M298 56H324M298 108H324" className="service-connection" />
      <path d="M116 56H142M116 108H142M298 56H324M298 108H324" className="service-signal" />
      <rect x="16" y="38" width="100" height="36" rx="7" fill="url(#service-opportunity-node-desktop)" className="service-node" />
      <path d="M25 49h32M25 57h73M25 65h48" className="service-node-detail" />
      <rect x="16" y="90" width="100" height="36" rx="7" fill="url(#service-opportunity-node-desktop)" className="service-node" />
      <path d="M25 101h38M25 109h73M25 117h48" className="service-node-detail" />
      <rect x="142" y="29" width="156" height="130" rx="11" fill="url(#service-opportunity-node-desktop)" className="service-node service-profile" />
      <circle cx="220" cy="43" r="5" className="service-profile-icon" />
      <path d="M208 57c2-7 6-10 12-10s10 3 12 10" className="service-profile-icon" />
      <rect x="152" y="63" width="136" height="20" rx="5" className="service-profile-row service-profile-row-one" />
      <rect x="152" y="86" width="136" height="20" rx="5" className="service-profile-row service-profile-row-two" />
      <rect x="152" y="109" width="136" height="20" rx="5" className="service-profile-row service-profile-row-three" />
      <rect x="152" y="132" width="136" height="20" rx="5" className="service-profile-row service-profile-row-four" />
      <text x="220" y="77" textAnchor="middle" className="service-svg-copy">Experience</text>
      <text x="220" y="100" textAnchor="middle" className="service-svg-copy service-svg-profile-direction">Career direction</text>
      <text x="220" y="123" textAnchor="middle" className="service-svg-copy">Preferences</text>
      <text x="220" y="146" textAnchor="middle" className="service-svg-copy service-svg-copy-halal">Halal considerations</text>
      <g className="service-opportunity-result">
        <rect x="324" y="38" width="100" height="36" rx="7" fill="url(#service-opportunity-node-desktop)" className="service-node service-node-selected service-result-one" />
        <path d="M333 49h30M333 57h73M333 65h48" className="service-node-detail" />
        <rect x="324" y="90" width="100" height="36" rx="7" fill="url(#service-opportunity-node-desktop)" className="service-node service-node-selected service-result-two" />
        <path d="M333 101h36M333 109h73M333 117h48" className="service-node-detail" />
      </g>
    </svg>
    <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 180" role="img" aria-label="Job market opportunities are considered against experience, career direction, preferences and halal considerations to highlight relevant opportunities.">
      <defs>
        <linearGradient id="service-opportunity-node-mobile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <text x="43" y="16" textAnchor="middle" className="service-svg-stage service-svg-opportunity-stage" style={{ fontSize: 11 }}>JOB MARKET</text>
      <text x="160" y="16" textAnchor="middle" className="service-svg-stage">YOUR CAREER</text>
      <text x="278" y="16" textAnchor="middle" className="service-svg-stage service-svg-opportunity-stage" style={{ fontSize: 11 }}>RELEVANCE</text>
      <path d="M68 55H80M68 105H80M240 55H252M240 105H252" className="service-connection" />
      <path d="M68 55H80M68 105H80M240 55H252M240 105H252" className="service-signal" />
      <rect x="5" y="40" width="63" height="30" rx="6" fill="url(#service-opportunity-node-mobile)" className="service-node" />
      <path d="M12 49h20M12 55h48M12 62h33" className="service-node-detail" />
      <rect x="5" y="90" width="63" height="30" rx="6" fill="url(#service-opportunity-node-mobile)" className="service-node" />
      <path d="M12 99h25M12 105h48M12 112h33" className="service-node-detail" />
      <rect x="80" y="27" width="160" height="130" rx="10" fill="url(#service-opportunity-node-mobile)" className="service-node service-profile" />
      <circle cx="160" cy="40" r="4.5" className="service-profile-icon" />
      <path d="M150 52c2-6 5-9 10-9s8 3 10 9" className="service-profile-icon" />
      <rect x="90" y="58" width="140" height="21" rx="5" className="service-profile-row service-profile-row-one" />
      <rect x="90" y="82" width="140" height="21" rx="5" className="service-profile-row service-profile-row-two" />
      <rect x="90" y="106" width="140" height="21" rx="5" className="service-profile-row service-profile-row-three" />
      <rect x="90" y="130" width="140" height="21" rx="5" className="service-profile-row service-profile-row-four" />
      <text x="160" y="73" textAnchor="middle" className="service-svg-copy">Experience</text>
      <text x="160" y="97" textAnchor="middle" className="service-svg-copy service-svg-profile-direction">Career direction</text>
      <text x="160" y="121" textAnchor="middle" className="service-svg-copy">Preferences</text>
      <text x="160" y="145" textAnchor="middle" className="service-svg-copy service-svg-copy-halal">Halal considerations</text>
      <g className="service-opportunity-result">
        <rect x="252" y="40" width="63" height="30" rx="6" fill="url(#service-opportunity-node-mobile)" className="service-node service-node-selected service-result-one" />
        <path d="M259 49h20M259 55h48M259 62h33" className="service-node-detail" />
        <rect x="252" y="90" width="63" height="30" rx="6" fill="url(#service-opportunity-node-mobile)" className="service-node service-node-selected service-result-two" />
        <path d="M259 99h25M259 105h48M259 112h33" className="service-node-detail" />
      </g>
    </svg>
  </>
);

const DiscoveryIllustration: React.FC = () => (
  <>
    <svg className="service-illustration service-illustration-desktop" viewBox="0 0 440 180" role="img" aria-label="Discover companies, hiring teams and referrals; strategise around the right people, approach and context; connect through a meaningful professional network.">
      <defs>
        <linearGradient id="service-discovery-node-desktop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <text x="66" y="17" textAnchor="middle" className="service-svg-stage">DISCOVER</text>
      <text x="220" y="17" textAnchor="middle" className="service-svg-stage">STRATEGISE</text>
      <text x="374" y="17" textAnchor="middle" className="service-svg-stage">CONNECT</text>
      <path d="M126 49H137L150 53.5M126 85H150M126 121H137L150 117.5M290 86H342" className="service-connection" />
      <path d="M126 49H137L150 53.5M126 85H150M126 121H137L150 117.5M290 86H342" className="service-signal service-signal-discovery" />
      <rect x="6" y="35" width="120" height="28" rx="7" fill="url(#service-discovery-node-desktop)" className="service-node service-discovery-chip service-discovery-chip-one" />
      <rect x="6" y="71" width="120" height="28" rx="7" fill="url(#service-discovery-node-desktop)" className="service-node service-discovery-chip service-discovery-chip-two" />
      <rect x="6" y="107" width="120" height="28" rx="7" fill="url(#service-discovery-node-desktop)" className="service-node service-discovery-chip service-discovery-chip-three" />
      <text x="66" y="54" textAnchor="middle" className="service-svg-copy">Companies</text>
      <text x="66" y="90" textAnchor="middle" className="service-svg-copy">Hiring teams</text>
      <text x="66" y="126" textAnchor="middle" className="service-svg-copy">Referrals</text>
      <rect x="150" y="30" width="140" height="112" rx="10" fill="url(#service-discovery-node-desktop)" className="service-node service-strategy-panel" />
      <rect x="160" y="41" width="120" height="25" rx="6" className="service-strategy-row service-strategy-row-one" />
      <rect x="160" y="73" width="120" height="25" rx="6" className="service-strategy-row service-strategy-row-two" />
      <rect x="160" y="105" width="120" height="25" rx="6" className="service-strategy-row service-strategy-row-three" />
      <text x="220" y="58" textAnchor="middle" className="service-svg-copy">Right people</text>
      <text x="220" y="90" textAnchor="middle" className="service-svg-copy">Right approach</text>
      <text x="220" y="122" textAnchor="middle" className="service-svg-copy">Right context</text>
      <path d="M348 86L392 61M348 86L392 111" className="service-network-line" />
      <path d="M348 86L392 61M348 86L392 111" className="service-network-signal" />
      <circle cx="348" cy="86" r="6" className="service-network-node service-network-node-one" />
      <circle cx="392" cy="61" r="6" className="service-network-node service-network-node-two" />
      <circle cx="392" cy="111" r="6" className="service-network-node service-network-node-three" />
      <text x="220" y="166" textAnchor="middle" className="service-svg-support">Building meaningful professional connections.</text>
    </svg>
    <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 190" role="img" aria-label="Discover companies, hiring teams and referrals; strategise around the right people, approach and context; connect through a meaningful professional network.">
      <defs>
        <linearGradient id="service-discovery-node-mobile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <text x="50" y="17" textAnchor="middle" className="service-svg-stage">DISCOVER</text>
      <text x="160" y="17" textAnchor="middle" className="service-svg-stage">STRATEGISE</text>
      <text x="270" y="17" textAnchor="middle" className="service-svg-stage">CONNECT</text>
      <path d="M92 49.5L104 51.5M92 83.5H104M92 117.5L104 115.5M216 84H237.5" className="service-connection" />
      <path d="M92 49.5L104 51.5M92 83.5H104M92 117.5L104 115.5M216 84H237.5" className="service-signal service-signal-discovery" />
      <rect x="8" y="36" width="84" height="27" rx="6" fill="url(#service-discovery-node-mobile)" className="service-node service-discovery-chip service-discovery-chip-one" />
      <rect x="8" y="70" width="84" height="27" rx="6" fill="url(#service-discovery-node-mobile)" className="service-node service-discovery-chip service-discovery-chip-two" />
      <rect x="8" y="104" width="84" height="27" rx="6" fill="url(#service-discovery-node-mobile)" className="service-node service-discovery-chip service-discovery-chip-three" />
      <text x="50" y="54" textAnchor="middle" className="service-svg-copy">Companies</text>
      <text x="50" y="88" textAnchor="middle" className="service-svg-copy">Hiring teams</text>
      <text x="50" y="122" textAnchor="middle" className="service-svg-copy">Referrals</text>
      <rect x="104" y="30" width="112" height="108" rx="9" fill="url(#service-discovery-node-mobile)" className="service-node service-strategy-panel" />
      <rect x="111" y="39" width="98" height="25" rx="5" className="service-strategy-row service-strategy-row-one" />
      <rect x="111" y="71" width="98" height="25" rx="5" className="service-strategy-row service-strategy-row-two" />
      <rect x="111" y="103" width="98" height="25" rx="5" className="service-strategy-row service-strategy-row-three" />
      <text x="160" y="56" textAnchor="middle" className="service-svg-copy">Right people</text>
      <text x="160" y="88" textAnchor="middle" className="service-svg-copy">Right approach</text>
      <text x="160" y="120" textAnchor="middle" className="service-svg-copy">Right context</text>
      <path d="M243 84L290 60M243 84L290 108" className="service-network-line" />
      <path d="M243 84L290 60M243 84L290 108" className="service-network-signal" />
      <circle cx="243" cy="84" r="5.5" className="service-network-node service-network-node-one" />
      <circle cx="290" cy="60" r="5.5" className="service-network-node service-network-node-two" />
      <circle cx="290" cy="108" r="5.5" className="service-network-node service-network-node-three" />
      <text x="160" y="170" textAnchor="middle" className="service-svg-support">Building meaningful professional connections.</text>
    </svg>
  </>
);

const OutreachDesktopIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-desktop" viewBox="0 0 440 200" role="img" aria-label="Your profile, target opportunities and professional contacts connect to a personalised communication strategy. Purposeful, personalised and professional.">
    <defs>
      <linearGradient id="service-outreach-node-desktop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <rect x="20" y="10" width="120" height="36" rx="7" fill="url(#service-outreach-node-desktop)" className="service-node service-context-input service-context-one" />
    <rect x="160" y="10" width="120" height="36" rx="7" fill="url(#service-outreach-node-desktop)" className="service-node service-context-input service-context-two" />
    <rect x="300" y="10" width="120" height="36" rx="7" fill="url(#service-outreach-node-desktop)" className="service-node service-context-input service-context-three" />
    <text x="80" y="33" textAnchor="middle" className="service-svg-copy">Your Profile</text>
    <text x="220" y="27" textAnchor="middle" className="service-svg-copy">
      <tspan x="220">Target</tspan><tspan x="220" dy="13">Opportunities</tspan>
    </text>
    <text x="360" y="27" textAnchor="middle" className="service-svg-copy">
      <tspan x="360">Professional</tspan><tspan x="360" dy="13">Contacts</tspan>
    </text>
    <path d="M80 46v13c0 5 7 7 13 7M220 46v20M360 46v13c0 5-7 7-13 7" className="service-connection" />
    <path d="M80 46v13c0 5 7 7 13 7M220 46v20M360 46v13c0 5-7 7-13 7" className="service-signal service-signal-outreach" />
    <rect x="25" y="66" width="390" height="104" rx="11" fill="url(#service-outreach-node-desktop)" className="service-node service-message-panel" />
    <text x="220" y="113" textAnchor="middle" className="service-svg-stage service-strategy-title">
      <tspan x="220">PERSONALISED</tspan>
      <tspan x="220" dy="23">COMMUNICATION STRATEGY</tspan>
    </text>
    <text x="220" y="190" textAnchor="middle" className="service-svg-support">Purposeful · Personalised · Professional</text>
  </svg>
);

const OutreachMobileIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 210" role="img" aria-label="Your profile, target opportunities and professional contacts connect to a personalised communication strategy. Purposeful, personalised and professional.">
    <defs>
      <linearGradient id="service-outreach-node-mobile" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-one" />
    <rect x="113" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-two" />
    <rect x="218" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-three" />
    <text x="55" y="32" textAnchor="middle" className="service-svg-copy service-svg-input-label" style={{ fontSize: 12.5 }}>Your Profile</text>
    <text x="160" y="23" textAnchor="middle" className="service-svg-copy service-svg-input-label" style={{ fontSize: 12.5 }}>
      <tspan x="160">Target</tspan><tspan x="160" dy="13">Opportunities</tspan>
    </text>
    <text x="265" y="23" textAnchor="middle" className="service-svg-copy service-svg-input-label" style={{ fontSize: 12.5 }}>
      <tspan x="265">Professional</tspan><tspan x="265" dy="13">Contacts</tspan>
    </text>
    <path d="M55 46v9c0 4 6 6 12 6M160 46v15M265 46v9c0 4-6 6-12 6" className="service-connection" />
    <path d="M55 46v9c0 4 6 6 12 6M160 46v15M265 46v9c0 4-6 6-12 6" className="service-signal service-signal-outreach" />
    <rect x="8" y="61" width="304" height="118" rx="9" fill="url(#service-outreach-node-mobile)" className="service-node service-message-panel" />
    <text x="160" y="115" textAnchor="middle" className="service-svg-stage service-strategy-title">
      <tspan x="160">PERSONALISED</tspan>
      <tspan x="160" dy="23">COMMUNICATION STRATEGY</tspan>
    </text>
    <text x="160" y="201" textAnchor="middle" className="service-svg-support">Purposeful · Personalised · Professional</text>
  </svg>
);

const OutreachIllustration: React.FC = () => (
  <>
    <OutreachDesktopIllustration />
    <OutreachMobileIllustration />
  </>
);

const CoordinationIllustration: React.FC<{ mobile?: boolean }> = ({ mobile = false }) => {
  const width = mobile ? 320 : 440;
  const center = width / 2;
  const sideWidth = mobile ? 102 : 132;
  const left = 5;
  const right = width - sideWidth - 5;
  const radius = mobile ? 39 : 48;
  const gradientId = `service-coordination-node-${mobile ? 'mobile' : 'desktop'}`;
  const nodes = [
    { x: left, y: 12, lines: ['Career', 'Preparation'], phase: 'one' },
    { x: right, y: 12, lines: ['Application', 'Support'], phase: 'two' },
    { x: left, y: 115, lines: ['Interview', 'Preparation'], phase: 'three' },
    { x: right, y: 115, lines: ['Progress &', 'Feedback'], phase: 'four' },
  ];
  const paths = `M${left + sideWidth} 35L${center} 86M${right} 35L${center} 86M${left + sideWidth} 138L${center} 86M${right} 138L${center} 86`;
  return (
    <svg className={`service-illustration service-illustration-${mobile ? 'mobile' : 'desktop'}`} viewBox={`0 0 ${width} 180`} role="img" aria-label="Aagoi coordinates career preparation, application support, interview preparation, and progress and feedback.">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <path d={paths} className="service-connection" />
      <path d={paths} className="service-signal service-signal-ecosystem" />
      {nodes.map(({ x, y, lines, phase }) => (
        <g className={`service-ecosystem-node service-ecosystem-node-${phase}`} key={phase}>
          <rect x={x} y={y} width={sideWidth} height="46" rx="8" fill={`url(#${gradientId})`} className="service-node" />
          <text x={x + sideWidth / 2} y={y + 18} textAnchor="middle" className="service-svg-ecosystem-label">{lines[0]}</text>
          <text x={x + sideWidth / 2} y={y + 34} textAnchor="middle" className="service-svg-ecosystem-label">{lines[1]}</text>
        </g>
      ))}
      <circle cx={center} cy="86" r={radius} fill={`url(#${gradientId})`} className="service-node service-career-hub" />
      <text x={center} y="83" textAnchor="middle" className="service-svg-hub-brand">Aagoi</text>
      <text x={center} y="98" textAnchor="middle" className="service-svg-hub-copy" style={{ fontSize: mobile ? 8 : 9, letterSpacing: 0 }}>COORDINATION</text>
    </svg>
  );
};

const ServiceIllustration: React.FC<{ kind: ServiceKind }> = ({ kind }) => {
  if (kind === 'opportunity') return <OpportunityIllustration />;
  if (kind === 'discovery') return <DiscoveryIllustration />;
  if (kind === 'outreach') return <OutreachIllustration />;
  return (
    <>
      <CoordinationIllustration />
      <CoordinationIllustration mobile />
    </>
  );
};

const services: Service[] = [
  {
    num: '01',
    title: 'Halal-Focused Opportunity Research',
    description:
      'We research relevant IT opportunities based on your experience, career goals and halal employment preferences, considering both company activities and role responsibilities.',
    note: 'Relevant opportunities. Informed decisions.',
    kind: 'opportunity',
    Icon: Search,
  },
  {
    num: '02',
    title: 'Strategic Networking & Contact Discovery',
    description:
      'We identify relevant companies, hiring professionals and potential referral connections, helping you build a more focused and meaningful professional network.',
    note: 'Connect with purpose, not just volume.',
    kind: 'discovery',
    Icon: Network,
  },
  {
    num: '03',
    title: 'Personalised Communication Strategy',
    description:
      'We support your professional outreach through personalised communication strategies, helping you approach relevant contacts with greater clarity and confidence.',
    note: 'The right message. The right approach.',
    kind: 'outreach',
    Icon: MessageSquare,
  },
  {
    num: '04',
    title: 'Comprehensive Career Search Support',
    description:
      'We coordinate your career search through personalised preparation, application guidance, progress tracking and ongoing professional support.',
    note: 'Connected support. Structured progress.',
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
      <div className={`service-art service-art-${service.kind}`}>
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
        <div className="max-w-3xl mx-auto space-y-4 mb-10 sm:mb-12 lg:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            We Do the Groundwork. You Take the Next Step.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            Focused research, personalised preparation and ongoing support for your next career move.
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
