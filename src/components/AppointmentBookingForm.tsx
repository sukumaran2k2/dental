import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SPECIALISTS,
  DENTAL_SERVICES,
  TIME_SLOTS,
} from '../data/clinicData';

interface AppointmentBookingFormProps {
  selectedServiceId: string;
  onServiceChange: (id: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
}

interface BookingReceipt {
  referenceId: string;
  patientName: string;
  email: string;
  phone: string;
  serviceName: string;
  dentistName: string;
  date: string;
  timeLabel: string;
  patientType: string;
  notes: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const AppointmentBookingForm: React.FC<AppointmentBookingFormProps> = ({
  selectedServiceId,
  onServiceChange,
  notes,
  onNotesChange,
}) => {
  const headingId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);

  const [todayStr] = useState(getTodayDateString);
  const [specialistId, setSpecialistId] = useState(CLINIC_SPECIALISTS[0].id);
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  // Sync aria-invalid and aria-describedby with :user-invalid / fallback state
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: number | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (isInvalid) {
        if (announce && !announced.has(el)) {
          const errorId = el.dataset.error;
          const errorEl = errorId ? document.getElementById(errorId) : null;
          if (errorEl) {
            window.clearTimeout(announceTimer);
            announceTimer = window.setTimeout(() => {
              setLiveAnnouncement(errorEl.textContent?.trim() || 'Please check this field.');
            }, 400);
          }
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      if (!el.hasAttribute('aria-invalid')) {
        el.setAttribute('aria-invalid', 'false');
      }
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (!CSS.supports('selector(:user-invalid)')) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
        syncAria(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (
          !CSS.supports('selector(:user-invalid)') &&
          target.classList.contains('user-invalid-fallback')
        ) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
        syncAria(target, false);
      }
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onInput);
    };
  }, [receipt]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const controls = Array.from(form.elements).filter(
        (el): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
      );

      let firstInvalid: HTMLElement | null = null;
      for (const control of controls) {
        if (!control.validity.valid) {
          control.classList.add('user-invalid-fallback');
          control.classList.remove('user-valid-fallback');
          control.setAttribute('aria-invalid', 'true');
          const errorId = control.dataset.error;
          if (errorId) {
            const ids = (control.getAttribute('aria-describedby') || '')
              .split(/\s+/)
              .filter((id) => id && id !== errorId);
            ids.push(errorId);
            control.setAttribute('aria-describedby', ids.join(' '));
          }
          if (!firstInvalid) {
            firstInvalid = control;
          }
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        setLiveAnnouncement('Please fix the highlighted fields before submitting.');
      }
      return;
    }

    setIsSubmitting(true);
    const serviceObj =
      DENTAL_SERVICES.find((s) => s.id === selectedServiceId) || DENTAL_SERVICES[0];
    const specialistObj = CLINIC_SPECIALISTS.find((d) => d.id === specialistId);
    const slotObj = TIME_SLOTS.find((t) => t.id === timeSlot) || TIME_SLOTS[0];
    const refCode = `AGL-${Math.floor(100000 + Math.random() * 900000)}`;

