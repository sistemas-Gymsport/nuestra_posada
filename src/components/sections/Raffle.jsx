import { useRef } from 'react';
import { eventConfig } from '../../config/eventConfig';
import { burstFromElement } from '../animations/confetti';
import Gift from '../decorations/Gift';
import Sparkles from '../decorations/Sparkles';

const GIFTS = [
  { theme: 'green', size: 'sm' },
  { theme: 'gold', size: 'lg' },
  { theme: 'ivory', size: 'md' },
];

export default function Raffle() {
  const { raffle } = eventConfig.texts;
  const timers = useRef(new Map());

  const celebrate = (e) => {
    const button = e.currentTarget;
    burstFromElement(button.querySelector('.gift'), { power: 1.1 });
    button.classList.remove('is-popped');
    void button.offsetWidth;
    button.classList.add('is-popped');
    window.clearTimeout(timers.current.get(button));
    timers.current.set(button, window.setTimeout(() => button.classList.remove('is-popped'), 900));
  };

  return (
    <section id="sorteo" className="section raffle" data-section aria-labelledby="raffle-title">
      <div className="raffle__bg" aria-hidden="true">
        <div className="raffle__ribbon raffle__ribbon--a" />
        <div className="raffle__ribbon raffle__ribbon--b" />
      </div>
      <Sparkles count={16} seed={41} tone="ivory" />
      <div className="raffle__content">
        <h2 id="raffle-title" className="raffle__title" data-reveal="mask">{raffle.title}</h2>
        <p className="raffle__text" data-reveal="up" style={{ '--d': '.15s' }}>{raffle.body}</p>
        <div className="raffle__gifts" data-reveal="scale" style={{ '--d': '.25s' }}>
          {GIFTS.map((g, i) => (
            <button
              key={g.theme}
              type="button"
              className={`raffle__gift raffle__gift--${g.size}`}
              style={{ '--i': i }}
              onClick={celebrate}
              aria-label={`Regalo decorativo ${i + 1}: tócalo para lanzar confeti`}
            >
              <Gift theme={g.theme} />
            </button>
          ))}
        </div>
        <p className="raffle__hint" data-reveal="up" style={{ '--d': '.35s' }}>{raffle.hint}</p>
        <p className="raffle__highlight script" data-reveal="scale" style={{ '--d': '.45s' }}>{raffle.highlight}</p>
      </div>
    </section>
  );
}
