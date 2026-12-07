import React from 'react';
import { FileSearch, FileText, MessagesSquare, UsersRound } from 'lucide-react';

const deliverables = [
  {
    icon: FileSearch,
    title: 'Halal Screening Research',
    description: 'Company and role findings, concerns and clarifications.',
    status: 'Planned early-access workflow',
  },
  {
    icon: FileText,
    title: 'Tailored ATS-Friendly Resume',
    description: 'Tailored to your approved vacancy.',
  },
  {
    icon: UsersRound,
    title: 'Target Contact List',
    description: 'Relevant hiring and referral contacts.',
  },
  {
    icon: MessagesSquare,
    title: 'Personalised Communication Support',
    description: 'Customised message preparation and guidance.',
  },
];

export const ActionKit: React.FC = () => (
  <section className="action-kit" aria-labelledby="action-kit-title">
    <div className="action-kit-copy">
      <span className="action-kit-eyebrow">Prepared for your next opportunity</span>
      <h3 id="action-kit-title">The Aagoi Action Kit</h3>
      <p>
        Practical materials for your next opportunity.
      </p>
      <strong>Prepared by Aagoi. Your career decisions remain yours.</strong>
    </div>
    <div className="action-kit-folder">
      <div className="action-kit-folder-tab">OPPORTUNITY KIT</div>
      <div className="action-kit-deliverables">
        {deliverables.map(({ icon: Icon, title, description, status }) => (
          <article className="action-kit-document" key={title}>
            <Icon size={19} aria-hidden="true" />
            <div>
              <h4>{title}</h4>
              <p>{description}</p>
              {status && <span className="action-kit-status">{status}</span>}
            </div>
          </article>
        ))}
      </div>
      <p className="action-kit-disclosure">
        Illustrative deliverables. Materials depend on the opportunity, available information and agreed service scope.
      </p>
    </div>
  </section>
);
