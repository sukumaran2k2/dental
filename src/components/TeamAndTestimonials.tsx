import React from 'react';
import { Award, ExternalLink, Star } from 'lucide-react';
import { CLINIC_INFO, CLINIC_SPECIALISTS, PATIENT_HIGHLIGHTS } from '../data/clinicData';

export const TeamAndTestimonials: React.FC = () => {
  return (
    <>
      <section id="doctors" className="section">
        <div className="container">
          <div className="section-header centered reveal-card">
            <span className="section-eyebrow">Clinical Team</span>
            <h2 className="section-title">Led by Dr. Agila &amp; Specialist Care</h2>
            <p className="section-lead">
              Patients across Kelambakkam and OMR trust our clean, modern clinic for clear
              explanations, unhurried consultations, and gentle treatment.
            </p>
          </div>

          <div className="team-grid">
            {CLINIC_SPECIALISTS.map((doc) => (
              <article key={doc.id} className="team-card reveal-card">
                <div
                  className="doctor-avatar"
                  style={{ backgroundColor: doc.accentColor }}
                  aria-hidden="true"
                >
                  {doc.initials}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{doc.name}</h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--brand-accent)',
                    marginBottom: '0.45rem',
                  }}
                >
                  {doc.role}
                </p>
                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.85rem',
                  }}
                >
                  <Award size={14} aria-hidden="true" />
                  <span>
                    {doc.credentials} • {doc.availability}
                  </span>
                </p>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-body)', marginBottom: '0' }}>
                  {doc.bio}
                </p>

                <div className="specialty-tags">
                  {doc.specialties.map((spec) => (
                    <span key={spec} className="specialty-tag">
                      {spec}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section section-alt">
        <div className="container">
          <div className="section-header centered reveal-card">
            <span className="section-eyebrow">
              {CLINIC_INFO.rating}★ Across {CLINIC_INFO.reviewCount} Google Reviews
            </span>
            <h2 className="section-title">Loved by patients across Kelambakkam &amp; OMR</h2>
            <p className="section-lead">
              Rated 5.0 out of 5 on Google for hygiene, gentle dental care, and attentive
              consultations.
            </p>
          </div>

          <div className="testimonials-grid">
            {PATIENT_HIGHLIGHTS.map((t) => (
              <article key={t.id} className="testimonial-card reveal-card">
                <div>
                  <div className="stars-row" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} size={17} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p
                    style={{
                      marginTop: '0.9rem',
                      fontSize: '0.96rem',
                      color: 'var(--text-main)',
                      fontStyle: 'italic',
                    }}
                  >
                    “{t.quote}”
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.85rem',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--text-main)', display: 'block' }}>
                      {t.reviewerLabel}
                    </strong>
                    <span>{t.treatment}</span>
                  </div>
                  <span>{t.tag}</span>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <a
              href={CLINIC_INFO.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>View Clinic &amp; {CLINIC_INFO.reviewCount} Google Reviews</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
