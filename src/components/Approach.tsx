import React, { useState } from 'react';
import { MessageSquare, Network, Pause, Play, Search, Workflow } from 'lucide-react';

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
  <svg className="service-illustration" viewBox="0 0 360 260" role="img" aria-label="IT opportunities are researched against experience, career direction, preferences and halal considerations to highlight relevant opportunities.">
    <defs>
      <linearGradient id="service-opportunity-node" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <text x="53" y="20" textAnchor="middle" className="service-svg-stage">JOB MARKET</text>
    <text x="180" y="20" textAnchor="middle" className="service-svg-stage">YOUR CAREER</text>
    <text x="307" y="20" textAnchor="middle" className="service-svg-stage">RELEVANCE</text>

    <path d="M96 57C104 57 101 98 108 98M96 109H108M96 161C104 161 101 143 108 143M96 161C104 161 101 186 108 186M252 98C260 98 257 57 264 57M252 109H264M252 143H264M252 186C260 186 257 161 264 161" className="service-connection" />
    <path d="M96 57C104 57 101 98 108 98M96 109H108M96 161C104 161 101 143 108 143M96 161C104 161 101 186 108 186M252 98C260 98 257 57 264 57M252 109H264M252 143H264M252 186C260 186 257 161 264 161" className="service-signal" />

    <g className="service-opportunity-source">
      <rect x="10" y="39" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node" />
      <path d="M20 50h26M20 58h62M20 66h42" className="service-node-detail" />
      <rect x="10" y="91" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node" />
      <path d="M20 102h30M20 110h60M20 118h40" className="service-node-detail" />
      <rect x="10" y="143" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node" />
      <path d="M20 154h28M20 162h62M20 170h40" className="service-node-detail" />
    </g>

    <rect x="108" y="30" width="144" height="204" rx="12" fill="url(#service-opportunity-node)" className="service-node service-profile" />
    <circle cx="180" cy="55" r="12" className="service-profile-icon" />
    <path d="M159 82c2-12 10-18 21-18s19 6 21 18" className="service-profile-icon" />
    <rect x="116" y="88" width="128" height="23" rx="6" className="service-profile-row service-profile-row-one" />
    <rect x="116" y="123" width="128" height="23" rx="6" className="service-profile-row service-profile-row-two" />
    <rect x="116" y="158" width="128" height="23" rx="6" className="service-profile-row service-profile-row-three" />
    <rect x="108" y="193" width="144" height="23" rx="6" className="service-profile-row service-profile-row-four" />
    <text x="180" y="104" textAnchor="middle" className="service-svg-copy">Experience</text>
    <text x="180" y="139" textAnchor="middle" className="service-svg-copy service-svg-profile-direction">Career direction</text>
    <text x="180" y="174" textAnchor="middle" className="service-svg-copy">Preferences</text>
    <text x="180" y="209" textAnchor="middle" className="service-svg-copy service-svg-copy-halal">Halal considerations</text>

    <g className="service-opportunity-result">
      <rect x="264" y="39" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node service-node-selected service-result-one" />
      <path d="M274 50h26M274 58h62M274 66h42" className="service-node-detail" />
      <rect x="264" y="91" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node service-node-selected service-result-two" />
      <path d="M274 102h30M274 110h60M274 118h40" className="service-node-detail" />
      <rect x="264" y="143" width="86" height="37" rx="8" fill="url(#service-opportunity-node)" className="service-node service-result-muted" />
      <path d="M274 154h28M274 162h62M274 170h40" className="service-node-detail" />
    </g>
  </svg>
);

