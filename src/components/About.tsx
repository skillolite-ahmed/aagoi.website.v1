import React, { useEffect, useRef } from 'react';
import { BriefcaseBusiness, Building2, CheckCircle2, Compass, XCircle } from 'lucide-react';

const leftPoints = [
  'Applying without sufficient company or role research.',
  'Spending time on opportunities that may not align with your goals or values.',
  'Managing the career search without coordinated support.',
];

const rightPoints = [
  'Opportunities researched around your experience and career goals.',
  'Company and role research informed by your halal employment preferences.',
  'Strategic networking, personalised preparation and coordinated career support.',
];

const researchDimensions = [
  {
    icon: Compass,
    title: 'Career Fit',
    points: 'Technical experience · Career goals · Professional preferences',
  },
  {
    icon: Building2,
    title: 'Company Research',
    points: 'Business activities · Revenue sources · Potential areas of concern',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Role Research',
    points: 'Job responsibilities · Products and projects · Direct involvement',
  },
];

const illustrationDocuments = {
  volume: [
    { x: 2, y: 30, rotation: -8, fromX: -38, fromY: 28 },
    { x: 15, y: 8, rotation: 6, fromX: 24, fromY: -35 },
    { x: 29, y: 38, rotation: -4, fromX: -25, fromY: 32 },
    { x: 39, y: 4, rotation: 8, fromX: 34, fromY: -28 },
    { x: 51, y: 34, rotation: -7, fromX: -32, fromY: 24 },
    { x: 63, y: 9, rotation: 5, fromX: 22, fromY: -38 },
    { x: 75, y: 37, rotation: -5, fromX: -30, fromY: 31 },
    { x: 84, y: 4, rotation: 7, fromX: 36, fromY: -24 },
    { x: 7, y: 14, rotation: 4, fromX: -20, fromY: -34 },
    { x: 23, y: 33, rotation: -6, fromX: 27, fromY: 30 },
    { x: 42, y: 18, rotation: 5, fromX: -32, fromY: -28 },
    { x: 56, y: 38, rotation: -3, fromX: 31, fromY: 26 },
    { x: 70, y: 14, rotation: -7, fromX: -28, fromY: -35 },
    { x: 82, y: 32, rotation: 4, fromX: 30, fromY: 29 },
  ],
  relevant: Array.from({ length: 10 }, (_, index) => index),
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;
const digitCycles = Array.from({ length: 11 }, (_, cycle) =>
  Array.from({ length: 10 }, (_, digit) => ({ key: `${cycle}-${digit}`, digit })),
).flat();

const RollingDigits: React.FC<{ volume: boolean }> = ({ volume }) => {
  const places = volume ? [100, 10, 1] : [10, 1];

  return (
    <span className="challenge-counter" data-value="1" aria-hidden="true">
      {places.map((place) => (
        <span
          className={`challenge-digit ${volume && place === 100 ? 'challenge-digit-hundreds' : ''}`}
          data-place={place}
          key={place}
        >
          <span className="challenge-digit-reel">
            {digitCycles.map(({ key, digit }) => <span className="challenge-digit-cell" key={key}>{digit}</span>)}
          </span>
        </span>
      ))}
      {volume && <span className="challenge-counter-plus">+</span>}
    </span>
  );
};

const ChallengeIllustration: React.FC<{ structured: boolean }> = ({ structured }) => {
  const volume = !structured;
  const documents = volume ? illustrationDocuments.volume : illustrationDocuments.relevant;
  const label = volume ? 'Applications' : 'Relevant Opportunities';
  const description = volume
    ? 'Illustrative comparison: a conceptual volume-driven search with 100 or more applications.'
    : 'Illustrative comparison: a conceptual, considered search with 10 relevant opportunities.';

  return (
    <div
      className={`challenge-illustration ${volume ? 'challenge-illustration-volume' : 'challenge-illustration-relevant'}`}
      role="img"
      aria-label={description}
    >
      <div className="challenge-illustration-category" aria-hidden="true">
        {volume ? 'VOLUME-DRIVEN SEARCH' : 'RELEVANCE-DRIVEN SEARCH'}
      </div>
      <div className="challenge-illustration-layout" aria-hidden="true">
        <div className="challenge-counter-group">
          <RollingDigits volume={volume} />
          <span className="challenge-counter-label">{label}</span>
          <span className="challenge-illustration-disclosure">Illustrative comparison</span>
        </div>
        <div className="challenge-documents" data-document-kind={volume ? 'volume' : 'relevant'}>
          {documents.map((document, index) => {
            const position = typeof document === 'number' ? null : document;
            return (
              <span
                className="challenge-document"
                data-from-x={position?.fromX ?? 0}
                data-from-y={position?.fromY ?? 0}
                data-rotation={position?.rotation ?? 0}
                key={index}
                style={position ? { left: `${position.x}%`, top: `${position.y}%`, zIndex: index + 1 } : undefined}
              >
                <span className="challenge-document-fold" />
                <span className="challenge-document-accent" />
                <span className="challenge-document-line" />
                <span className="challenge-document-line challenge-document-line-short" />
                <span className="challenge-document-line" />
                {!volume && <span className="challenge-document-relevance" />}
              </span>
            );
          })}
        </div>
      </div>
      <span className="challenge-progress" aria-hidden="true"><span className="challenge-progress-fill" /></span>
    </div>
  );
};

const useChallengeIllustrations = () => {
  const firstPanel = useRef<HTMLDivElement>(null);
  const secondPanel = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const panels = [firstPanel, secondPanel];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 880px)');
    const startedAt: Array<number | null> = [null, null];
    const visible = [false, false];
    const completed = [false, false];
    const setDigits = (panel: HTMLElement, value: number, volume: boolean, elapsed: number) => {
      const counter = panel.querySelector<HTMLElement>('.challenge-counter');
      if (!counter) return;
      counter.dataset.value = String(value);
      panel.querySelectorAll<HTMLElement>('.challenge-digit').forEach((digit) => {
        const place = Number(digit.dataset.place);
        const slot = place === 100 ? Math.floor(value / 100) : place === 10 ? Math.floor(value / 10) : value;
        const reel = digit.firstElementChild as HTMLElement | null;
        if (reel) reel.style.transform = `translateY(-${slot * (100 / 110)}%)`;
      });
      if (volume) {
        const plus = panel.querySelector<HTMLElement>('.challenge-counter-plus');
        if (plus) plus.style.opacity = String(clamp((elapsed - 2400) / 260));
      }
    };

    const updateIllustration = (index: number, now: number, forceFinal = false) => {
      const panel = panels[index]?.current;
      if (!panel) return;
      const volume = index === 0;
      const max = volume ? 100 : 10;
      const countDuration = volume ? 2400 : 4000;
      const elapsed = forceFinal ? (volume ? 2660 : 5500) : Math.max(0, now - (startedAt[index] ?? now));
      const progress = forceFinal ? 1 : clamp(elapsed / countDuration);
      const value = forceFinal ? max : Math.round(1 + (max - 1) * easeOut(progress));
      setDigits(panel, value, volume, elapsed);

      const documents = panel.querySelectorAll<HTMLElement>('.challenge-document');
      documents.forEach((document, documentIndex) => {
        let entrance: number;
        if (volume) {
          const timeline = clamp(elapsed / 2400);
          entrance = easeOut(clamp((timeline - (documentIndex / documents.length) * 0.76) / 0.2));
          const fromX = Number(document.dataset.fromX);
          const fromY = Number(document.dataset.fromY);
          const rotation = Number(document.dataset.rotation);
          document.style.transform = `translate3d(${fromX * (1 - entrance)}px, ${fromY * (1 - entrance)}px, 0) rotate(${rotation}deg) scale(${0.94 + entrance * 0.06})`;
        } else {
          const threshold = documentIndex / (documents.length - 1);
          entrance = easeOut(clamp((progress - threshold * 0.86) / 0.14));
          document.style.transform = `translate3d(0, ${(1 - entrance) * 8}px, 0) scale(${0.96 + entrance * 0.04})`;
          const illumination = forceFinal ? 1 : easeOut(clamp((elapsed - 4200 - documentIndex * 130) / 260));
          document.style.setProperty('--document-glow', String(illumination * 0.7));
        }
        document.style.opacity = String(entrance);
      });

      const fill = panel.querySelector<HTMLElement>('.challenge-progress-fill');
      if (fill) fill.style.transform = `scaleX(${forceFinal ? 1 : clamp(elapsed / (volume ? 2660 : 5500))})`;
    };

    const stopFrame = () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };

    const animate = (now: number) => {
      frame.current = 0;
      let active = false;
      for (let index = 0; index < panels.length; index += 1) {
        if (visible[index] && startedAt[index] !== null && !completed[index]) {
          updateIllustration(index, now);
          const duration = index === 0 ? 2660 : 5500;
          if (now - (startedAt[index] ?? now) >= duration) {
            completed[index] = true;
            updateIllustration(index, now, true);
          } else {
            active = true;
          }
        }
      }
      if (active) frame.current = requestAnimationFrame(animate);
    };

    const schedule = () => {
      if (!frame.current) frame.current = requestAnimationFrame(animate);
    };

    const start = (index: number, now: number) => {
      if (startedAt[index] !== null || completed[index]) return;
      startedAt[index] = now;
      updateIllustration(index, now);
      schedule();
    };

    const startVisiblePanels = () => {
      const now = performance.now();
      if (desktop.matches) {
        if (visible[0] && visible[1]) {
          start(0, now);
          start(1, now);
        }
      } else {
        visible.forEach((isVisible, index) => {
          if (isVisible) start(index, now);
        });
      }
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = Number((entry.target as HTMLElement).dataset.illustrationIndex);
        visible[index] = entry.isIntersecting;
        if (entry.isIntersecting && !desktop.matches) start(index, performance.now());
        if (entry.isIntersecting && startedAt[index] !== null && !completed[index]) {
          updateIllustration(index, performance.now());
        }
      });
      startVisiblePanels();
      if (!visible.some(Boolean)) stopFrame();
      else schedule();
    }, { threshold: 0.2 });

    panels.forEach((panelRef) => {
      const panel = panelRef.current;
      if (panel) {
        observer.observe(panel);
        updateIllustration(Number(panel.dataset.illustrationIndex), 0);
      }
    });

    const handleReducedMotion = () => {
      if (!reducedMotion.matches) return;
      stopFrame();
      for (let index = 0; index < panels.length; index += 1) {
        completed[index] = true;
        updateIllustration(index, performance.now(), true);
      }
    };
    const handleResize = () => startVisiblePanels();
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') stopFrame();
      else if (visible.some(Boolean)) schedule();
    };

    reducedMotion.addEventListener('change', handleReducedMotion);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    handleReducedMotion();

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', handleReducedMotion);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      stopFrame();
    };
  }, [firstPanel, secondPanel]);
  return [firstPanel, secondPanel];
};

