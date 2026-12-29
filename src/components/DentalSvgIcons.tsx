import React from 'react';
import type { DentalService } from '../data/clinicData';

export const BrandToothIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="brandToothWhite" x1="16" y1="6" x2="16" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E6F4F1" />
      </linearGradient>
    </defs>
    {/* Sculpted Tooth Silhouette */}
    <path
      d="M10.4 6.5C7.3 6.5 5.2 9.1 5.2 12.5C5.2 16.7 7.5 20.9 8.8 24.8C9.4 26.5 10.8 27.1 12 26.5C13.1 25.9 13.8 23.8 14.6 21.5C15.1 19.9 15.6 19.3 16 19.3C16.4 19.3 16.9 19.9 17.4 21.5C18.2 23.8 18.9 25.9 20 26.5C21.2 27.1 22.6 26.5 23.2 24.8C24.5 20.9 26.8 16.7 26.8 12.5C26.8 9.1 24.7 6.5 21.6 6.5C19.4 6.5 17.8 7.8 16 7.8C14.2 7.8 12.6 6.5 10.4 6.5Z"
      fill="url(#brandToothWhite)"
    />
    {/* Stylized 'A' Monogram & Smile Arch */}
    <path
      d="M12.2 16.2L16 10.8L19.8 16.2"
      stroke="#0F4C5C"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.5 14.7C14.8 15.6 17.2 15.6 18.5 14.7"
      stroke="#0D9488"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Laser Precision Sparkle */}
    <path
      d="M25.5 3.5L26.5 5.9L28.9 6.9L26.5 7.9L25.5 10.3L24.5 7.9L22.1 6.9L24.5 5.9L25.5 3.5Z"
      fill="#5EEAD4"
    />
  </svg>
);

export const ServiceDentalIcon: React.FC<{ type: DentalService['iconType'] }> = ({ type }) => {
  switch (type) {
    case 'checkup':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M9 5C6 5 4 7.4 4 10.6C4 14.4 6 18 7.2 21.4C7.7 22.8 9 23.4 10 22.9C11 22.4 11.6 20.5 12.3 18.5C12.8 17.2 13.4 16.6 14 16.6C14.6 16.6 15.2 17.2 15.7 18.5C16.4 20.5 17 22.4 18 22.9C19 23.4 20.3 22.8 20.8 21.4C22 18 24 14.4 24 10.6C24 7.4 22 5 19 5C17 5 15.5 6 14 6C12.5 6 11 5 9 5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M10.5 12L13 14.5L18 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'whitening':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 4L16.2 10.8L23 13L16.2 15.2L14 22L11.8 15.2L5 13L11.8 10.8L14 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M22 5L22.8 7.2L25 8L22.8 8.8L22 11L21.2 8.8L19 8L21.2 7.2L22 5Z" fill="currentColor" />
        </svg>
      );
    case 'aligners':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M4 13C4 9.5 8 7 14 7C20 7 24 9.5 24 13V15.5C24 18.5 20 21 14 21C8 21 4 18.5 4 15.5V13Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M9 10.5V17.5M14 10V18M19 10.5V17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'implant':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M8.5 5C6.5 5 5 6.8 5 9C5 11.4 6.5 13 8.5 13H19.5C21.5 13 23 11.4 23 9C23 6.8 21.5 5 19.5 5C17.5 5 16 6 14 6C12 6 10.5 5 8.5 5Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M10.5 13L11.5 23H16.5L17.5 13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10.5 16.5H17.5M11 19.8H17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'rootcanal':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="2" />
          <path d="M14 8.5V19.5M8.5 14H19.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="14" cy="14" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'pediatric':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2" />
          <circle cx="10.5" cy="11.5" r="1.25" fill="currentColor" />
          <circle cx="17.5" cy="11.5" r="1.25" fill="currentColor" />
          <path d="M9.5 15.8C10.7 17.8 12.2 18.7 14 18.7C15.8 18.7 17.3 17.8 18.5 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const HeroDentalIllustration: React.FC<{ isPaused: boolean }> = ({ isPaused }) => (
  <svg
    viewBox="0 0 320 300"
    fill="none"
    className={`dental-scene-svg ${isPaused ? 'motion-paused' : ''}`}
    role="img"
    aria-label="Illustration of a healthy sparkling tooth surrounded by gentle care rings"
  >
    <defs>
      <linearGradient id="toothBodyGrad" x1="160" y1="68" x2="160" y2="232" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E6F4F1" />
      </linearGradient>
      <linearGradient id="haloGrad" x1="40" y1="40" x2="280" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0D9488" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#0F4C5C" stopOpacity="0.06" />
      </linearGradient>
    </defs>

    {/* Ambient Care Rings */}
    <circle cx="160" cy="150" r="118" fill="url(#haloGrad)" />
    <circle
      cx="160"
      cy="150"
      r="102"
      stroke="#0D9488"
      strokeOpacity="0.28"
      strokeWidth="1.5"
      strokeDasharray="8 10"
      className="animate-orbit"
    />
    <circle
      cx="160"
      cy="150"
      r="82"
      stroke="#0F4C5C"
      strokeOpacity="0.14"
      strokeWidth="1.5"
    />

    {/* Floating Tooth Emblem */}
    <g className="animate-tooth-float">
      {/* Soft shadow */}
      <ellipse cx="160" cy="244" rx="44" ry="8" fill="#0F4C5C" fillOpacity="0.12" />

      {/* Tooth silhouette */}
      <path
        d="M122 86C98 86 84 104 84 130C84 159 100 187 109 214C113 226 123 231 132 227C140 223 145 208 150 193C154 182 157 177 160 177C163 177 166 182 170 193C175 208 180 223 188 227C197 231 207 226 211 214C220 187 236 159 236 130C236 104 222 86 198 86C183 86 172 94 160 94C148 94 137 86 122 86Z"
        fill="url(#toothBodyGrad)"
        stroke="#0F4C5C"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Enamel highlight */}
      <path
        d="M104 114C104 104 112 99 121 99"
        stroke="#5EEAD4"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Friendly calm smile */}
      <path
        d="M142 138C147 146 153 149 160 149C167 149 173 146 178 138"
        stroke="#0F4C5C"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="138" cy="126" r="3.5" fill="#0F4C5C" />
      <circle cx="182" cy="126" r="3.5" fill="#0F4C5C" />
    </g>

    {/* Sparkles */}
    <g className="animate-sparkle-1">
      <path
        d="M236 66L240.5 76.5L251 81L240.5 85.5L236 96L231.5 85.5L221 81L231.5 76.5L236 66Z"
        fill="#0D9488"
      />
    </g>
    <g className="animate-sparkle-2">
      <path
        d="M78 96L81.2 103.8L89 107L81.2 110.2L78 118L74.8 110.2L67 107L74.8 103.8L78 96Z"
        fill="#0284C7"
      />
    </g>
    <g className="animate-sparkle-3">
      <path
        d="M248 184L250.5 190.5L257 193L250.5 195.5L248 202L245.5 195.5L239 193L245.5 190.5L248 184Z"
        fill="#14B8A6"
      />
    </g>
  </svg>
);
