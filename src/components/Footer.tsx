import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';

import { CLINIC_INFO } from '../data/clinicData';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                marginBottom: '0.9rem',
              }}
            >
              <span className="brand-logo-mark" style={{ fontSize: '1.5rem' }}>🦷</span>
              <strong style={{ fontSize: '1.1rem', color: '#ffffff' }}>{CLINIC_INFO.name}</strong>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 0.45rem 0', color: '#5EEAD4', fontWeight: 600 }}>
              {CLINIC_INFO.doctorFull}
            </p>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
              {CLINIC_INFO.doctorTitle} • {CLINIC_INFO.subtitle}. Rated {CLINIC_INFO.rating}★ across{' '}
              {CLINIC_INFO.reviewCount} Google reviews.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="#services">Treatments</a>
              </li>
              <li>
                <a href="#orthodontics">Orthodontic Braces &amp; Aligners</a>
              </li>
              <li>
                <a href="#smile-journey">Care Process</a>
              </li>
              <li>
                <a href="#doctors">Our Doctor &amp; Team</a>
              </li>
              <li>
                <a href="#book-appointment">Book Appointment</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Clinic Timings</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={15} aria-hidden="true" />
                Mon to Sat: {CLINIC_INFO.timingsMorning}
              </li>
              <li style={{ paddingLeft: '1.45rem' }}>Evening: {CLINIC_INFO.timingsEvening}</li>
              <li style={{ paddingLeft: '1.45rem' }}>{CLINIC_INFO.hoursSunday}</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Visit &amp; Contact</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={15} style={{ marginTop: '3px', flexShrink: 0 }} aria-hidden="true" />
                <a href={CLINIC_INFO.directionsUrl} target="_blank" rel="noopener noreferrer">
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.cityStatePin}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {CLINIC_INFO.name}. All rights reserved.
          </span>
          <span>{CLINIC_INFO.subtitle} • {CLINIC_INFO.cityStatePin}</span>
        </div>
      </div>
    </footer>
  );
};
