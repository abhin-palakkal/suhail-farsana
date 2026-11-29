import '././Venue/Venue.css';
import { MapPin, Navigation } from 'lucide-react';
import weddingData from '../data/weddingData';
import BotanicalDecoration from './BotanicalDecoration';
import DecorativeDivider from './DecorativeDivider';

export default function Venue() {
  return (
    <section className="venue section-paper section-pad" id="venue">
      <BotanicalDecoration className="section-leaf venue-leaf" />
      <div className="section-heading" data-reveal>
        <p className="eyebrow">We will be waiting for you</p>
        <h2>Venue</h2>
        <DecorativeDivider />
      </div>
      <div className="venue-layout" data-reveal>
        <div className="venue-photo">
          <img
            src={weddingData.venueImage}
            alt={weddingData.weddingVenue}
            onError={event => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <div className="venue-photo-placeholder">
            <span></span>
          </div>
        </div>
        <div className="venue-details">
          <h3>
            <MapPin size={20} /> {weddingData.weddingVenue}
          </h3>
          <p>{weddingData.venueAddress}</p>
          <a
            className="map-button"
            href={weddingData.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation size={16} /> Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
