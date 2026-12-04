import { useCallback, useEffect, useRef, useState } from 'react';
import { eventConfig } from '../../config/eventConfig';
import { burstConfetti } from '../animations/confetti';
import LogoPair from '../ui/LogoPair';
import PineBranch from '../decorations/PineBranch';
import Ornament from '../decorations/Ornament';
import Sparkles from '../decorations/Sparkles';
import useReducedMotion from '../../hooks/useReducedMotion';
import { startMusic } from '../../utils/music';

const PHASES = ['idle', 'seal', 'flap', 'card', 'exit'];

export default function Envelope({ onOpenStart, onReveal, onComplete }) {
  const [phase, setPhase] = useState('idle');
  const timers = useRef([]);
  const envRef = useRef(null);
  const reduced = useReducedMotion();
  const text = eventConfig.texts.envelope;
  const t = eventConfig.animations.envelope;

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const later = useCallback((fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const finish = useCallback(
    (delay) => {
      setPhase('exit');
      onReveal();
      later(onComplete, delay);
    },
    [later, onComplete, onReveal],
  );

  const open = () => {
    if (phase !== 'idle') return;
    startMusic();
    onOpenStart();
    if (reduced) {
      finish(320);
      return;
    }
    setPhase('seal');
    later(() => setPhase('flap'), t.sealGlowMs);
    later(() => setPhase('card'), t.sealGlowMs + t.flapOpenMs);
    later(() => {
      const rect = envRef.current?.getBoundingClientRect();
      if (rect) burstConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.2, { count: 36, power: 1.3 });
    }, t.sealGlowMs + t.flapOpenMs + 250);
    later(() => finish(t.exitMs), t.sealGlowMs + t.flapOpenMs + t.cardRiseMs);
  };

  const skip = () => {
    if (phase === 'exit') return;
    startMusic();
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    if (phase === 'idle') onOpenStart();
    finish(280);
  };

  const step = PHASES.indexOf(phase);
  const classes = ['opening', step >= 1 && 'is-seal', step >= 2 && 'is-flap', step >= 3 && 'is-card', step >= 4 && 'is-exit', phase === 'exit' && step < 3 && 'is-quick']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="dialog" aria-modal="true" aria-labelledby="opening-title" aria-describedby="opening-sub">
      <div className="opening__bg" aria-hidden="true" />
      <Sparkles count={18} seed={3} className="opening__sparkles" />
      <PineBranch className="opening__pine opening__pine--tl" />
      <PineBranch className="opening__pine opening__pine--tr" />
      <Ornament className="opening__ornament opening__ornament--a" color="red" size={40} string={70} pattern="band" />
      <Ornament className="opening__ornament opening__ornament--b" color="gold" size={34} string={120} pattern="star" />
      <Ornament className="opening__ornament opening__ornament--c" color="green" size={30} string={46} pattern="dots" />

      <div className="opening__inner">
        <LogoPair size="sm" priority className="opening__logos" />
        <h1 id="opening-title" className="opening__title">{text.title}</h1>

        <div className="envelope" ref={envRef} aria-hidden="true">
          <div className="envelope__back" />
          <div className="envelope__card">
            <span className="envelope__card-kicker">{text.cardKicker}</span>
            <span className="envelope__card-title">{eventConfig.eventTitle.main} {eventConfig.eventTitle.secondary}</span>
            <span className="envelope__card-year">{eventConfig.eventTitle.year}</span>
            <span className="envelope__card-line" />
            <span className="envelope__card-anniv">{eventConfig.complementaryName}</span>
          </div>
          <div className="envelope__front">
            <span className="envelope__foil">{eventConfig.date.longLabel}</span>
          </div>
          <div className="envelope__flap" />
          <div className="envelope__seal">
            <svg viewBox="0 0 100 100" focusable="false">
              <defs>
                <radialGradient id="sealGrad" cx="38%" cy="34%" r="70%">
                  <stop offset="0" stopColor="#fff3c4" />
                  <stop offset=".4" stopColor="#D4AF37" />
                  <stop offset="1" stopColor="#7a5c14" />
                </radialGradient>
              </defs>
              <path d="M50 2l7 6 9-2 4 8 9 2v9l7 6-4 8 4 8-7 6v9l-9 2-4 8-9-2-7 6-7-6-9 2-4-8-9-2v-9l-7-6 4-8-4-8 7-6v-9l9-2 4-8 9 2z" fill="url(#sealGrad)" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="#7a5c14" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="26" fill="none" stroke="#fff3c4" strokeWidth=".8" opacity=".7" />
              <path d="M50 30v40M32.7 40l34.6 20M32.7 60l34.6-20" stroke="#6b4f12" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M50 30l-4 5M50 30l4 5M50 70l-4-5M50 70l4-5" stroke="#6b4f12" strokeWidth="2" strokeLinecap="round" />
              <circle cx="50" cy="50" r="5" fill="#8B2635" />
            </svg>
          </div>
        </div>

        <p id="opening-sub" className="opening__sub">{text.subtitle}</p>
        <button type="button" className="btn btn--gold btn--breathe opening__cta" onClick={open} disabled={phase !== 'idle'}>
          <span>{text.button}</span>
        </button>
        <button type="button" className="opening__skip" onClick={skip}>
          {text.skip}
        </button>
      </div>
    </div>
  );
}
