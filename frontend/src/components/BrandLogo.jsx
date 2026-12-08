import React from 'react';

export default function BrandLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <circle cx="32" cy="32" r="30" fill="#0B2545" />
      <circle className="brand-solar-disc" cx="32" cy="28" r="12" fill="#F59E0B" />
      <path
        className="brand-leaf-arc"
        d="M14 41C20 33 28 31 36 34C42 36.2 47 33 50 27C49 40 39 49 26 49C20.5 49 16.2 46 14 41Z"
        fill="#10B981"
      />
      <path
        d="M22 43C28 38 36 36 44 34"
        stroke="#ECFDF5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
