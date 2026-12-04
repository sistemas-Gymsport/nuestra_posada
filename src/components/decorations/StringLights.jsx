import { memo } from 'react';

const COLORS = ['#ffd76a', '#ff6b6b', '#7dffb0', '#fff1c9', '#ffb347'];
const SWAGS = [
  [0, 0, 250, 70, 500, 4],
  [500, 4, 750, 70, 1000, 0],
];

function q(a, b, c, t) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * b + t * t * c;
}

const BULBS = [];
SWAGS.forEach(([x0, y0, cx, cy, x1, y1], s) => {
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    BULBS.push({ x: q(x0, cx, x1, t), y: q(y0, cy, y1, t), color: COLORS[(i + s * 2) % COLORS.length], delay: ((i * 0.37 + s * 0.9) % 2.4).toFixed(2) });
  }
});

const StringLights = memo(function StringLights({ className = '' }) {
  return (
    <svg className={`string-lights ${className}`} viewBox="0 -10 1000 110" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="bulbGlow">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="1" />
          <stop offset=".35" stopColor="#ffd76a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd76a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {SWAGS.map(([x0, y0, cx, cy, x1, y1]) => (
        <path key={x0} d={`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="#1d3b2c" strokeWidth="2.4" />
      ))}
      {BULBS.map((b, i) => (
        <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`}>
          <circle className="string-lights__glow" r="20" fill="url(#bulbGlow)" style={{ animationDelay: `${b.delay}s` }} />
          <rect x="-3" y="-2" width="6" height="6" rx="1" fill="#6b5418" />
          <ellipse className="string-lights__bulb" cx="0" cy="10" rx="5" ry="8" fill={b.color} style={{ animationDelay: `${b.delay}s` }} />
        </g>
      ))}
    </svg>
  );
});

export default StringLights;
