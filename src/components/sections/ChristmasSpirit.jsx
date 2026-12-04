import { eventConfig } from '../../config/eventConfig';
import ChristmasTree from '../decorations/ChristmasTree';
import Sparkles from '../decorations/Sparkles';
import { Flourish } from '../decorations/Flourish';

export default function ChristmasSpirit() {
  const { spirit } = eventConfig.texts;
  return (
    <section id="espiritu" className="section spirit" data-section aria-labelledby="spirit-title">
      <div className="spirit__bg" aria-hidden="true">
        <div className="spirit__glow" />
        <div className="spirit__floor" />
      </div>
      <Sparkles count={22} seed={53} />
      <div className="spirit__content">
        <div className="spirit__tree" data-reveal="tree">
          <ChristmasTree />
        </div>
        <div className="spirit__words">
          <h2 id="spirit-title" className="visually-hidden">Espíritu navideño</h2>
          <blockquote className="spirit__quote" data-reveal="blur">
            <p>{spirit.quote}</p>
          </blockquote>
          <Flourish className="spirit__flourish" />
          <p className="script spirit__thanks" data-reveal="up" style={{ '--d': '.3s' }}>{spirit.thanks}</p>
        </div>
      </div>
    </section>
  );
}
