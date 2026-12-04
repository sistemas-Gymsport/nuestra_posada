import { memo } from 'react';

const TIERS = [
  'M160 150L286 326Q254 342 224 330Q192 346 160 332Q128 346 96 330Q66 342 34 326Z',
  'M160 96L258 252Q232 266 208 255Q184 268 160 256Q136 268 112 255Q88 266 62 252Z',
  'M160 50L234 178Q214 190 196 181Q178 192 160 182Q142 192 124 181Q106 190 86 178Z',
  'M160 22L208 112Q194 121 180 115Q170 122 160 116Q150 122 140 115Q126 121 112 112Z',
];

const GARLANDS = [
  [[60, 296], [160, 338], [262, 282]],
  [[84, 226], [160, 258], [240, 214]],
  [[104, 156], [160, 182], [218, 146]],
  [[124, 96], [160, 112], [196, 86]],
];

const COLORS = ['gold', 'red', 'warm', 'mint'];

function q(p, t) {
  const u = 1 - t;
  return [u * u * p[0][0] + 2 * u * t * p[1][0] + t * t * p[2][0], u * u * p[0][1] + 2 * u * t * p[1][1] + t * t * p[2][1]];
}

const LIGHTS = [];
GARLANDS.forEach((g, gi) => {
  const n = [7, 6, 5, 4][gi];
  for (let i = 0; i < n; i++) {
    const [x, y] = q(g, (i + 0.5) / n);
    LIGHTS.push({ x, y: y + 4, color: COLORS[(i + gi) % COLORS.length] });
  }
});
[[118, 300], [204, 306], [130, 232], [190, 236], [146, 164], [178, 160], [252, 312], [70, 314]].forEach(([x, y], i) =>
  LIGHTS.push({ x, y, color: COLORS[(i + 2) % COLORS.length] }),
);
LIGHTS.sort((a, b) => b.y - a.y);

const ChristmasTree = memo(function ChristmasTree({ className = '' }) {
  return (
    <svg className={`tree ${className}`} viewBox="0 0 320 400" role="img" aria-label="Árbol de Navidad iluminado" focusable="false">
      <defs>
        <linearGradient id="treeFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f9a5c" />
          <stop offset=".5" stopColor="#006B3C" />
          <stop offset="1" stopColor="#063a22" />
        </linearGradient>
        <linearGradient id="treeShade" x1="0" x2="1">
          <stop offset=".5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
        <linearGradient id="garland" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a1c" />
          <stop offset=".5" stopColor="#f7e7a9" />
          <stop offset="1" stopColor="#b08a2a" />
        </linearGradient>
        <radialGradient id="lg-gold"><stop offset="0" stopColor="#fff6d0" /><stop offset=".3" stopColor="#ffd76a" stopOpacity=".8" /><stop offset="1" stopColor="#ffd76a" stopOpacity="0" /></radialGradient>
        <radialGradient id="lg-red"><stop offset="0" stopColor="#ffe0e0" /><stop offset=".3" stopColor="#ff5a5f" stopOpacity=".8" /><stop offset="1" stopColor="#ff5a5f" stopOpacity="0" /></radialGradient>
        <radialGradient id="lg-warm"><stop offset="0" stopColor="#ffffff" /><stop offset=".3" stopColor="#fff1c9" stopOpacity=".85" /><stop offset="1" stopColor="#fff1c9" stopOpacity="0" /></radialGradient>
        <radialGradient id="lg-mint"><stop offset="0" stopColor="#e6fff1" /><stop offset=".3" stopColor="#7dffb0" stopOpacity=".75" /><stop offset="1" stopColor="#7dffb0" stopOpacity="0" /></radialGradient>
        <radialGradient id="starGlow"><stop offset="0" stopColor="#fff6d0" stopOpacity=".95" /><stop offset=".4" stopColor="#D4AF37" stopOpacity=".45" /><stop offset="1" stopColor="#D4AF37" stopOpacity="0" /></radialGradient>
        <linearGradient id="starFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8a6a1c" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="372" rx="140" ry="14" fill="#000" opacity=".35" />
      <rect x="146" y="320" width="28" height="44" rx="3" fill="#5b3b22" />
      {TIERS.map((d) => (
        <g key={d}>
          <path d={d} fill="url(#treeFill)" />
          <path d={d} fill="url(#treeShade)" />
        </g>
      ))}
      {GARLANDS.map(([a, c, b], i) => (
        <path key={i} className="tree__garland" d={`M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`} fill="none" stroke="url(#garland)" strokeWidth="2.6" strokeLinecap="round" pathLength="1" style={{ '--i': i }} />
      ))}
      {LIGHTS.map((l, i) => (
        <g key={i} className={`tree__light tree__light--${l.color}`} style={{ '--i': i }} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)})`}>
          <circle className="tree__light-glow" r="12" fill={`url(#lg-${l.color})`} />
          <circle className="tree__light-bulb" r="3.4" />
        </g>
      ))}
      <g className="tree__gifts">
        <rect x="70" y="334" width="44" height="34" rx="3" fill="#8B2635" />
        <rect x="88" y="334" width="8" height="34" fill="#D4AF37" />
        <rect x="66" y="328" width="52" height="9" rx="2" fill="#a12d3c" />
        <rect x="196" y="340" width="50" height="28" rx="3" fill="#E8D2A1" />
        <rect x="216" y="340" width="9" height="28" fill="#E66665" />
        <rect x="192" y="334" width="58" height="9" rx="2" fill="#FFF5E5" />
        <rect x="118" y="348" width="30" height="20" rx="2" fill="#006B3C" />
        <rect x="130" y="348" width="6" height="20" fill="#D4AF37" />
      </g>
      <g className="tree__star" transform="translate(160 22)">
        <circle className="tree__star-glow" r="34" fill="url(#starGlow)" />
        <path d="M0-20L5.9-6.2 20.9-6.5 9.5 3.3 13.1 17.9 0 9.9-13.1 17.9-9.5 3.3-20.9-6.5-5.9-6.2Z" fill="url(#starFill)" stroke="#fff3c4" strokeWidth=".8" />
      </g>
    </svg>
  );
});

export default ChristmasTree;
