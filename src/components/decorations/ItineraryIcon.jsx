import { memo } from 'react';

const ICONS = {
  welcome: (
    <>
      <path d="M13 42V21a11 11 0 0 1 22 0v21" />
      <path d="M8 42h32" />
      <circle cx="24" cy="21" r="5.5" strokeDasharray="2.2 1.6" />
      <path d="M21.5 26.5l2.5 2.6 2.5-2.6" />
      <circle cx="30" cy="34" r="1.2" fill="currentColor" />
      <path d="M5 14c0-3 2-5 4-5s4 2 4 5v2H5zM9 16v2" />
      <path d="M35 14c0-3 2-5 4-5s4 2 4 5v2h-8zM39 16v2" />
    </>
  ),
  dinner: (
    <>
      <circle cx="24" cy="26" r="11" />
      <circle cx="24" cy="26" r="6.5" strokeDasharray="2 2" />
      <path d="M7 10v9a3 3 0 0 0 3 3v18M10 10v8M13 10v9a3 3 0 0 1-3 3" />
      <path d="M41 40V10c-3 2-4.5 6-4.5 11 0 3 1.5 4 4.5 4" />
      <path d="M24 9l1 2.2 2.4.4-1.7 1.7.4 2.4L24 14.6l-2.1 1.1.4-2.4-1.7-1.7 2.4-.4z" fill="currentColor" stroke="none" />
    </>
  ),
  gift: (
    <>
      <rect x="10" y="22" width="28" height="19" rx="1.5" />
      <rect x="8" y="16" width="32" height="7" rx="1.5" />
      <path d="M24 16v25" />
      <path d="M24 16c-3-6-10-7-10-2 0 3 6 3 10 2zM24 16c3-6 10-7 10-2 0 3-6 3-10 2z" />
      <path d="M6 7l.8 1.8L8.6 9.6 6.8 10.4 6 12.2 5.2 10.4 3.4 9.6 5.2 8.8zM42 5l.8 1.8 1.8.8-1.8.8L42 10.2l-.8-1.8-1.8-.8 1.8-.8z" fill="currentColor" stroke="none" />
    </>
  ),
  sparkles: (
    <>
      <path d="M20 8l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" />
      <path d="M37 26l1.6 4.4L43 32l-4.4 1.6L37 38l-1.6-4.4L31 32l4.4-1.6zM36 6l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" />
      <circle cx="9" cy="38" r="1.6" fill="currentColor" />
      <circle cx="26" cy="42" r="1.2" fill="currentColor" />
      <path d="M12 30l-2 3M42 17l2 2" />
    </>
  ),
};

const ItineraryIcon = memo(function ItineraryIcon({ name }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name] || ICONS.sparkles}
    </svg>
  );
});

export default ItineraryIcon;
