import React from 'react';
import { Check, CheckCircle2, X, XCircle } from 'lucide-react';

const fitCards = [
  {
    title: 'Aagoi may be right for you if',
    tone: 'positive',
    icon: Check,
    pointIcon: CheckCircle2,
    points: [
      'You have 5+ years of professional work experience.',
      'You are planning your next career move and are ready to take the necessary steps.',
      'You want a structured and focused approach rather than randomly applying to jobs.',
      'You value relevant opportunities over a high volume of applications.',
      'You can dedicate a few minutes each working day to reviewing opportunities and taking necessary actions.',
      'You are open to personalised support, consistent coordination and a collaborative job-search process.',
    ],
  },
  {
    title: 'Aagoi may not be right for you if',
    tone: 'negative',
    icon: X,
    pointIcon: XCircle,
    points: [
      'You are exploring career options but are not yet ready to take meaningful steps towards your next career move.',
      'You expect someone to apply to hundreds of jobs on your behalf.',
      'You are looking for shortcuts, instant results or guaranteed employment.',
      'You are unwilling to review relevant vacancies, approve opportunities or participate in the process.',
      'You are not ready to invest time and consistency in your job search.',
    ],
  },
];

export const RightFit: React.FC = () => (
  <section id="right-fit" aria-labelledby="right-fit-heading">
    <div className="right-fit-container">
      <header className="right-fit-header">
        <p className="right-fit-eyebrow">FIND YOUR FIT</p>
        <h2 id="right-fit-heading">
          Is Aagoi the <span className="right-fit-highlight">Right Fit</span> for You?
        </h2>
        <p className="right-fit-subtitle">
          We work best with experienced professionals who are serious about their next career move and willing to take an active role in a structured job search.
        </p>
      </header>

      <div className="right-fit-cards">
        {fitCards.map((card) => {
          const Icon = card.icon;
          const PointIcon = card.pointIcon;

          return (
            <article
              key={card.tone}
              className={`right-fit-card right-fit-card-${card.tone}`}
            >
              <div className="right-fit-card-heading">
                <span className={`right-fit-card-icon right-fit-card-icon-${card.tone}`} aria-hidden="true">
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <h3>{card.title}</h3>
              </div>
              <ul className="right-fit-list">
                {card.points.map((point) => (
                  <li key={point}>
                    <PointIcon
                      className={`right-fit-point-icon right-fit-point-icon-${card.tone}`}
                      size={19}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="right-fit-closing">
        <span className="right-fit-divider" aria-hidden="true" />
        <p className="right-fit-closing-title">
          Aagoi is not for everyone. <span>And that&apos;s intentional.</span>
        </p>
        <div className="right-fit-closing-copy">
          <p>
            We believe an effective career move requires more than sending applications. It requires direction, research, preparation and consistent action.
          </p>
          <p>
            Our approach is designed for professionals who are ready to participate in that process.
          </p>
        </div>
      </div>
    </div>
  </section>
);
