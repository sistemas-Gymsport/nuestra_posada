import { memo } from 'react';
import { seededRandom } from '../../utils/device';

function point(p0, p1, p2, t) {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
}

function tangent(p0, p1, p2, t) {
  return [2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])];
}

function needles(curve, count, length, spread, rand) {
  const [p0, p1, p2] = curve;
  let d = '';
  for (let i = 0; i < count; i++) {
    const t = 0.03 + (i / count) * 0.97;
    const [x, y] = point(p0, p1, p2, t);
    const [tx, ty] = tangent(p0, p1, p2, t);
    const a = Math.atan2(ty, tx);
    const len = length * (1 - t * 0.5) * (0.82 + rand() * 0.36);
    for (const side of [-1, 1]) {
      const ang = a + side * (spread + rand() * 0.25);
      d += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + Math.cos(ang) * len).toFixed(1)} ${(y + Math.sin(ang) * len).toFixed(1)}`;
    }
  }
  return d;
}

function stem([p0, p1, p2]) {
  return `M${p0[0]} ${p0[1]}Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`;
}

const rand = seededRandom(42);
const MAIN = [[0, 18], [150, 34], [310, 128]];
const TWIG_A = [point(...MAIN, 0.32), [140, 100], [150, 168]];
const TWIG_B = [point(...MAIN, 0.58), [250, 40], [318, 36]];
const TWIG_C = [point(...MAIN, 0.18), [40, 70], [30, 140]];
const curves = [MAIN, TWIG_A, TWIG_B, TWIG_C];

const LAYERS = [
  { color: '#0b3221', width: 3.4, d: curves.map((c, i) => needles(c, i === 0 ? 30 : 16, i === 0 ? 40 : 30, 0.95, rand)).join('') },
  { color: '#13573a', width: 2.8, d: curves.map((c, i) => needles(c, i === 0 ? 28 : 14, i === 0 ? 33 : 25, 0.8, rand)).join('') },
  { color: '#1f8a52', width: 2.2, d: curves.map((c, i) => needles(c, i === 0 ? 22 : 11, i === 0 ? 24 : 18, 0.65, rand)).join('') },
  { color: '#4fb57c', width: 1.2, d: curves.map((c, i) => needles(c, i === 0 ? 14 : 7, i === 0 ? 16 : 12, 0.55, rand)).join('') },
];
const STEMS = curves.map(stem).join('');

const PineBranch = memo(function PineBranch({ className = '', style }) {
  return (
    <svg className={`pine ${className}`} style={style} viewBox="-30 -30 380 230" aria-hidden="true" focusable="false">
      <path d={STEMS} fill="none" stroke="#5b3b22" strokeWidth="4.5" strokeLinecap="round" />
      {LAYERS.map((layer) => (
        <path key={layer.color} d={layer.d} fill="none" stroke={layer.color} strokeWidth={layer.width} strokeLinecap="round" />
      ))}
      <g className="pine__berries">
        <circle cx="168" cy="72" r="6" fill="#c4373f" />
        <circle cx="178" cy="78" r="5" fill="#8B2635" />
        <circle cx="162" cy="82" r="4.5" fill="#E66665" />
        <circle cx="166" cy="70" r="1.8" fill="#fff" opacity=".7" />
      </g>
    </svg>
  );
});

export default PineBranch;
