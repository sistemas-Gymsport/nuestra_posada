import { memo } from 'react';

export const Flourish = memo(function Flourish({ className = '' }) {
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 240 24" aria-hidden="true" focusable="false">
      <path d="M4 12h86M150 12h86" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M90 12c8-9 18-9 22 0-4 9-14 9-22 0zM150 12c-8-9-18-9-22 0 4 9 14 9 22 0z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M120 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="currentColor" />
      <circle cx="4" cy="12" r="2" fill="currentColor" />
      <circle cx="236" cy="12" r="2" fill="currentColor" />
    </svg>
  );
});

export const FrameCorner = memo(function FrameCorner({ className = '' }) {
  return (
    <svg className={`frame-corner ${className}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path d="M6 114V40C6 20 20 6 40 6h74" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 114V48c0-18 14-32 32-32h66" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".7" />
      <path d="M28 28c10 0 18 6 18 16-8 0-14-4-18-10M28 28c0 10 6 18 16 18 0-8-4-14-10-18" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="28" cy="28" r="3.2" fill="currentColor" />
    </svg>
  );
});

export const Holly = memo(function Holly({ className = '' }) {
  return (
    <svg className={`holly ${className}`} viewBox="0 0 160 80" aria-hidden="true" focusable="false">
      <path d="M80 44C62 20 34 14 10 26c10 4 12 12 10 18 8-4 16-2 18 6 6-8 14-8 20-2 4-8 12-8 22-4z" fill="#0b6b3e" />
      <path d="M80 44C98 20 126 14 150 26c-10 4-12 12-10 18-8-4-16-2-18 6-6-8-14-8-20-2-4-8-12-8-22-4z" fill="#008D50" />
      <path d="M80 44C60 32 38 28 18 30M80 44c20-12 42-16 62-14" stroke="#06331e" strokeWidth="1.2" fill="none" opacity=".6" />
      <circle cx="72" cy="48" r="8" fill="#8B2635" />
      <circle cx="88" cy="48" r="8" fill="#c4373f" />
      <circle cx="80" cy="60" r="8" fill="#E66665" />
      <circle cx="69" cy="45" r="2.2" fill="#fff" opacity=".7" />
      <circle cx="85" cy="45" r="2.2" fill="#fff" opacity=".7" />
      <circle cx="77" cy="57" r="2.2" fill="#fff" opacity=".7" />
    </svg>
  );
});
