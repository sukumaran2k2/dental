import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ORTHODONTIC_OPTIONS, ORTHODONTIC_PROBLEMS } from '../data/clinicData';

interface OrthodonticsSectionProps {
  onBookOrthodontics: (optionName: string) => void;
}

export const OrthodonticsSection: React.FC<OrthodonticsSectionProps> = ({
  onBookOrthodontics,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState(ORTHODONTIC_OPTIONS[0].id);
  const activeOption =
    ORTHODONTIC_OPTIONS.find((opt) => opt.id === selectedOptionId) || ORTHODONTIC_OPTIONS[0];

  return (
    <section id="orthodontics" className="section ortho-section">
      <div className="container">
        <div className="section-header centered reveal-card">
          <span className="section-eyebrow">Orthodontic Treatment • Bringing Teeth Together</span>
          <h2 className="section-title">Tailored braces &amp; clear aligners for every smile</h2>
          <p className="section-lead">
            Whether you are correcting gapped, crooked, or protruded teeth or an open bite, we
            offer five proven orthodontic options suited to your comfort and lifestyle.
          </p>
        </div>

        {/* 4 Common Problems Treated */}
        <div
          className="ortho-problems-grid"
          aria-label="Common orthodontic conditions treated"
        >
          {ORTHODONTIC_PROBLEMS.map((problem, index) => (
            <div key={problem.id} className="ortho-problem-card reveal-card">
              <div className="ortho-problem-badge" aria-hidden="true">
                0{index + 1}
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>{problem.name}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-body)' }}>
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive 5 Treatment Options Explorer with Real Clinical Photos */}
        <div className="ortho-options-panel reveal-card">
          <div className="ortho-tabs" role="tablist" aria-label="Orthodontic treatment options">
            {ORTHODONTIC_OPTIONS.map((option) => {
              const isSelected = option.id === activeOption.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ortho-tab-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedOptionId(option.id)}
                >
                  <img
                    src={option.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="ortho-tab-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <span className="ortho-tab-title">{option.name}</span>
                    <span className="ortho-tab-badge">{option.badge}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ortho-detail-card" role="tabpanel" aria-live="polite">
            <div className="ortho-detail-content">
              <div className="ortho-detail-eyebrow">
                <Sparkles size={15} aria-hidden="true" />
                <span>{activeOption.badge} Option</span>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{activeOption.name}</h3>
              <p style={{ color: 'var(--text-body)', fontSize: '1rem', marginBottom: '1rem' }}>
                {activeOption.summary}
              </p>

              <p
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--brand-primary)',
                  marginBottom: '1rem',
                }}
              >
                Ideal for:{' '}
                <span style={{ fontWeight: 500, color: 'var(--text-body)' }}>
                  {activeOption.bestFor}
                </span>
              </p>

              <ul className="ortho-benefits-list">
                {activeOption.benefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={17} color="#0D9488" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onBookOrthodontics(activeOption.name)}
              >
                <span>Book {activeOption.name} Consultation</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="ortho-visual-box">
              <div className="ortho-photo-frame">
                <img
                  key={activeOption.id}
                  src={activeOption.imageUrl}
                  alt={activeOption.imageAlt}
                  className="ortho-real-img"
                  decoding="async"
                />
              </div>
              <div className="ortho-visual-caption">
                Bringing Teeth Together • {activeOption.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