const DiscoveryIllustration: React.FC = () => (
  <svg className="service-illustration" viewBox="0 0 300 360" role="img" aria-label="Companies, hiring teams and referrals are considered through guidance on the right people, approach and context, leading to a meaningful professional network.">
    <defs>
      <linearGradient id="service-discovery-node" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <text x="150" y="19" textAnchor="middle" className="service-svg-stage">DISCOVER</text>
    <path d="M55 79C55 92 126 88 143 101M150 79v22M245 79c0 13-71 9-88 22M150 218v20" className="service-connection" />
    <path d="M55 79C55 92 126 88 143 101M150 79v22M245 79c0 13-71 9-88 22M150 218v20" className="service-signal service-signal-discovery" />

    <g>
      <rect x="10" y="29" width="90" height="50" rx="9" fill="url(#service-discovery-node)" className="service-node service-discovery-chip service-discovery-chip-one" />
      <rect x="105" y="29" width="90" height="50" rx="9" fill="url(#service-discovery-node)" className="service-node service-discovery-chip service-discovery-chip-two" />
      <rect x="200" y="29" width="90" height="50" rx="9" fill="url(#service-discovery-node)" className="service-node service-discovery-chip service-discovery-chip-three" />
      <text x="55" y="59" textAnchor="middle" className="service-svg-copy">Companies</text>
      <text x="150" y="59" textAnchor="middle" className="service-svg-copy">Hiring teams</text>
      <text x="245" y="59" textAnchor="middle" className="service-svg-copy">Referrals</text>
    </g>

    <rect x="19" y="100" width="262" height="119" rx="13" fill="url(#service-discovery-node)" className="service-node service-strategy-panel" />
    <text x="150" y="124" textAnchor="middle" className="service-svg-stage service-strategy-title">STRATEGISE</text>
    <rect x="34" y="135" width="232" height="21" rx="6" className="service-strategy-row service-strategy-row-one" />
    <rect x="34" y="162" width="232" height="21" rx="6" className="service-strategy-row service-strategy-row-two" />
    <rect x="34" y="189" width="232" height="21" rx="6" className="service-strategy-row service-strategy-row-three" />
    <text x="150" y="150" textAnchor="middle" className="service-svg-copy">Right people</text>
    <text x="150" y="177" textAnchor="middle" className="service-svg-copy">Right approach</text>
    <text x="150" y="204" textAnchor="middle" className="service-svg-copy">Right context</text>

    <text x="150" y="255" textAnchor="middle" className="service-svg-stage">CONNECT</text>
    <path d="M112 279 150 264l39 18-21 25-42-1zM150 264v33M112 279l35 28 42-25" className="service-network-line" />
    <path d="M112 279 150 264l39 18-21 25-42-1zM150 264v33M112 279l35 28 42-25" className="service-network-signal" />
    <circle cx="112" cy="279" r="10" className="service-network-node service-network-node-one" />
    <circle cx="150" cy="264" r="10" className="service-network-node service-network-node-two" />
    <circle cx="189" cy="282" r="10" className="service-network-node service-network-node-three" />
    <circle cx="168" cy="307" r="10" className="service-network-node service-network-node-four" />
    <circle cx="126" cy="306" r="10" className="service-network-node service-network-node-five" />
    <text x="150" y="337" textAnchor="middle" className="service-svg-support">Building meaningful professional connections.</text>
  </svg>
);