const ComparisonCard: React.FC<{
  label: string;
  context: string;
  title: string;
  points: string[];
  note: string;
  structured: boolean;
  illustrationIndex: number;
  illustrationRef: React.Ref<HTMLDivElement>;
}> = ({ label, context, title, points, note, structured, illustrationIndex, illustrationRef }) => (
  <article className={`comparison-card ${structured ? 'comparison-focused' : 'comparison-unfocused'}`}>
    <div className="comparison-content">
      <div className="comparison-labels">
        <span className="comparison-label">{label}</span>
        <span className="comparison-context">{context}</span>
      </div>
      <h3 className="comparison-title">{title}</h3>
      <div className={`comparison-visual ${structured ? 'comparison-visual-structured' : 'comparison-visual-unfocused'}`}>
        <div
          className="comparison-visual-content"
          data-illustration-index={illustrationIndex}
          ref={illustrationRef}
        >
          <ChallengeIllustration structured={structured} />
        </div>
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
  const illustrationPanels = useChallengeIllustrations();

  return (
    <section id="problem" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="comparison-heading max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            The Challenge
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            Finding a Job Is One Thing. Finding the Right One Is Another.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            For professionals seeking halal employment, a career decision involves more than skills, salary and designation. It also involves understanding where you work and what your work contributes to.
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
            illustrationIndex={0}
            illustrationRef={illustrationPanels[0]}
          />
          <ComparisonCard
            label="WITH AAGOI"
            context="A MORE FOCUSED APPROACH"
            title="Relevant. Researched. Purposefully prepared."
            points={rightPoints}
            note="Relevance. Values. Direction."
            structured
            illustrationIndex={1}
            illustrationRef={illustrationPanels[1]}
          />
        </div>

        <p className="challenge-disclosure">
          Illustrative comparison only. Actual opportunity availability and screening outcomes vary.
        </p>

        <div className="research-dimensions">
          <header className="research-dimensions-heading">
            <span>Three dimensions of opportunity research</span>
            <h3>Informed Career Decisions</h3>
          </header>
          <div className="research-dimensions-grid">
            {researchDimensions.map(({ icon: Icon, title, points }, index) => (
              <article className="research-dimension-card" key={title}>
                <span className="research-dimension-number">0{index + 1}</span>
                <span className="research-dimension-icon" aria-hidden="true"><Icon size={20} /></span>
                <h4>{title}</h4>
                <p>{points}</p>
              </article>
            ))}
          </div>
          <p className="research-dimensions-note">Research <span>·</span> Relevance <span>·</span> Values</p>
        </div>
      </div>
    </section>
  );
};