    window.setTimeout(() => {
      setIsSubmitting(false);
      setReceipt({
        referenceId: refCode,
        patientName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceName: serviceObj.name,
        dentistName: specialistObj ? specialistObj.name : CLINIC_INFO.doctorFull,
        date: appointmentDate,
        timeLabel: slotObj.label,
        patientType: patientType === 'new' ? 'New Patient' : 'Returning Patient',
        notes: notes.trim(),
      });
      setLiveAnnouncement(`Appointment request confirmed. Reference ${refCode}.`);
      window.setTimeout(() => {
        confirmationHeadingRef.current?.focus();
      }, 60);
    }, 350);
  };

  const handleDownloadIcs = () => {
    if (!receipt) return;
    const [year, month, day] = receipt.date.split('-');
    const [hour, minute] = timeSlot.split(':');
    const dtStart = `${year}${month}${day}T${hour}${minute}00`;
    const endHour = String(Number(hour) + 1).padStart(2, '0');
    const dtEnd = `${year}${month}${day}T${endHour}${minute}00`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dr. Agilas Dental Clinic//Appointment//EN',
      'BEGIN:VEVENT',
      `UID:${receipt.referenceId}@dragilasdental.in`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:Dental Visit: ${receipt.serviceName} - ${CLINIC_INFO.name}`,
      `DESCRIPTION:Consultation: ${receipt.dentistName}\\nReference: ${receipt.referenceId}\\nClinic Phone: ${CLINIC_INFO.phoneDisplay}`,
      `LOCATION:${CLINIC_INFO.fullAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dr-agila-dental-${receipt.referenceId}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleResetBooking = () => {
    setReceipt(null);
    setAppointmentDate('');
    setFullName('');
    setEmail('');
    setPhone('');
    onNotesChange('');
    setLiveAnnouncement('');
  };

  const whatsappConfirmHref = receipt
    ? `${CLINIC_INFO.whatsappHref}?text=${encodeURIComponent(
        `Hello Dr. Agila's Dental Clinic, I would like to confirm my appointment:\nRef: ${receipt.referenceId}\nName: ${receipt.patientName} (${receipt.patientType})\nTreatment: ${receipt.serviceName}\nDate: ${receipt.date} at ${receipt.timeLabel}\nPhone: ${receipt.phone}${
          receipt.notes ? `\nNotes: ${receipt.notes}` : ''
        }`
      )}`
    : CLINIC_INFO.whatsappHref;

  return (
    <section id="book-appointment" className="section booking-section">
      <div className="container">
        <div className="section-header centered reveal-card">
          <span className="section-eyebrow">Online Scheduling</span>
          <h2 id={headingId} className="section-title">
            Book your visit at {CLINIC_INFO.name}
          </h2>
          <p className="section-lead">
            Mon–Sat morning ({CLINIC_INFO.timingsMorning}) &amp; evening ({CLINIC_INFO.timingsEvening})
            slots available. {CLINIC_INFO.hoursSunday}.
          </p>
        </div>

        <div className="booking-layout">
          <aside className="booking-info-panel reveal-card" aria-label="Clinic booking details">
            <h3>{CLINIC_INFO.doctorFull}</h3>
            <p style={{ color: '#5EEAD4', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.65rem' }}>
              {CLINIC_INFO.doctorTitle}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.95rem' }}>
              {CLINIC_INFO.subtitle} — located at Renugambal Nagar, Kelambakkam (opposite Sai Baba
              Temple).
            </p>

            <ul className="booking-info-list">
              <li>
                <CheckCircle2 size={20} color="#5EEAD4" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>5.0★ rated care across {CLINIC_INFO.reviewCount} verified Google reviews</span>
              </li>
              <li>
                <ShieldCheck size={20} color="#5EEAD4" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>Dedicated Implant, Laser &amp; Orthodontic treatment protocols</span>
              </li>
              <li>
                <Clock size={20} color="#5EEAD4" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  {CLINIC_INFO.hoursShort} ({CLINIC_INFO.hoursSunday})
                </span>
              </li>
            </ul>

            <div className="booking-hours-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  fontWeight: 700,
                  marginBottom: '0.45rem',
                }}
              >
                <MapPin
                  size={16}
                  color="#5EEAD4"
                  style={{ marginTop: '3px', flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.cityStatePin}
                </span>
              </div>
              <div style={{ color: 'rgba(255,255,255,0.86)', marginBottom: '0.7rem' }}>
                Morning: {CLINIC_INFO.timingsMorning} • Evening: {CLINIC_INFO.timingsEvening}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <a
                  href={CLINIC_INFO.phoneHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontWeight: 700,
                    color: '#5EEAD4',
                    textDecoration: 'none',
                  }}
                >
                  <PhoneCall size={15} aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <span style={{ color: 'rgba(255,255,255,0.4)' }}>•</span>
                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#FFFFFF', fontWeight: 600, fontSize: '0.88rem' }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </aside>

          <div className="booking-form-card reveal-card">
            <div aria-live="polite" className="visually-hidden">
              {liveAnnouncement}
            </div>

            {receipt ? (
              <div className="confirmation-card" role="status">
                <svg className="check-circle-svg" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                  <circle cx="36" cy="36" r="34" fill="#E6F4F1" stroke="#0D9488" strokeWidth="3" />
                  <path
                    className="check-path"
                    d="M22 36.5L31.5 46L50 27.5"
                    stroke="#0F4C5C"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <h3
                  ref={confirmationHeadingRef}
                  tabIndex={-1}
                  style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}
                >
                  Appointment Request Received!
                </h3>
                <p style={{ color: 'var(--text-body)', marginBottom: '0' }}>
                  Summary saved for <strong>{receipt.patientName}</strong>. Send it via WhatsApp to{' '}
                  {CLINIC_INFO.phoneDisplay} or add it to your calendar.
                </p>

                <div className="confirmation-summary">
                  <div className="summary-row">
                    <span>Reference ID</span>
                    <strong>{receipt.referenceId}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Clinic</span>
                    <strong>{CLINIC_INFO.name}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Patient</span>
                    <strong>
                      {receipt.patientName} ({receipt.patientType})
                    </strong>
                  </div>
                  <div className="summary-row">
                    <span>Treatment</span>
                    <strong>{receipt.serviceName}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Consultation</span>
                    <strong>{receipt.dentistName}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Date &amp; Time</span>
                    <strong>
                      {receipt.date} at {receipt.timeLabel}
                    </strong>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.85rem',
                    justifyContent: 'center',
                  }}
                >
                  <a
                    href={whatsappConfirmHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={handleDownloadIcs}>
                    <CalendarPlus size={18} aria-hidden="true" />
                    Add to Calendar (.ics)
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={handleResetBooking}>
                    Book Another Visit
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} aria-labelledby={headingId} onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="booking-service">
                      Treatment <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      required
                      value={selectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value)}
                      data-error="service-error"
                    >
                      {DENTAL_SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.duration})
                        </option>
                      ))}
                    </select>
                    <div id="service-error" className="error-msg">
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>Please select a dental treatment.</span>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="booking-dentist">Consultation Preference</label>
                    <select
                      id="booking-dentist"
                      name="dentist"
                      value={specialistId}
                      onChange={(e) => setSpecialistId(e.target.value)}
                    >
                      {CLINIC_SPECIALISTS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset className="form-fieldset">
                  <legend>Visit Type</legend>
                  <div className="inline-radio-row">
                    <label className="inline-choice">
                      <input
                        type="radio"
                        name="patientType"
                        value="new"
                        checked={patientType === 'new'}
                        onChange={() => setPatientType('new')}
                      />
                      <span>New Patient</span>
                    </label>
                    <label className="inline-choice">
                      <input
                        type="radio"
                        name="patientType"
                        value="returning"
                        checked={patientType === 'returning'}
                        onChange={() => setPatientType('returning')}
                      />
                      <span>Returning Patient</span>
                    </label>
                  </div>
                </fieldset>

                <div className="field">
                  <label htmlFor="booking-date">
                    Preferred Date <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <span id="booking-date-hint" className="field-hint">
                    Mon–Sat regular hours • Sunday visits by prior appointment.
                  </span>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={todayStr}
                    required
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    aria-describedby="booking-date-hint"
                    data-error="date-error"
                  />
                  <div id="date-error" className="error-msg">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>Please choose a valid appointment date on or after today.</span>
                  </div>
                </div>

                <fieldset className="form-fieldset">
                  <legend>Preferred Time Slot (10 AM–1 PM &amp; 4 PM–9 PM)</legend>
                  <div className="radio-pill-grid">
                    {TIME_SLOTS.map((slot) => (
                      <div key={slot.id} className="radio-pill-option">
                        <input
                          type="radio"
                          id={`slot-${slot.id}`}
                          name="timeSlot"
                          value={slot.id}
                          checked={timeSlot === slot.id}
                          onChange={() => setTimeSlot(slot.id)}
                          className="visually-hidden"
                        />
                        <label htmlFor={`slot-${slot.id}`} className="radio-pill-label">
                          {slot.label}
                          <span>{slot.period}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>

                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="booking-name">
                      Full Name <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      enterKeyHint="next"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      data-error="name-error"
                    />
                    <div id="name-error" className="error-msg">
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>Enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="booking-phone">
                      Mobile Number <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="e.g. 78452 61103"
                      required
                      pattern="[0-9()+\-\s]{10,16}"
                      enterKeyHint="next"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      data-error="phone-error"
                    />
                    <div id="phone-error" className="error-msg">
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>Enter a valid 10-digit mobile number (e.g. 78452 61103).</span>
                    </div>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="booking-email">
                    Email Address <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <span id="booking-email-hint" className="field-hint">
                    Format: you@example.com — used for your appointment confirmation.
                  </span>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    enterKeyHint="next"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="booking-email-hint"
                    data-error="email-error"
                  />
                  <div id="email-error" className="error-msg">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="booking-notes">Notes or Dental Concerns (Optional)</label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    placeholder="E.g., Clear Aligners, Ceramic braces, wisdom tooth pain, or Sunday appointment request..."
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={isSubmitting}
                >
                  <CalendarCheck size={19} aria-hidden="true" />
                  {isSubmitting ? 'Confirming Request...' : 'Book Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
