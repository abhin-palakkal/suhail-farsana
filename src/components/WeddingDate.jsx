import '././WeddingDate/WeddingDate.css';
import { Gem, MapPin } from 'lucide-react';
import weddingData from '../data/weddingData';
import DecorativeDivider from './DecorativeDivider';
import './WeddingDate/WeddingDate.css';

export default function WeddingDate() {
  return (
    <section className="date-section section-pad">
      <div className="date-card" data-reveal>
        <p className="eyebrow eyebrow--gold">Please join us</p>
        <Gem className="ring-icon" size={34} strokeWidth={1.2} />
        <h2>Wedding Ceremony</h2>
        <DecorativeDivider light />
        <div className="date-display">
          <span>
            {new Date(weddingData.weddingDate)
              .toLocaleDateString('en-US', { weekday: 'short' })
              .toUpperCase()}
          </span>
          <strong>{new Date(weddingData.weddingDate).getDate()}</strong>
          <span>
            {new Date(weddingData.weddingDate)
              .toLocaleDateString('en-US', { month: 'short' })
              .toUpperCase()}
            <br />
            {new Date(weddingData.weddingDate).getFullYear()}
          </span>
        </div>
        <p className="date-time">{weddingData.weddingTime}</p>
        <p className="date-venue">
          <MapPin size={16} /> {weddingData.weddingVenue}
        </p>
        <p className="date-location">Vallikad, Vadakara</p>
      </div>
    </section>
  );
}
