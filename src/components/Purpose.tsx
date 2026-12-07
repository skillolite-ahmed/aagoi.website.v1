import React from 'react';
import { BookOpen, Quote } from 'lucide-react';

const references = [
  {
    type: 'Quran excerpt · Halal consumption',
    arabic: 'يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا',
    translation: '“Eat from what is lawful and good on the earth”',
    reference: 'Surah Al-Baqarah — 2:168',
    translationBy: 'Translation: Dr. Mustafa Khattab, The Clear Quran',
    source: 'https://quran.com/2/168',
  },
  {
    type: 'Quran excerpt · Lawful wealth',
    arabic:
      'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ',
    translation: '“Do not devour one another’s wealth illegally, but rather trade by mutual consent.”',
    reference: 'Surah An-Nisa — 4:29',
    translationBy: 'Translation: Dr. Mustafa Khattab, The Clear Quran',
    source: 'https://quran.com/4/29',
  },
  {
    type: 'Hadith · The source of our earnings',
    arabic: null,
    reference: 'The Prophet Muhammad ﷺ said · Narrated by Abu Huraira · Sahih al-Bukhari 2059',
    translation: '“A time will come when one will not care how one gains one’s money, legally or illegally.”',
    translationBy: 'English translation: Dr. M. Muhsin Khan',
    source: 'https://sunnah.com/bukhari:2059',
  },
];

export const Purpose: React.FC = () => (
  <section id="purpose" className="purpose-section">
    <div className="purpose-container">
      <header className="purpose-header">
        <span className="purpose-eyebrow">Why We Built Aagoi</span>
        <h2>Your Career. Your Livelihood. Your Values.</h2>
        <div className="purpose-introduction">
          <p>
            For many Muslim professionals, a career is not only about salary, designation or professional growth. It is also about earning a halal livelihood.
          </p>
          <p>
            Understanding a company&apos;s activities, evaluating job responsibilities and finding suitable opportunities can be challenging, particularly while managing an existing career.
          </p>
          <p>We built Aagoi to make this journey more informed, structured and manageable.</p>
        </div>
      </header>

      <div className="purpose-references" aria-label="Islamic foundations">
        {references.map((reference) => (
          <article className="purpose-reference" key={reference.reference}>
            <div className="purpose-reference-type">
              <span className="purpose-reference-icon" aria-hidden="true">
                {reference.arabic ? <BookOpen size={17} /> : <Quote size={17} />}
              </span>
              <span>{reference.type}</span>
            </div>

            {reference.arabic && (
              <p className="purpose-arabic" lang="ar" dir="rtl">
                {reference.arabic}
              </p>
            )}

            {!reference.arabic && (
              <div className="purpose-citation">
                <span>{reference.reference}</span>
              </div>
            )}

            <blockquote>{reference.translation}</blockquote>

            <div className="purpose-citation">
              {reference.arabic && (
                <span>{reference.reference}</span>
              )}
              <span>{reference.translationBy}</span>
            </div>

            <a href={reference.source} target="_blank" rel="noopener noreferrer">
              Read the source
              <span className="sr-only"> for {reference.reference}</span>
            </a>
          </article>
        ))}
      </div>

      <div className="purpose-welcome">
        <h3>Rooted in Islamic Principles. Open to Everyone.</h3>
        <p>
          While our purpose is inspired by Islam, our services welcome professionals from every faith, background and community.
        </p>
      </div>
    </div>
  </section>
);