const OutreachIllustration: React.FC = () => (
  <svg className="service-illustration" viewBox="0 0 300 400" role="img" aria-label="Your profile, target opportunity and contact context inform four prepared message templates: recruiter outreach, referral request, professional introduction and personalised follow-up.">
    <defs>
      <linearGradient id="service-outreach-node" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <rect x="8" y="15" width="90" height="54" rx="9" fill="url(#service-outreach-node)" className="service-node service-context-input service-context-one" />
    <rect x="105" y="15" width="90" height="54" rx="9" fill="url(#service-outreach-node)" className="service-node service-context-input service-context-two" />
    <rect x="202" y="15" width="90" height="54" rx="9" fill="url(#service-outreach-node)" className="service-node service-context-input service-context-three" />
    <text x="53" y="47" textAnchor="middle" className="service-svg-copy">Your Profile</text>
    <text x="150" y="40" textAnchor="middle" className="service-svg-copy">
      <tspan x="150">Target</tspan><tspan x="150" dy="15">Opportunity</tspan>
    </text>
    <text x="247" y="47" textAnchor="middle" className="service-svg-copy">Contact Context</text>

    <path d="M53 69c0 15 43 12 50 24M150 69v24M247 69c0 15-43 12-50 24" className="service-connection" />
    <path d="M53 69c0 15 43 12 50 24M150 69v24M247 69c0 15-43 12-50 24" className="service-signal service-signal-outreach" />

    <rect x="10" y="94" width="280" height="294" rx="13" fill="url(#service-outreach-node)" className="service-node service-message-panel" />
    <text x="25" y="119" className="service-svg-stage">MESSAGE TEMPLATES</text>
    <path d="M20 128h260" className="service-panel-divider" />

    <g className="service-message-row service-message-row-one">
      <rect x="20" y="138" width="260" height="53" rx="8" className="service-message-surface" />
      <text x="31" y="158" className="service-svg-message-heading">Recruiter Outreach</text>
      <text x="31" y="178" className="service-svg-message">Hello [Recruiter Name],</text>
    </g>
    <g className="service-message-row service-message-row-two">
      <rect x="20" y="199" width="260" height="53" rx="8" className="service-message-surface" />
      <text x="31" y="219" className="service-svg-message-heading">Referral Request</text>
      <text x="31" y="239" className="service-svg-message">Hello [Professional Name],</text>
    </g>
    <g className="service-message-row service-message-row-three">
      <rect x="20" y="260" width="260" height="53" rx="8" className="service-message-surface" />
      <text x="31" y="280" className="service-svg-message-heading">Professional Introduction</text>
      <text x="31" y="300" className="service-svg-message">I'd like to introduce myself...</text>
    </g>
    <g className="service-message-row service-message-row-four">
      <rect x="20" y="321" width="260" height="53" rx="8" className="service-message-surface" />
      <text x="31" y="341" className="service-svg-message-heading">Personalised Follow-up</text>
      <text x="31" y="361" className="service-svg-message">Following up on our conversation...</text>
    </g>
    <text x="150" y="385" textAnchor="middle" className="service-svg-support">Customised · Contextual · Ready to use</text>
  </svg>
);

const CoordinationDesktopIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-desktop" viewBox="0 0 480 340" role="img" aria-label="A connected career-search ecosystem links Aagoi with halal-focused research, strategic networking, tailored resumes, application support, interview preparation, progress and feedback, outreach and follow-ups, and profile positioning.">
    <defs>
      <linearGradient id="service-coordination-node-desktop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <circle cx="240" cy="170" r="80" className="service-ecosystem-ring service-ecosystem-ring-one" />
    <circle cx="240" cy="170" r="101" className="service-ecosystem-ring service-ecosystem-ring-two" />
    <path d="M207 134C187 108 183 84 198 65M273 134c21-26 25-50 9-69M306 158c22-10 42-8 54 4M306 184c24 10 41 16 48 28M273 206c16 20 24 37 17 51M207 206c-17 21-24 38-17 51M174 184c-25 10-43 16-54 28M174 158c-25-10-42-8-56 4" className="service-connection" />
    <path d="M207 134C187 108 183 84 198 65M273 134c21-26 25-50 9-69M306 158c22-10 42-8 54 4M306 184c24 10 41 16 48 28M273 206c16 20 24 37 17 51M207 206c-17 21-24 38-17 51M174 184c-25 10-43 16-54 28M174 158c-25-10-42-8-56 4" className="service-signal service-signal-ecosystem" />

    <g className="service-ecosystem-node service-ecosystem-node-top">
      <rect x="165" y="12" width="150" height="53" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="240" y="34" textAnchor="middle" className="service-svg-ecosystem-label">Halal-Focused</text>
      <text x="240" y="51" textAnchor="middle" className="service-svg-ecosystem-label">Research</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-upper-right">
      <rect x="338" y="40" width="132" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="404" y="62" textAnchor="middle" className="service-svg-ecosystem-label">Strategic</text>
      <text x="404" y="79" textAnchor="middle" className="service-svg-ecosystem-label">Networking</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-right">
      <rect x="354" y="142" width="116" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="412" y="164" textAnchor="middle" className="service-svg-ecosystem-label">Tailored</text>
      <text x="412" y="181" textAnchor="middle" className="service-svg-ecosystem-label">Resumes</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-lower-right">
      <rect x="338" y="246" width="132" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="404" y="268" textAnchor="middle" className="service-svg-ecosystem-label">Application</text>
      <text x="404" y="285" textAnchor="middle" className="service-svg-ecosystem-label">Support</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-bottom">
      <rect x="165" y="275" width="150" height="53" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="240" y="297" textAnchor="middle" className="service-svg-ecosystem-label">Interview</text>
      <text x="240" y="314" textAnchor="middle" className="service-svg-ecosystem-label">Preparation</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-lower-left">
      <rect x="10" y="246" width="132" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="76" y="268" textAnchor="middle" className="service-svg-ecosystem-label">Progress &amp;</text>
      <text x="76" y="285" textAnchor="middle" className="service-svg-ecosystem-label">Feedback</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-left">
      <rect x="10" y="142" width="132" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="76" y="164" textAnchor="middle" className="service-svg-ecosystem-label">Outreach &amp;</text>
      <text x="76" y="181" textAnchor="middle" className="service-svg-ecosystem-label">Follow-ups</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-upper-left">
      <rect x="10" y="40" width="132" height="54" rx="10" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="76" y="62" textAnchor="middle" className="service-svg-ecosystem-label">Profile</text>
      <text x="76" y="79" textAnchor="middle" className="service-svg-ecosystem-label">Positioning</text>
    </g>

    <rect x="174" y="130" width="132" height="80" rx="18" fill="url(#service-coordination-node-desktop)" className="service-node service-career-hub" />
    <text x="240" y="162" textAnchor="middle" className="service-svg-hub-brand">Aagoi</text>
    <text x="240" y="184" textAnchor="middle" className="service-svg-hub-copy">YOUR CAREER SEARCH</text>
  </svg>
);

const CoordinationMobileIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 475" role="img" aria-label="A connected career-search ecosystem links Aagoi with halal-focused research, strategic networking, tailored resumes, application support, interview preparation, progress and feedback, outreach and follow-ups, and profile positioning.">
    <defs>
      <linearGradient id="service-coordination-node-mobile" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <path d="M113 84C79 94 8 83 8 126v262M207 84c34 10 105-1 105 42v262" className="service-connection" />
    <path d="M113 84C79 94 8 83 8 126v262M207 84c34 10 105-1 105 42v262" className="service-signal service-signal-ecosystem" />
    <path d="M8 143h4M8 220h4M8 297h4M8 374h4M308 143h4M308 220h4M308 297h4M308 374h4" className="service-connection" />
    <path d="M8 143h4M8 220h4M8 297h4M8 374h4M308 143h4M308 220h4M308 297h4M308 374h4" className="service-signal service-signal-ecosystem-branches" />

    <circle cx="160" cy="54" r="50" className="service-ecosystem-ring service-ecosystem-ring-one" />
    <circle cx="160" cy="54" r="60" className="service-ecosystem-ring service-ecosystem-ring-two" />
    <rect x="80" y="20" width="160" height="68" rx="17" fill="url(#service-coordination-node-mobile)" className="service-node service-career-hub" />
    <text x="160" y="48" textAnchor="middle" className="service-svg-hub-brand">Aagoi</text>
    <text x="160" y="69" textAnchor="middle" className="service-svg-hub-copy">YOUR CAREER SEARCH</text>

    <g className="service-ecosystem-node service-ecosystem-mobile-one">
      <rect x="12" y="113" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="81" y="139" textAnchor="middle" className="service-svg-ecosystem-label">Halal-Focused</text>
      <text x="81" y="157" textAnchor="middle" className="service-svg-ecosystem-label">Research</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-two">
      <rect x="170" y="113" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="239" y="139" textAnchor="middle" className="service-svg-ecosystem-label">Strategic</text>
      <text x="239" y="157" textAnchor="middle" className="service-svg-ecosystem-label">Networking</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-three">
      <rect x="12" y="190" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="81" y="216" textAnchor="middle" className="service-svg-ecosystem-label">Tailored</text>
      <text x="81" y="234" textAnchor="middle" className="service-svg-ecosystem-label">Resumes</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-four">
      <rect x="170" y="190" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="239" y="216" textAnchor="middle" className="service-svg-ecosystem-label">Application</text>
      <text x="239" y="234" textAnchor="middle" className="service-svg-ecosystem-label">Support</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-five">
      <rect x="12" y="267" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="81" y="293" textAnchor="middle" className="service-svg-ecosystem-label">Interview</text>
      <text x="81" y="311" textAnchor="middle" className="service-svg-ecosystem-label">Preparation</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-six">
      <rect x="170" y="267" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="239" y="293" textAnchor="middle" className="service-svg-ecosystem-label">Progress &amp;</text>
      <text x="239" y="311" textAnchor="middle" className="service-svg-ecosystem-label">Feedback</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-seven">
      <rect x="12" y="344" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="81" y="370" textAnchor="middle" className="service-svg-ecosystem-label">Outreach &amp;</text>
      <text x="81" y="388" textAnchor="middle" className="service-svg-ecosystem-label">Follow-ups</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-mobile-eight">
      <rect x="170" y="344" width="138" height="60" rx="10" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="239" y="370" textAnchor="middle" className="service-svg-ecosystem-label">Profile</text>
      <text x="239" y="388" textAnchor="middle" className="service-svg-ecosystem-label">Positioning</text>
    </g>
    <text x="160" y="445" textAnchor="middle" className="service-svg-support">Connected support throughout your career search.</text>
  </svg>
);

const ServiceIllustration: React.FC<{ kind: ServiceKind }> = ({ kind }) => {
  if (kind === 'opportunity') return <OpportunityIllustration />;
  if (kind === 'discovery') return <DiscoveryIllustration />;
  if (kind === 'outreach') return <OutreachIllustration />;
  return (
    <>
      <CoordinationDesktopIllustration />
      <CoordinationMobileIllustration />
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
      'We identify relevant companies, hiring professionals and potential referral connections, while guiding you on how to build and approach your professional network more strategically and effectively.',
    note: 'Connect with purpose, not just volume.',
    kind: 'discovery',
    Icon: Network,
  },
  {
    num: '03',
    title: 'Personalised Outreach & Communication',
    description:
      'We guide you on how to approach professional contacts effectively and prepare customised, ready-to-use message templates for introductions, recruiter outreach, referral requests and follow-ups, tailored to your profile and target opportunities.',
    note: 'The right message. The right approach.',
    kind: 'outreach',
    Icon: MessageSquare,
  },
  {
    num: '04',
    title: 'Comprehensive Career Search Support',
    description:
      'From halal-focused opportunity research and strategic networking to tailored resumes, profile positioning, application support, follow-ups and interview preparation, we bring together the different aspects of your career search through ongoing personalised support and coordination.',
    note: 'Connected support. A more focused career journey.',
    kind: 'coordination',
    Icon: Workflow,
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const { Icon } = service;
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <article className="service-card group" data-motion-paused={motionPaused}>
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
        <button
          type="button"
          className="service-motion-toggle"
          aria-label={`${motionPaused ? 'Resume' : 'Pause'} ${service.title} illustration animation`}
          aria-pressed={motionPaused}
          onClick={() => setMotionPaused((paused) => !paused)}
        >
          {motionPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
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
            We bring together halal-focused opportunity research, strategic networking, personalised preparation and ongoing career support to help you pursue opportunities that align with your experience, goals and values.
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
