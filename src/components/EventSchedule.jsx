import './EventSchedule/EventSchedule.css';

import {
  CalendarDays,
  Clock,
  Flower2,
  HeartHandshake,
  MapPin,
} from 'lucide-react';

import weddingData from '../data/weddingData';
import DecorativeDivider from './DecorativeDivider';

const icons = {
  mehndi: Flower2,
  rings: HeartHandshake,
};

export default function EventSchedule() {
  return (
    <section className="events section-paper section-pad" id="events">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Save the date</p>
        <h2>Event Schedule</h2>
        <DecorativeDivider />
      </div>

      <div className="event-grid">
        {weddingData.events.map(event => {
          const Icon = icons[event.icon] || CalendarDays;

          return (
            <article className="event-card" key={event.name} data-reveal>
              <Icon className="event-icon" size={30} strokeWidth={1.2} />

              <h3>{event.name}</h3>

              <p>
                <CalendarDays size={15} />
                <span>{event.date}</span>
              </p>

              <p>
                <Clock size={15} />
                <span>{event.time}</span>
              </p>

              {event.venue && (
                <p className="event-venue">
                  <MapPin size={15} />
                  <span>{event.venue}</span>
                </p>
              )}

              {event.note && <span className="event-note">{event.note}</span>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
