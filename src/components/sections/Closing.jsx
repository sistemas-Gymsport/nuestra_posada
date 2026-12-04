import { useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { burstConfetti } from '../animations/confetti';
import LogoPair from '../ui/LogoPair';
import PineBranch from '../decorations/PineBranch';
import Ornament from '../decorations/Ornament';
import Sparkles from '../decorations/Sparkles';
import { Flourish } from '../decorations/Flourish';

export default function Closing({ onBack }) {
  const { closing } = eventConfig.texts;
  const { date } = eventConfig;
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const r = el.getBoundingClientRect();
          burstConfetti(r.left + r.width / 2, r.top + r.height / 2, { count: 34, power: 1.4 });
          observer.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="despedida" className="section closing" data-section aria-labelledby="closing-title">
      <div className="closing__bg" aria-hidden="true">
        <div className="closing__glow" />
      </div>
      <PineBranch className="pine--corner pine--tl" />
      <PineBranch className="pine--corner pine--tr" />
      <div className="closing__ornaments" aria-hidden="true">
        <Ornament className="closing__orn closing__orn--a" color="gold" size={44} string={90} pattern="star" />
        <Ornament className="closing__orn closing__orn--b" color="red" size={36} string={150} pattern="band" />
        <Ornament className="closing__orn closing__orn--c" color="green" size={32} string={60} pattern="dots" />
        <Ornament className="closing__orn closing__orn--d" color="coral" size={38} string={120} pattern="band" />
      </div>
      <Sparkles count={20} seed={67} />
      <div className="closing__content">
        <LogoPair size="md" reveal="scale" />
        <h2 id="closing-title" ref={titleRef} className="closing__title gold-text" data-reveal="mask">{closing.title}</h2>
        {closing.paragraphs.map((p, i) => (
          <p key={i} className="closing__text" data-reveal="up" style={{ '--d': `${0.15 + i * 0.15}s` }}>{p}</p>
        ))}
        <p className="closing__emphasis" data-reveal="scale" style={{ '--d': '.45s' }}>{closing.emphasis}</p>
        <Flourish className="closing__flourish" />
        <p className="closing__signature" data-reveal="up">
          <span>{closing.signatureIntro}</span>
          <span className="script">{closing.signatureLead}</span>
          <span className="closing__signature-name">{closing.signatureName}</span>
        </p>
        <p className="closing__farewell gold-text" data-reveal="scale">{closing.farewell}</p>
        <p className="closing__date" data-reveal="up">
          <span>{date.longLabel}.</span>
          <span>{date.startTime}</span>
        </p>
        <button type="button" className="btn btn--outline closing__back" onClick={onBack}>
          <RotateCcw size={18} aria-hidden="true" />
          <span>{closing.backButton}</span>
        </button>
      </div>
      <footer className="closing__footer">
        {eventConfig.companies.primary.name} &amp; {eventConfig.companies.partner.name} · {eventConfig.eventName}
      </footer>
    </section>
  );
}
