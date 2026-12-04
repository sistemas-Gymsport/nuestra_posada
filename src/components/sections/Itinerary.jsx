import { eventConfig } from '../../config/eventConfig';
import ItineraryIcon from '../decorations/ItineraryIcon';
import Sparkles from '../decorations/Sparkles';

export default function Itinerary() {
  const { itinerary: texts } = eventConfig.texts;
  return (
    <section id="itinerario" className="section itin" data-section aria-labelledby="itin-title">
      <div className="itin__bg" aria-hidden="true" />
      <Sparkles count={14} seed={31} />
      <div className="itin__content">
        <h2 id="itin-title" className="itin__title" data-reveal="mask">{texts.title}</h2>
        <div className="timeline" data-timeline>
          <div className="timeline__track" aria-hidden="true">
            <div className="timeline__fill" />
            <div className="timeline__head-wrap">
              <span className="timeline__head" />
            </div>
          </div>
          <ol className="timeline__list">
            {eventConfig.itinerary.map((item, i) => (
              <li key={item.id} className={`timeline__item timeline__item--${i % 2 ? 'right' : 'left'}`} data-reveal={i % 2 ? 'right' : 'left'}>
                <span className="timeline__medal" aria-hidden="true">
                  <ItineraryIcon name={item.icon} />
                </span>
                <div className="timeline__card">
                  {item.when && <p className="timeline__when">{item.when}</p>}
                  <h3 className="timeline__name">{item.title}</h3>
                  <p className="timeline__text">{item.text}</p>
                  {item.note && (
                    <p className="timeline__note">
                      <strong>{item.note}</strong>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
