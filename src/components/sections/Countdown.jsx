import { memo, useEffect, useState } from 'react';
import { eventConfig } from '../../config/eventConfig';
import Ornament from '../decorations/Ornament';
import Sparkles from '../decorations/Sparkles';

const TARGET = new Date(eventConfig.date.iso).getTime();

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    diff,
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

const UNITS = [
  { key: 'days', one: 'Día', many: 'Días' },
  { key: 'hours', one: 'Hora', many: 'Horas' },
  { key: 'minutes', one: 'Minuto', many: 'Minutos' },
  { key: 'seconds', one: 'Segundo', many: 'Segundos' },
];

const Unit = memo(function Unit({ value, label }) {
  const display = String(value).padStart(2, '0');
  return (
    <div className="count__unit">
      <span className="count__value">
        <span key={display} className="count__digits">{display}</span>
      </span>
      <span className="count__label">{label}</span>
    </div>
  );
});

function Timer() {
  const [time, setTime] = useState(getRemaining);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const next = getRemaining();
      setTime(next);
      if (next.diff > 0 && !document.hidden) timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    };
    const onVisibility = () => {
      window.clearTimeout(timer);
      if (!document.hidden) tick();
    };
    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (time.diff <= 0) {
    return (
      <p className="count__finished" role="status">
        {eventConfig.texts.countdown.finished}
      </p>
    );
  }

  return (
    <div className="count__grid" role="timer" aria-label={`Faltan ${time.days} días, ${time.hours} horas y ${time.minutes} minutos para la celebración`}>
      {UNITS.map((u, i) => (
        <div key={u.key} className="count__cell" data-reveal="drop" style={{ '--d': `${i * 0.12}s` }}>
          <Unit value={time[u.key]} label={time[u.key] === 1 ? u.one : u.many} />
        </div>
      ))}
    </div>
  );
}

export default function Countdown() {
  const { countdown } = eventConfig.texts;
  const { date } = eventConfig;
  return (
    <section id="cuenta-regresiva" className="section count" data-section aria-labelledby="count-title">
      <div className="count__bg" aria-hidden="true" />
      <div className="count__garland" aria-hidden="true">
        <Ornament color="gold" size={36} string={40} pattern="star" className="count__orn count__orn--1" />
        <Ornament color="ivory" size={30} string={80} pattern="dots" className="count__orn count__orn--2" />
        <Ornament color="green" size={34} string={56} pattern="band" className="count__orn count__orn--3" />
        <Ornament color="gold" size={28} string={110} pattern="dots" className="count__orn count__orn--4" />
      </div>
      <Sparkles count={12} seed={23} />
      <div className="count__content">
        <p className="eyebrow" data-reveal="up">{date.longLabel}</p>
        <h2 id="count-title" className="count__title" data-reveal="mask">{countdown.title}</h2>
        <Timer />
        <p className="count__note" data-reveal="up" style={{ '--d': '.5s' }}>
          {date.startTime} · {date.timeZoneLabel}
        </p>
      </div>
    </section>
  );
}
