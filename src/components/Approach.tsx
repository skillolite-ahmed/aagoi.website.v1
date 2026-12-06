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
      <path d="M116 56H142M116 108H142M298 56H324M298 108H324M298 150H324" className="service-connection" />
      <path d="M116 56H142M116 108H142M298 56H324M298 108H324M298 150H324" className="service-signal" />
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
        <rect x="324" y="142" width="100" height="25" rx="7" fill="url(#service-opportunity-node-desktop)" className="service-node service-result-muted" />
        <path d="M333 151h28M333 159h72" className="service-node-detail" />
      </g>
    </svg>
    <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 180" role="img" aria-label="Job market opportunities are considered against experience, career direction, preferences and halal considerations to highlight relevant opportunities.">
      <defs>
        <linearGradient id="service-opportunity-node-mobile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <text x="43" y="16" textAnchor="middle" className="service-svg-stage service-svg-opportunity-stage">JOB MARKET</text>
      <text x="160" y="16" textAnchor="middle" className="service-svg-stage">YOUR CAREER</text>
      <text x="278" y="16" textAnchor="middle" className="service-svg-stage service-svg-opportunity-stage">RELEVANCE</text>
      <path d="M68 55H80M68 105H80M240 55H252M240 105H252M240 149H252" className="service-connection" />
      <path d="M68 55H80M68 105H80M240 55H252M240 105H252M240 149H252" className="service-signal" />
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
        <rect x="252" y="139" width="63" height="22" rx="6" fill="url(#service-opportunity-node-mobile)" className="service-node service-result-muted" />
        <path d="M259 145h20M259 153h48" className="service-node-detail" />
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
      <path d="M126 53H150M126 85H150M126 117H150M290 85H321" className="service-connection" />
      <path d="M126 53H150M126 85H150M126 117H150M290 85H321" className="service-signal service-signal-discovery" />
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
      <path d="M340 50 365 37l27 20-14 26-31-1zM365 37v46M340 50l38 33 14-26" className="service-network-line" />
      <path d="M340 50 365 37l27 20-14 26-31-1zM365 37v46M340 50l38 33 14-26" className="service-network-signal" />
      <circle cx="340" cy="50" r="6" className="service-network-node service-network-node-one" />
      <circle cx="365" cy="37" r="6" className="service-network-node service-network-node-two" />
      <circle cx="392" cy="57" r="6" className="service-network-node service-network-node-three" />
      <circle cx="378" cy="83" r="6" className="service-network-node service-network-node-four" />
      <circle cx="347" cy="82" r="6" className="service-network-node service-network-node-five" />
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
      <path d="M92 52h12M92 83h12M92 114h12M216 83h13" className="service-connection" />
      <path d="M92 52h12M92 83h12M92 114h12M216 83h13" className="service-signal service-signal-discovery" />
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
      <path d="M245 57 270 42l27 19-16 30-29-1zM270 42v48M245 57l36 33 16-29" className="service-network-line" />
      <path d="M245 57 270 42l27 19-16 30-29-1zM270 42v48M245 57l36 33 16-29" className="service-network-signal" />
      <circle cx="245" cy="57" r="5.5" className="service-network-node service-network-node-one" />
      <circle cx="270" cy="42" r="5.5" className="service-network-node service-network-node-two" />
      <circle cx="297" cy="61" r="5.5" className="service-network-node service-network-node-three" />
      <circle cx="281" cy="91" r="5.5" className="service-network-node service-network-node-four" />
      <circle cx="252" cy="90" r="5.5" className="service-network-node service-network-node-five" />
      <text x="160" y="170" textAnchor="middle" className="service-svg-support">Building meaningful professional connections.</text>
    </svg>
  </>
);

const OutreachDesktopIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-desktop" viewBox="0 0 440 200" role="img" aria-label="Your profile, target opportunity and contact context inform four sequential message templates: recruiter outreach, referral request, professional introduction and personalised follow-up.">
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
      <tspan x="220">Target</tspan><tspan x="220" dy="13">Opportunity</tspan>
    </text>
    <text x="360" y="33" textAnchor="middle" className="service-svg-copy">Contact Context</text>
    <path d="M80 46v13c0 5 7 7 13 7M220 46v20M360 46v13c0 5-7 7-13 7" className="service-connection" />
    <path d="M80 46v13c0 5 7 7 13 7M220 46v20M360 46v13c0 5-7 7-13 7" className="service-signal service-signal-outreach" />
    <rect x="25" y="66" width="390" height="104" rx="11" fill="url(#service-outreach-node-desktop)" className="service-node service-message-panel" />
    <text x="42" y="86" className="service-svg-stage">MESSAGE TEMPLATE</text>
    <path d="M40 94h360" className="service-panel-divider" />
    <g className="service-message-row service-message-row-one">
      <text x="46" y="119" className="service-svg-message-heading">Recruiter Outreach</text>
      <text x="46" y="145" className="service-svg-message">Hello [Recruiter Name],</text>
    </g>
    <g className="service-message-row service-message-row-two">
      <text x="46" y="119" className="service-svg-message-heading">Referral Request</text>
      <text x="46" y="145" className="service-svg-message">Hello [Professional Name],</text>
    </g>
    <g className="service-message-row service-message-row-three">
      <text x="46" y="119" className="service-svg-message-heading">Professional Introduction</text>
      <text x="46" y="145" className="service-svg-message">I'd like to introduce myself...</text>
    </g>
    <g className="service-message-row service-message-row-four">
      <text x="46" y="119" className="service-svg-message-heading">Personalised Follow-up</text>
      <text x="46" y="145" className="service-svg-message">Following up on our conversation...</text>
    </g>
    <g className="service-message-static">
      <text x="48" y="115" className="service-svg-message-heading">Recruiter Outreach</text>
      <text x="240" y="115" className="service-svg-message-heading">Referral Request</text>
      <text x="48" y="145" className="service-svg-message-heading">Professional Introduction</text>
      <text x="240" y="145" className="service-svg-message-heading">Personalised Follow-up</text>
    </g>
    <text x="220" y="190" textAnchor="middle" className="service-svg-support">Customised · Contextual · Ready to use</text>
  </svg>
);

const OutreachMobileIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 210" role="img" aria-label="Your profile, target opportunity and contact context inform four sequential message templates: recruiter outreach, referral request, professional introduction and personalised follow-up.">
    <defs>
      <linearGradient id="service-outreach-node-mobile" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" /><stop offset=".5" stopColor="#18384D" /><stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-one" />
    <rect x="113" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-two" />
    <rect x="218" y="8" width="94" height="38" rx="6" fill="url(#service-outreach-node-mobile)" className="service-node service-context-input service-context-three" />
    <text x="55" y="32" textAnchor="middle" className="service-svg-copy service-svg-input-label">Your Profile</text>
    <text x="160" y="23" textAnchor="middle" className="service-svg-copy service-svg-input-label">
      <tspan x="160">Target</tspan><tspan x="160" dy="13">Opportunity</tspan>
    </text>
    <text x="265" y="23" textAnchor="middle" className="service-svg-copy service-svg-input-label">
      <tspan x="265">Contact</tspan><tspan x="265" dy="13">Context</tspan>
    </text>
    <path d="M55 46v9c0 4 6 6 12 6M160 46v10M265 46v9c0 4-6 6-12 6" className="service-connection" />
    <path d="M55 46v9c0 4 6 6 12 6M160 46v10M265 46v9c0 4-6 6-12 6" className="service-signal service-signal-outreach" />
    <rect x="8" y="61" width="304" height="118" rx="9" fill="url(#service-outreach-node-mobile)" className="service-node service-message-panel" />
    <text x="20" y="79" className="service-svg-stage">MESSAGE TEMPLATE</text>
    <path d="M18 86h284" className="service-panel-divider" />
    <g className="service-message-row service-message-row-one">
      <text x="22" y="110" className="service-svg-message-heading">Recruiter Outreach</text>
      <text x="22" y="134" className="service-svg-message">Hello [Recruiter Name],</text>
    </g>
    <g className="service-message-row service-message-row-two">
      <text x="22" y="110" className="service-svg-message-heading">Referral Request</text>
      <text x="22" y="134" className="service-svg-message">Hello [Professional Name],</text>
    </g>
    <g className="service-message-row service-message-row-three">
      <text x="22" y="110" className="service-svg-message-heading">Professional Introduction</text>
      <text x="22" y="134" className="service-svg-message">I'd like to introduce myself...</text>
    </g>
    <g className="service-message-row service-message-row-four">
      <text x="22" y="110" className="service-svg-message-heading">Personalised Follow-up</text>
      <text x="22" y="134" className="service-svg-message">Following up on our conversation...</text>
    </g>
    <g className="service-message-static">
      <text x="22" y="105" className="service-svg-message-heading">Recruiter Outreach</text>
      <text x="22" y="123" className="service-svg-message-heading">Referral Request</text>
      <text x="22" y="141" className="service-svg-message-heading">Professional Introduction</text>
      <text x="22" y="159" className="service-svg-message-heading">Personalised Follow-up</text>
    </g>
    <text x="160" y="201" textAnchor="middle" className="service-svg-support">Customised · Contextual · Ready to use</text>
  </svg>
);

