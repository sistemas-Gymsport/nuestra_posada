import { memo, useId } from 'react';
import { eventConfig } from '../../config/eventConfig';
import Sparkles from '../decorations/Sparkles';
import { Flourish } from '../decorations/Flourish';

const LAYERS = [8, 7, 6, 5, 4, 3, 2, 1];

const TONES = {
  gold: {
    face: ['#fff6cf', '#f1d77a', '#c99a2b', '#fbe9a6', '#d4af37', '#8a6a1c'],
    edge: ['#6b4f12', '#3d2c08'],
    outline: '#fff3c4',
  },
  rose: {
    face: ['#fff1ef', '#f8b9b7', '#d9545a', '#ffd9d6', '#e66665', '#8b2635'],
    edge: ['#6e1a26', '#3a0c14'],
    outline: '#ffe4e2',
  },
};

const STOPS = [0, 0.18, 0.42, 0.52, 0.7, 1];

const GoldNumber = memo(function GoldNumber({ value, tone = 'gold', label }) {
  const id = useId().replace(/:/g, '');
  const t = TONES[tone] || TONES.gold;
  return (
    <svg className={`gold-number gold-number--${tone}`} viewBox="0 0 600 400" role="img" aria-label={label} focusable="false">
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0.35" y2="1">
          {t.face.map((c, i) => (
            <stop key={i} offset={STOPS[i]} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={`e${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.edge[0]} />
          <stop offset="1" stopColor={t.edge[1]} />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <text x="300" y="345" textAnchor="middle" className="gold-number__glyph">{value}</text>
        </clipPath>
      </defs>
      <g className="gold-number__depth">
        {LAYERS.map((i) => (
          <text key={i} x={300 + i * 0.8} y={345 + i * 1.6} textAnchor="middle" className="gold-number__glyph" fill={i > 4 ? t.edge[1] : `url(#e${id})`}>
            {value}
          </text>
        ))}
      </g>
      <text x="300" y="345" textAnchor="middle" className="gold-number__glyph gold-number__face" fill={`url(#f${id})`}>{value}</text>
      <g clipPath={`url(#c${id})`}>
        <rect className="gold-number__shine" x="-160" y="0" width="120" height="400" fill={`url(#s${id})`} />
      </g>
      <text x="300" y="345" textAnchor="middle" className="gold-number__glyph gold-number__outline" fill="none" stroke={t.outline} strokeWidth="2">{value}</text>
    </svg>
  );
});

const RAYS = Array.from({ length: 14 }, (_, i) => i);

export default function Anniversary() {
  const { anniversary: texts } = eventConfig.texts;
  const { anniversary, partnerAnniversary } = eventConfig;
  return (
    <section id="aniversario" className="section anniv" data-section aria-labelledby="anniv-title">
      <div className="anniv__bg" aria-hidden="true">
        <div className="anniv__rays" />
        <div className="anniv__halo" />
      </div>
      <Sparkles count={20} seed={11} />
      <div className="anniv__content">
        <div className="anniv__numbers">
          <div className="anniv__number" data-reveal="number">
            <div className="anniv__burst" aria-hidden="true">
              {RAYS.map((i) => (
                <span key={i} style={{ '--a': `${(360 / RAYS.length) * i}deg`, '--i': i }} />
              ))}
            </div>
            <GoldNumber value={anniversary.number} label={`${anniversary.number} años de ${anniversary.company}`} />
            <span className="anniv__brand" aria-hidden="true">{anniversary.company}</span>
          </div>
          <div className="anniv__number anniv__number--geo" data-reveal="number" style={{ '--d': '.45s' }}>
            <div className="anniv__burst" aria-hidden="true">
              {RAYS.map((i) => (
                <span key={i} style={{ '--a': `${(360 / RAYS.length) * i}deg`, '--i': i + 6 }} />
              ))}
            </div>
            <GoldNumber value={partnerAnniversary.number} tone="rose" label={`${partnerAnniversary.number} años de ${partnerAnniversary.company}`} />
            <span className="anniv__brand anniv__brand--geo" aria-hidden="true">{partnerAnniversary.company}</span>
          </div>
        </div>
        <Flourish className="anniv__flourish" />
        <h2 id="anniv-title" className="anniv__title" data-reveal="mask">{texts.title}</h2>
        <p className="anniv__text" data-reveal="blur" style={{ '--d': '.2s' }}>{texts.body}</p>
        <p className="script anniv__tagline" data-reveal="scale" style={{ '--d': '.35s' }}>{texts.tagline}</p>
      </div>
    </section>
  );
}
