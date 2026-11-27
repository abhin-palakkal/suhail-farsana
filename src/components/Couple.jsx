import { useState } from 'react';

import './Couple/Couple.css';
import weddingData from '../data/weddingData';
import BotanicalDecoration from './BotanicalDecoration';
import DecorativeDivider from './DecorativeDivider';

function Portrait({ src, name, role }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="person" data-reveal>
      <div className="portrait-frame">
        {src && !imageError ? (
          <img
            src={src}
            alt={`${name}, ${role}`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="portrait-placeholder">
            <span>{name?.charAt(0) || '?'}</span>
          </div>
        )}
      </div>

      <h3>{name}</h3>
      <p className="person-role">{role}</p>
    </article>
  );
}

export default function Couple() {
  return (
    <section className="couple section-paper section-pad" id="couple">
      <BotanicalDecoration className="section-leaf section-leaf--left" />
      <BotanicalDecoration className="section-leaf section-leaf--right" />

      <div className="section-heading" data-reveal>
        <p className="eyebrow">Two families, one beautiful beginning</p>
        <h2>The Couple</h2>
        <DecorativeDivider />
      </div>

      <div className="couple-grid">
        <Portrait
          src={weddingData.groomImage}
          name={weddingData.groomName}
          role={weddingData.groomRole}
        />

        <div className="couple-heart" aria-hidden="true">
          ♡
        </div>

        <Portrait
          src={weddingData.brideImage}
          name={weddingData.brideName}
          role={weddingData.brideRole}
        />
      </div>

      <p className="arranged-message" data-reveal>
        {weddingData.arrangedMessage}
      </p>
    </section>
  );
}