const OutreachIllustration: React.FC = () => (
  <>
    <OutreachDesktopIllustration />
    <OutreachMobileIllustration />
  </>
);

const CoordinationDesktopIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-desktop" viewBox="0 0 480 220" role="img" aria-label="A connected career-search ecosystem links Aagoi with halal-focused research, strategic networking, tailored resumes, application support, interview preparation, progress and feedback, outreach and follow-ups, and profile positioning.">
    <defs>
      <linearGradient id="service-coordination-node-desktop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <ellipse cx="240" cy="100" rx="64" ry="37" className="service-ecosystem-ring service-ecosystem-ring-one" />
    <ellipse cx="240" cy="100" rx="53" ry="29" className="service-ecosystem-ring service-ecosystem-ring-two" />
    <path d="M148 32C166 32 170 86 188 89M148 76C166 76 172 93 188 96M148 120C166 120 172 107 188 104M148 164C166 164 170 114 188 111M292 89C310 86 314 32 332 32M292 96C308 93 316 76 332 76M292 104C308 107 316 120 332 120M292 111C310 114 314 164 332 164" className="service-connection" />
    <path d="M148 32C166 32 170 86 188 89M148 76C166 76 172 93 188 96M148 120C166 120 172 107 188 104M148 164C166 164 170 114 188 111M292 89C310 86 314 32 332 32M292 96C308 93 316 76 332 76M292 104C308 107 316 120 332 120M292 111C310 114 314 164 332 164" className="service-signal service-signal-ecosystem" />

    <g className="service-ecosystem-node service-ecosystem-node-one">
      <rect x="8" y="14" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="78" y="28" textAnchor="middle" className="service-svg-ecosystem-label">Halal-Focused</text>
      <text x="78" y="44" textAnchor="middle" className="service-svg-ecosystem-label">Research</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-two">
      <rect x="8" y="58" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="78" y="72" textAnchor="middle" className="service-svg-ecosystem-label">Outreach &amp;</text>
      <text x="78" y="88" textAnchor="middle" className="service-svg-ecosystem-label">Follow-ups</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-three">
      <rect x="8" y="102" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="78" y="116" textAnchor="middle" className="service-svg-ecosystem-label">Profile</text>
      <text x="78" y="132" textAnchor="middle" className="service-svg-ecosystem-label">Positioning</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-four">
      <rect x="8" y="146" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="78" y="160" textAnchor="middle" className="service-svg-ecosystem-label">Progress &amp;</text>
      <text x="78" y="176" textAnchor="middle" className="service-svg-ecosystem-label">Feedback</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-five">
      <rect x="332" y="14" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="402" y="28" textAnchor="middle" className="service-svg-ecosystem-label">Strategic</text>
      <text x="402" y="44" textAnchor="middle" className="service-svg-ecosystem-label">Networking</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-six">
      <rect x="332" y="58" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="402" y="72" textAnchor="middle" className="service-svg-ecosystem-label">Tailored</text>
      <text x="402" y="88" textAnchor="middle" className="service-svg-ecosystem-label">Resumes</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-seven">
      <rect x="332" y="102" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="402" y="116" textAnchor="middle" className="service-svg-ecosystem-label">Application</text>
      <text x="402" y="132" textAnchor="middle" className="service-svg-ecosystem-label">Support</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-eight">
      <rect x="332" y="146" width="140" height="36" rx="8" fill="url(#service-coordination-node-desktop)" className="service-node" />
      <text x="402" y="160" textAnchor="middle" className="service-svg-ecosystem-label">Interview</text>
      <text x="402" y="176" textAnchor="middle" className="service-svg-ecosystem-label">Preparation</text>
    </g>
    <rect x="188" y="78" width="104" height="44" rx="12" fill="url(#service-coordination-node-desktop)" className="service-node service-career-hub" />
    <text x="240" y="94" textAnchor="middle" className="service-svg-hub-brand">Aagoi</text>
    <text x="240" y="109" textAnchor="middle" className="service-svg-hub-copy">
      <tspan x="240">YOUR CAREER</tspan><tspan x="240" dy="9">SEARCH</tspan>
    </text>
    <text x="240" y="209" textAnchor="middle" className="service-svg-support">Connected support throughout your career search.</text>
  </svg>
);

