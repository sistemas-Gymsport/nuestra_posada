import { useState } from 'react';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { downloadIcs } from '../../utils/ics';
import { getSafeMapsUrl } from '../../utils/location';
import { Holly } from '../decorations/Flourish';
import PineBranch from '../decorations/PineBranch';

export default function DateLocation() {
  const { meeting } = eventConfig.texts;
  const { date, location } = eventConfig;
  const [saved, setSaved] = useState(false);
  const mapsUrl = getSafeMapsUrl(location.mapsUrl);
  const venue = location.venueName.trim();
  const address = location.address.trim();
  const hasDetails = Boolean(venue || address || mapsUrl);

  const addToCalendar = () => {
    downloadIcs();
    setSaved(true);
  };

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
            <div className="place__actions">
              {mapsUrl && (
                <a className="btn btn--gold" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={18} aria-hidden="true" />
                  <span>{meeting.mapsButton}</span>
                  <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                </a>
              )}
              <button type="button" className="btn btn--outline" onClick={addToCalendar}>
                <CalendarPlus size={18} aria-hidden="true" />
                <span>{meeting.calendarButton}</span>
              </button>
            </div>
            <p className="place__status" role="status" aria-live="polite">
              {saved ? meeting.calendarDone : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
