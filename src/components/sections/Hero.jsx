import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import LogoPair from '../ui/LogoPair';
import PineBranch from '../decorations/PineBranch';
import Ornament from '../decorations/Ornament';
import StringLights from '../decorations/StringLights';
import Sparkles from '../decorations/Sparkles';

const ORNAMENTS = [
  { color: 'red', size: 46, string: 70, pattern: 'band', pos: 'a', depth: '-0.08' },
  { color: 'gold', size: 38, string: 130, pattern: 'star', pos: 'b', depth: '-0.14' },
  { color: 'green', size: 30, string: 40, pattern: 'dots', pos: 'c', depth: '-0.05' },
  { color: 'gold', size: 42, string: 96, pattern: 'band', pos: 'd', depth: '-0.12' },
  { color: 'coral', size: 34, string: 150, pattern: 'dots', pos: 'e', depth: '-0.1' },
  { color: 'ivory', size: 28, string: 60, pattern: 'star', pos: 'f', depth: '-0.06' },
];

export default function Hero({ headingRef }) {
  const sectionRef = useRef(null);
  const { hero } = eventConfig.texts;
  const { eventTitle, date, anniversary, partnerAnniversary } = eventConfig;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      frame = 0;
      section.style.setProperty('--mx', mx.toFixed(3));
      section.style.setProperty('--my', my.toFixed(3));
    };
    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    section.addEventListener('pointermove', onMove);
    return () => {
      section.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const jingle = (e) => {
    const el = e.target.closest('.ornament');
    if (!el) return;
    el.classList.remove('is-jingle');
    void el.offsetWidth;
    el.classList.add('is-jingle');
  };

  return (
    <section id="portada" ref={sectionRef} className="section hero" data-section aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__beams" />
      </div>
      <StringLights className="hero__lights" />
      <div className="hero__ornaments" onPointerDown={jingle} aria-hidden="true">
        {ORNAMENTS.map((o) => (
          <div key={o.pos} className={`hero__ornament-slot hero__ornament-slot--${o.pos}`} data-depth={o.depth}>
            <Ornament color={o.color} size={o.size} string={o.string} pattern={o.pattern} />
          </div>
        ))}
      </div>
      <PineBranch className="pine--corner pine--tl" />
      <PineBranch className="pine--corner pine--tr" />
      <PineBranch className="pine--corner pine--bl" />
      <PineBranch className="pine--corner pine--br" />
      <Sparkles count={16} seed={7} />

      <div className="hero__content">
        <LogoPair size="md" priority reveal="scale" className="hero__logos" />
        <p className="hero__companies" data-reveal="up" style={{ '--d': '.15s' }}>{hero.companies}</p>
        <p className="script hero__intro" data-reveal="up" style={{ '--d': '.3s' }}>{hero.intro}</p>
        <h1 id="hero-title" ref={headingRef} tabIndex={-1} className="hero__title">
          <span className="visually-hidden">{`${eventTitle.main} ${eventTitle.secondary} ${eventTitle.year}`}</span>
          <span className="hero__posada" data-reveal="letters" aria-hidden="true">
            {eventTitle.main.toUpperCase().split('').map((ch, i) => (
              <span key={i} className="hero__letter" style={{ '--i': i }}>{ch}</span>
            ))}
          </span>
          <span className="hero__navidena" data-reveal="mask" style={{ '--d': '.75s' }} aria-hidden="true">{eventTitle.secondary.toUpperCase()}</span>
          <span className="hero__year gold-text" data-reveal="scale" style={{ '--d': '.95s' }} aria-hidden="true">{eventTitle.year}</span>
        </h1>
        <p className="script hero__intro hero__intro--second" data-reveal="up" style={{ '--d': '1.1s' }}>{hero.anniversaryIntro}</p>
        <div className="hero__annivs">
          <p className="hero__anniv" data-reveal="up" style={{ '--d': '1.25s' }}>
            <span className="hero__anniv-number gold-text">{anniversary.number}<sup>.º</sup></span>
            <span className="hero__anniv-label">{hero.anniversaryLabel}<strong>{anniversary.company}</strong></span>
          </p>
          <span className="script hero__annivs-join" data-reveal="scale" style={{ '--d': '1.35s' }}>y el</span>
          <p className="hero__anniv hero__anniv--geo" data-reveal="up" style={{ '--d': '1.45s' }}>
            <span className="hero__anniv-number rose-text">{partnerAnniversary.number}<sup>.º</sup></span>
            <span className="hero__anniv-label">{hero.anniversaryLabel}<strong>{partnerAnniversary.company}</strong></span>
          </p>
        </div>
        <p className="hero__date" data-reveal="up" style={{ '--d': '1.6s' }}>
          <span>{date.longLabel}</span>
          <span className="hero__date-sep" aria-hidden="true" />
          <span className="hero__time">{date.startTime}</span>
        </p>
      </div>

      <a className="scroll-cue" href="#aniversario">
        <span>{hero.scrollCue}</span>
        <ChevronDown aria-hidden="true" size={22} />
      </a>
    </section>
  );
}