const CoordinationMobileIllustration: React.FC = () => (
  <svg className="service-illustration service-illustration-mobile" viewBox="0 0 320 250" role="img" aria-label="A connected career-search ecosystem links Aagoi with halal-focused research, strategic networking, tailored resumes, application support, interview preparation, progress and feedback, outreach and follow-ups, and profile positioning.">
    <defs>
      <linearGradient id="service-coordination-node-mobile" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#294C62" />
        <stop offset=".5" stopColor="#18384D" />
        <stop offset="1" stopColor="#112C40" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="30" rx="53" ry="26" className="service-ecosystem-ring service-ecosystem-ring-one" />
    <ellipse cx="160" cy="30" rx="45" ry="20" className="service-ecosystem-ring service-ecosystem-ring-two" />
    <path d="M136 52C106 58 8 54 8 68V210M184 52c30 6 98 2 98 16v142M8 87h6M8 128h6M8 169h6M8 210h6M306 87h6M306 128h6M306 169h6M306 210h6" className="service-connection" />
    <path d="M136 52C106 58 8 54 8 68V210M184 52c30 6 98 2 98 16v142M8 87h6M8 128h6M8 169h6M8 210h6M306 87h6M306 128h6M306 169h6M306 210h6" className="service-signal service-signal-ecosystem" />
    <rect x="112" y="4" width="96" height="52" rx="12" fill="url(#service-coordination-node-mobile)" className="service-node service-career-hub" />
    <text x="160" y="21" textAnchor="middle" className="service-svg-hub-brand">Aagoi</text>
    <text x="160" y="37" textAnchor="middle" className="service-svg-hub-copy">
      <tspan x="160">YOUR CAREER</tspan><tspan x="160" dy="11">SEARCH</tspan>
    </text>

    <g className="service-ecosystem-node service-ecosystem-node-one service-ecosystem-mobile-one">
      <rect x="14" y="70" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="82.5" y="83" textAnchor="middle" className="service-svg-ecosystem-label">Halal-Focused</text>
      <text x="82.5" y="99" textAnchor="middle" className="service-svg-ecosystem-label">Research</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-five service-ecosystem-mobile-two">
      <rect x="169" y="70" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="237.5" y="83" textAnchor="middle" className="service-svg-ecosystem-label">Strategic</text>
      <text x="237.5" y="99" textAnchor="middle" className="service-svg-ecosystem-label">Networking</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-two service-ecosystem-mobile-three">
      <rect x="14" y="111" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="82.5" y="124" textAnchor="middle" className="service-svg-ecosystem-label">Outreach &amp;</text>
      <text x="82.5" y="140" textAnchor="middle" className="service-svg-ecosystem-label">Follow-ups</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-six service-ecosystem-mobile-four">
      <rect x="169" y="111" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="237.5" y="124" textAnchor="middle" className="service-svg-ecosystem-label">Tailored</text>
      <text x="237.5" y="140" textAnchor="middle" className="service-svg-ecosystem-label">Resumes</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-three service-ecosystem-mobile-five">
      <rect x="14" y="152" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="82.5" y="165" textAnchor="middle" className="service-svg-ecosystem-label">Profile</text>
      <text x="82.5" y="181" textAnchor="middle" className="service-svg-ecosystem-label">Positioning</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-seven service-ecosystem-mobile-six">
      <rect x="169" y="152" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="237.5" y="165" textAnchor="middle" className="service-svg-ecosystem-label">Application</text>
      <text x="237.5" y="181" textAnchor="middle" className="service-svg-ecosystem-label">Support</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-four service-ecosystem-mobile-seven">
      <rect x="14" y="193" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="82.5" y="206" textAnchor="middle" className="service-svg-ecosystem-label">Progress &amp;</text>
      <text x="82.5" y="222" textAnchor="middle" className="service-svg-ecosystem-label">Feedback</text>
    </g>
    <g className="service-ecosystem-node service-ecosystem-node-eight service-ecosystem-mobile-eight">
      <rect x="169" y="193" width="137" height="34" rx="8" fill="url(#service-coordination-node-mobile)" className="service-node" />
      <text x="237.5" y="206" textAnchor="middle" className="service-svg-ecosystem-label">Interview</text>
      <text x="237.5" y="222" textAnchor="middle" className="service-svg-ecosystem-label">Preparation</text>
    </g>
    <text x="160" y="244" textAnchor="middle" className="service-svg-support">Connected support throughout your career search.</text>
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
