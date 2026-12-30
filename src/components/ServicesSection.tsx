import React from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';
import { ServiceDentalIcon } from './DentalSvgIcons';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header centered reveal-card">
          <span className="section-eyebrow">Our Treatments</span>
          <h2 className="section-title">Comprehensive dental care for your family</h2>
          <p className="section-lead">
            From routine checkups and laser dentistry to fixed prosthodontics and oral surgery,
            every treatment is tailored around your comfort and long-term oral health.
          </p>
        </div>

        <div className="services-grid">
          {DENTAL_SERVICES.map((service) => (
            <article key={service.id} className="service-card reveal-card">
              <div>
                <div className="service-icon-wrap">
                  <ServiceDentalIcon type={service.iconType} />
                </div>

                <div className="service-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={14} aria-hidden="true" />
                    {service.duration}
                  </span>
                  <span>•</span>
                  <span>{service.careBadge}</span>
                </div>

                <h3 className="service-title">{service.name}</h3>
                <p className="service-tagline">{service.tagline}</p>
                <p className="service-desc">{service.description}</p>

                <ul className="service-highlights">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} color="#0D9488" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="btn btn-secondary service-book-btn"
                onClick={() => onSelectService(service.id)}
              >
                <span>Book this treatment</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
