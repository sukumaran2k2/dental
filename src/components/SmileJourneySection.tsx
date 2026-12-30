import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

const CARE_STEPS = [
  {
    step: '01',
    title: 'Digital Scan & Diagnosis',
    desc: 'Comprehensive oral exam and digital diagnostics to evaluate enamel shade, gum health, and alignment.',
  },
  {
    step: '02',
    title: 'Transparent Smile Roadmap',
    desc: 'Dr. E. Agila walks you through your treatment choices—from laser whitening to aligners or implants—with clear timelines.',
  },
  {
    step: '03',
    title: 'Gentle, Unhurried Treatment',
    desc: 'Modern multi-speciality equipment, laser precision, and comfort-first care keep every visit calm.',
  },
  {
    step: '04',
    title: 'Preventive Long-Term Glow',
    desc: 'Personalized home enamel care and routine checkups to protect your natural smile for years.',
  },
];

export const SmileJourneySection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updatePositionFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.round(Math.min(100, Math.max(0, pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="smile-journey" className="section section-alt">
      <div className="container">
        <div className="section-header reveal-card">
          <span className="section-eyebrow">Real Smile Transformation</span>
          <h2 className="section-title">See the difference before you begin</h2>
          <p className="section-lead">
            Drag directly across the photo or use the slider below to compare crowded, uneven teeth
            transforming into an aligned, naturally bright smile after clinical care.
          </p>
        </div>

        <div className="journey-grid">
          <div className="comparison-card reveal-card">
            <div
              ref={stageRef}
              className="comparison-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Base Layer: Before / Crowded Teeth (visible on the right side from sliderPos% to 100%) */}
              <div className="comparison-layer">
                <img
                  src="/images/comparison/smile-before.jpg"
                  alt="Natural smile before treatment showing crowded, slightly rotated teeth and mild yellowing"
                  className="comparison-real-img"
                  draggable={false}
                  decoding="async"
                />
              </div>

              {/* Top Clipped Layer: After / Bright Aligned Teeth (visible on the left side from 0% to sliderPos%) */}
              <div
                className="comparison-layer comparison-after"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/comparison/smile-after.jpg"
                  alt="Same smile after orthodontic alignment and enamel brightening showing straight, even teeth"
                  className="comparison-real-img"
                  draggable={false}
                  decoding="async"
                />
              </div>

              <span className="comparison-badge left comparison-badge-after">
                After Clinical Care
              </span>
              <span className="comparison-badge right">Before</span>

              <div className="comparison-divider" style={{ left: `${sliderPos}%` }}>
                <div className="comparison-handle" aria-hidden="true">
                  <MoveHorizontal size={18} />
                </div>
              </div>
            </div>

            <div className="comparison-range-wrap">
              <label htmlFor="smile-compare-slider" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                Smile comparison slider ({sliderPos}% After view)
              </label>
              <input
                id="smile-compare-slider"
                type="range"
                min={0}
                max={100}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="comparison-range"
              />
            </div>
          </div>

          <div className="process-steps">
            {CARE_STEPS.map((item) => (
              <div key={item.step} className="process-step reveal-card">
                <div className="step-num" aria-hidden="true">
                  {item.step}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-body)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
