import { memo, useId } from 'react';

const THEMES = {
  red: { body: ['#c4373f', '#8B2635', '#5a1622'], lid: ['#e0525a', '#a12d3c'], ribbon: ['#f7e7a9', '#D4AF37', '#8a6a1c'], dots: '#f4e2a6' },
  green: { body: ['#0aa05c', '#006B3C', '#033d22'], lid: ['#14b06a', '#007a44'], ribbon: ['#f7e7a9', '#D4AF37', '#8a6a1c'], dots: '#e8d2a1' },
  ivory: { body: ['#fffaf0', '#E8D2A1', '#b99d62'], lid: ['#ffffff', '#efdcb2'], ribbon: ['#ffb1b0', '#E66665', '#8B2635'], dots: '#E66665' },
  gold: { body: ['#f7e7a9', '#D4AF37', '#8a6a1c'], lid: ['#fff3c4', '#d9b544'], ribbon: ['#e05a5f', '#8B2635', '#4a1019'], dots: '#fff5e5' },
};

const Gift = memo(function Gift({ theme = 'red', className = '' }) {
  const id = useId().replace(/:/g, '');
  const t = THEMES[theme] || THEMES.red;
  return (
    <svg className={`gift ${className}`} viewBox="0 0 140 156" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`gb${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.body[0]} />
          <stop offset=".55" stopColor={t.body[1]} />
          <stop offset="1" stopColor={t.body[2]} />
        </linearGradient>
        <linearGradient id={`gl${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.lid[0]} />
          <stop offset="1" stopColor={t.lid[1]} />
        </linearGradient>
        <linearGradient id={`gr${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={t.ribbon[2]} />
          <stop offset=".45" stopColor={t.ribbon[0]} />
          <stop offset="1" stopColor={t.ribbon[1]} />
        </linearGradient>
        <clipPath id={`gc${id}`}>
          <rect x="14" y="64" width="112" height="82" rx="4" />
        </clipPath>
      </defs>
      <ellipse className="gift__shadow" cx="70" cy="149" rx="56" ry="6" fill="#000" opacity=".28" />
      <g className="gift__box">
        <rect x="14" y="64" width="112" height="82" rx="4" fill={`url(#gb${id})`} />
        <g fill={t.dots} opacity=".35">
          <circle cx="32" cy="84" r="3" />
          <circle cx="44" cy="112" r="3" />
          <circle cx="30" cy="132" r="2.4" />
          <circle cx="104" cy="88" r="3" />
          <circle cx="96" cy="120" r="2.4" />
          <circle cx="112" cy="134" r="3" />
        </g>
        <rect x="60" y="64" width="20" height="82" fill={`url(#gr${id})`} />
        <g clipPath={`url(#gc${id})`}>
          <g transform="rotate(20 0 100)">
            <rect className="gift__shine" x="-40" y="40" width="26" height="140" fill="#fff" opacity=".28" />
          </g>
        </g>
      </g>
      <g className="gift__lid">
        <rect x="6" y="46" width="128" height="24" rx="4" fill={`url(#gl${id})`} />
        <rect x="6" y="64" width="128" height="6" fill="#000" opacity=".12" />
        <rect x="58" y="46" width="24" height="24" fill={`url(#gr${id})`} />
        <path d="M70 46C52 14 24 22 36 42c6 9 22 8 34 4z" fill={`url(#gr${id})`} stroke={t.ribbon[2]} strokeWidth="1" />
        <path d="M70 46C88 14 116 22 104 42c-6 9-22 8-34 4z" fill={`url(#gr${id})`} stroke={t.ribbon[2]} strokeWidth="1" />
        <path d="M66 48l-10 22 8-3 4 7M74 48l10 22-8-3-4 7" fill={t.ribbon[1]} opacity=".9" />
        <ellipse cx="70" cy="45" rx="9" ry="7" fill={t.ribbon[1]} stroke={t.ribbon[2]} strokeWidth="1" />
        <ellipse cx="67" cy="43" rx="3" ry="2" fill="#fff" opacity=".6" />
      </g>
    </svg>
  );
});

export default Gift;
