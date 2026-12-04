import { Clock, MapPin } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { getSafeMapsEmbedUrl, getSafeMapsUrl } from '../../utils/location';
import { Holly } from '../decorations/Flourish';
import PineBranch from '../decorations/PineBranch';

export default function DateLocation() {
  const { meeting } = eventConfig.texts;
  const { date, location } = eventConfig;
  const mapsUrl = getSafeMapsUrl(location.mapsUrl);
  const embedUrl = getSafeMapsEmbedUrl(location.mapsEmbedUrl);
  const venue = location.venueName.trim();
  const address = location.address.trim();
  const hasDetails = Boolean(venue || address || mapsUrl);

  return (
    <section id="fecha" className="section meet" data-section aria-labelledby="meet-title">
      <div className="meet__bg" aria-hidden="true" />
      <PineBranch className="meet__pine" />
      <div className="meet__content">
        <h2 id="meet-title" className="meet__title" data-reveal="mask">{meeting.title}</h2>
        <div className="meet__layout">
          <div className="calendar" data-reveal="flip">
            <span className="calendar__ring calendar__ring--l" aria-hidden="true" />
            <span className="calendar__ring calendar__ring--r" aria-hidden="true" />
            <div className="calendar__head">{date.weekday}</div>
            <div className="calendar__body">
              <Holly className="calendar__holly" />
              <span className="calendar__day">{date.day}</span>
              <span className="calendar__month">
                {date.month} {date.year}
              </span>
              <span className="calendar__divider" aria-hidden="true" />
              <span className="calendar__time">
                <Clock size={20} aria-hidden="true" />
                {date.startTime}
              </span>
            </div>
          </div>

          <div className="place" data-reveal="right" style={{ '--d': '.2s' }}>
            <span className="place__icon" aria-hidden="true">
              <MapPin size={26} />
            </span>
            <h3 className="place__title">{meeting.locationTitle}</h3>
            {hasDetails ? (
              <div className="place__details">
                {venue && <p className="place__venue">{venue}</p>}
                {address && <p className="place__address">{address}</p>}
              </div>
            ) : (
              <p className="place__pending">{meeting.pending}</p>
            )}
            {mapsUrl && (
              <div className="place__actions">
                <a className="btn btn--gold" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={18} aria-hidden="true" />
                  <span>{meeting.mapsButton}</span>
                  <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                </a>
              </div>
            )}
          </div>
        </div>
        {embedUrl && (
          <figure className="map-card" data-reveal="scale" style={{ '--d': '.15s' }}>
            <div className="map-card__frame">
              <iframe
                className="map-card__iframe"
                src={embedUrl}
                title={`Mapa de ubicación: ${venue || meeting.locationTitle}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <span className="map-card__corner map-card__corner--tl" aria-hidden="true" />
              <span className="map-card__corner map-card__corner--tr" aria-hidden="true" />
              <span className="map-card__corner map-card__corner--bl" aria-hidden="true" />
              <span className="map-card__corner map-card__corner--br" aria-hidden="true" />
            </div>
            {venue && (
              <figcaption className="map-card__caption">
                <MapPin size={16} aria-hidden="true" />
                <span>{venue}</span>
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
