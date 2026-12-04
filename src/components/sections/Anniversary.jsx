import { memo } from 'react';
import { eventConfig } from '../../config/eventConfig';
import Sparkles from '../decorations/Sparkles';
import { Flourish } from '../decorations/Flourish';

const LAYERS = [8, 7, 6, 5, 4, 3, 2, 1];

const GoldNumber = memo(function GoldNumber({ value }) {
  return (
    <svg className="gold-number" viewBox="0 0 600 400" role="img" aria-label={`${value} años`} focusable="false">
      <defs>
        <linearGradient id="goldFace" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset=".18" stopColor="#f1d77a" />
          <stop offset=".42" stopColor="#c99a2b" />
          <stop offset=".52" stopColor="#fbe9a6" />
          <stop offset=".7" stopColor="#d4af37" />
          <stop offset="1" stopColor="#8a6a1c" />
        </linearGradient>
        <linearGradient id="goldEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b4f12" />
          <stop offset="1" stopColor="#3d2c08" />
        </linearGradient>
        <linearGradient id="shineBand" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="numberClip">
          <text x="300" y="345" textAnchor="middle" className="gold-number__glyph">{value}</text>
        </clipPath>
      </defs>
      <g className="gold-number__depth">
        {LAYERS.map((i) => (
          <text key={i} x={300 + i * 0.8} y={345 + i * 1.6} textAnchor="middle" className="gold-number__glyph" fill={i > 4 ? '#3d2c08' : 'url(#goldEdge)'}>
            {value}
          </text>
        ))}
      </g>
      <text x="300" y="345" textAnchor="middle" className="gold-number__glyph gold-number__face" fill="url(#goldFace)">{value}</text>
      <g clipPath="url(#numberClip)">
        <rect className="gold-number__shine" x="-160" y="0" width="120" height="400" fill="url(#shineBand)" />
      </g>
      <text x="300" y="345" textAnchor="middle" className="gold-number__glyph gold-number__outline" fill="none" stroke="#fff3c4" strokeWidth="2" pathLength="1">{value}</text>
    </svg>
  );
});

const RAYS = Array.from({ length: 14 }, (_, i) => i);

export default function Anniversary() {
  const { anniversary } = eventConfig.texts;
  return (
    <section id="aniversario" className="section anniv" data-section aria-labelledby="anniv-title">
      <div className="anniv__bg" aria-hidden="true">
        <div className="anniv__rays" />
        <div className="anniv__halo" />
      </div>
      <Sparkles count={20} seed={11} />
      <div className="anniv__content">
        <div className="anniv__number" data-reveal="number">
          <div className="anniv__burst" aria-hidden="true">
            {RAYS.map((i) => (
              <span key={i} style={{ '--a': `${(360 / RAYS.length) * i}deg`, '--i': i }} />
            ))}
          </div>
          <GoldNumber value={eventConfig.anniversary.number} />
          <span className="anniv__brand" aria-hidden="true">{eventConfig.anniversary.company}</span>
        </div>
        <Flourish className="anniv__flourish" />
        <h2 id="anniv-title" className="anniv__title" data-reveal="mask">{anniversary.title}</h2>
        <p className="anniv__text" data-reveal="blur" style={{ '--d': '.2s' }}>{anniversary.body}</p>
        <p className="script anniv__tagline" data-reveal="scale" style={{ '--d': '.35s' }}>{anniversary.tagline}</p>
      </div>
    </section>
  );
}
