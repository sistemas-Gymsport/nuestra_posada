import { memo, useId } from 'react';

const PALETTES = {
  gold: ['#fff3c4', '#e3c158', '#a67c1b', '#5e440c'],
  red: ['#ffb1b0', '#E66665', '#8B2635', '#4a1019'],
  green: ['#8ff0bf', '#008D50', '#006B3C', '#062a18'],
  ivory: ['#ffffff', '#FFF5E5', '#E8D2A1', '#9b8250'],
  coral: ['#ffd0cf', '#f08584', '#E66665', '#8B2635'],
};

const Ornament = memo(function Ornament({ color = 'gold', size = 56, string = 60, pattern = 'band', className = '', style, depth }) {
  const id = useId().replace(/:/g, '');
  const p = PALETTES[color] || PALETTES.gold;
  return (
    <div
      className={`ornament ${className}`}
      style={{ ...style, '--string': `${string}px`, '--size': `${size}px` }}
      data-depth={depth}
      aria-hidden="true"
    >
      <span className="ornament__string" />
      <svg className="ornament__ball" viewBox="0 0 60 70" width={size} height={size * (70 / 60)} focusable="false">
        <defs>
          <radialGradient id={`b${id}`} cx="36%" cy="40%" r="72%">
            <stop offset="0" stopColor={p[0]} />
            <stop offset=".3" stopColor={p[1]} />
            <stop offset=".75" stopColor={p[2]} />
            <stop offset="1" stopColor={p[3]} />
          </radialGradient>
          <linearGradient id={`c${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#7a5c14" />
            <stop offset=".5" stopColor="#f7e7a9" />
            <stop offset="1" stopColor="#8a6a1c" />
          </linearGradient>
        </defs>
        <path d="M27 2a4 4 0 1 1 6 0" fill="none" stroke="#d4af37" strokeWidth="1.6" />
        <rect x="23" y="4" width="14" height="8" rx="2" fill={`url(#c${id})`} />
        <circle cx="30" cy="40" r="27" fill={`url(#b${id})`} />
        {pattern === 'band' && (
          <g fill="none" stroke="#f4e2a6" strokeOpacity=".85">
            <path d="M4 36c14 6 38 6 52 0" strokeWidth="2" />
            <path d="M5 44c14 6 36 6 50 0" strokeWidth="1" strokeDasharray="2 3" />
          </g>
        )}
        {pattern === 'star' && (
          <path d="M30 28l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#f4e2a6" opacity=".9" />
        )}
        {pattern === 'dots' && (
          <g fill="#f4e2a6" opacity=".85">
            <circle cx="18" cy="38" r="2" />
            <circle cx="30" cy="44" r="2.4" />
            <circle cx="42" cy="38" r="2" />
            <circle cx="24" cy="54" r="1.6" />
            <circle cx="36" cy="54" r="1.6" />
          </g>
        )}
        <ellipse cx="20" cy="28" rx="7" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-35 20 28)" />
        <circle cx="16" cy="36" r="1.6" fill="#fff" opacity=".6" />
      </svg>
    </div>
  );
});

export default Ornament;
