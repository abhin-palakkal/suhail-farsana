import './Footer/Footer.css';

import { Heart, Sparkles } from 'lucide-react';
import weddingData from '../data/weddingData';
import DecorativeDivider from './DecorativeDivider';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-inner">
        <p className="footer-eyebrow">
          <span />
          With love and gratitude
          <span />
        </p>

        <div className="footer-ornament">
          <DecorativeDivider light />
        </div>

        <h2>{weddingData.closingMessage}</h2>

        <p className="footer-message">
          We look forward to celebrating this beautiful beginning with our
          family and friends.
        </p>

        <div className="footer-names">
          <span>{weddingData.groomName}</span>
          <span className="footer-ampersand">&amp;</span>
          <span>{weddingData.brideName}</span>
        </div>

        <div className="footer-date">{weddingData.weddingDateLabel}</div>

        <div className="footer-bottom">
          <span className="footer-bottom-line" />
          <Sparkles size={15} strokeWidth={1.4} />
          <span className="footer-bottom-line" />
        </div>
      </div>
    </footer>
  );
}
