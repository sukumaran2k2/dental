import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Pause, Phone, Play, Sparkles, Star } from 'lucide-react';
import { HeroDentalIllustration } from './DentalSvgIcons';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookClick }) => {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            <span>
              {CLINIC_INFO.rating}★ ({CLINIC_INFO.reviewCount} Google Reviews) • {CLINIC_INFO.subtitle}
            </span>
          </div>

          <h1 className="hero-title">
            Precision dental, implant &amp; laser care at{' '}
            <span className="hero-title-highlight">{CLINIC_INFO.name}</span>.
          </h1>

          <p className="hero-subtitle">
            Led by <strong>{CLINIC_INFO.doctorFull}</strong> ({CLINIC_INFO.doctorTitle}) in{' '}
            {CLINIC_INFO.addressLine1}, Kelambakkam. Comprehensive periodontics, dental implants,
            laser dentistry, and orthodontic braces &amp; aligners—open morning and evening.
          </p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={onBookClick}>
              <Calendar size={18} aria-hidden="true" />
              Book Appointment
            </button>
            <a
              href={CLINIC_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <MapPin size={17} aria-hidden="true" />
              Get Directions
            </a>
          </div>

          <div className="hero-trust-strip" aria-label="Clinic highlights">
            <div>
              <div className="trust-stat-value">{CLINIC_INFO.rating} / 5.0</div>
              <div className="trust-stat-label">{CLINIC_INFO.reviewCount} Google Reviews</div>
            </div>
            <div>
              <div className="trust-stat-value">10 AM – 1 PM</div>
              <div className="trust-stat-label">&amp; 4 PM – 9 PM (Mon–Sat)</div>
            </div>
            <div>
              <div className="trust-stat-value">Dr. E. Agila</div>
              <div className="trust-stat-label">BDS., MDS. • Implantologist</div>
            </div>
          </div>
        </div>

        <div className="hero-visual-card">
          <div className="hero-visual-controls">
            <span className="live-badge">
              <span className="live-dot" aria-hidden="true" />
              Mon–Sat till 9 PM • Sun by Appt
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setMotionPaused((prev) => !prev)}
            >
              {motionPaused ? (
                <>
                  <Play size={14} aria-hidden="true" />
                  Play Motion
                </>
              ) : (
                <>
                  <Pause size={14} aria-hidden="true" />
                  Pause Motion
                </>
              )}
            </button>
          </div>

          <HeroDentalIllustration isPaused={motionPaused} />

          <div className="hero-floating-pills">
            <a
              href={CLINIC_INFO.phoneHref}
              className="floating-pill"
              style={{ textDecoration: 'none' }}
            >
              <div className="floating-pill-icon">
                <Phone size={18} aria-hidden="true" />
              </div>
              <div>
                <strong>{CLINIC_INFO.phoneDisplay}</strong>
                <span>Tap to call clinic</span>
              </div>
            </a>
            <div className="floating-pill">
              <div className="floating-pill-icon">
                <Clock size={18} aria-hidden="true" />
              </div>
              <div>
                <strong>{CLINIC_INFO.timingsEvening}</strong>
                <span>Evening clinic hours</span>
              </div>
            </div>
          </div>
          <div
            style={{
              width: '100%',
              marginTop: '0.75rem',
              padding: '0.6rem 0.9rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-tint)',
              color: 'var(--brand-primary)',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
            }}
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>Multi Speciality Dental Clinic, Implant &amp; Laser Centre</span>
          </div>
        </div>
      </div>
    </section>
  );
};
