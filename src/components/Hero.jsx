import '././Hero/Hero.css';
import { ChevronDown, Clock3, MapPin } from 'lucide-react';

import weddingData from '../data/weddingData';
import DecorativeDivider from './DecorativeDivider';

function BotanicalBranch({ className = '' }) {
  return (
    <svg
      className={`hero-branch ${className}`}
      viewBox="0 0 180 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 410 C55 320 20 250 75 165 C105 115 112 65 145 12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M58 292 C15 280 4 245 13 220 C43 222 65 246 58 292Z"
        fill="currentColor"
        opacity=".55"
      />
      <path
        d="M72 248 C112 246 139 218 136 188 C103 190 78 212 72 248Z"
        fill="currentColor"
        opacity=".65"
      />
      <path
        d="M83 174 C45 162 33 132 44 106 C75 117 91 143 83 174Z"
        fill="currentColor"
        opacity=".55"
      />
      <path
        d="M104 129 C139 117 154 89 145 62 C116 73 100 98 104 129Z"
        fill="currentColor"
        opacity=".65"
      />
      <path
        d="M128 66 C101 49 99 24 116 5 C141 24 145 47 128 66Z"
        fill="currentColor"
        opacity=".55"
      />
      <path
        d="M35 350 C-1 344 -16 316 -5 291 C24 301 42 324 35 350Z"
        fill="currentColor"
        opacity=".4"
      />
    </svg>
  );
}

function FloatingLeaves() {
  return (
    <div className="hero-floating-leaves" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span
          key={index}
          className={`floating-leaf floating-leaf-${index + 1}`}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero section-paper" id="home">
      <div className="hero-frame" aria-hidden="true" />

      <BotanicalBranch className="hero-branch--left" />
      <BotanicalBranch className="hero-branch--right" />
      <FloatingLeaves />

      <div className="hero-content">
        <p className="hero-bismillah" lang="ar" dir="rtl">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>

        <p className="eyebrow hero-eyebrow">
          With the blessings of Almighty Allah
        </p>

        <h1 className="hero-names">
          <span>{weddingData.groomName}</span>
          <em>&amp;</em>
          <span>{weddingData.brideName}</span>
        </h1>

        <DecorativeDivider />

        <p className="hero-subtitle">
          Joyfully invite you to celebrate their wedding
        </p>

        <div className="hero-date-highlight">
          <span className="hero-date-label">SAVE THE DATE</span>
          <p>{weddingData.weddingDateLabel}</p>
        </div>

        <div className="hero-event-details">
          <span className="hero-event-kicker">THE WEDDING CELEBRATION</span>

          <h2>At Our Residence</h2>

          <div className="hero-event-info">
            <div className="hero-event-item">
              <span className="hero-event-icon">
                <MapPin size={21} strokeWidth={1.6} />
              </span>
              <div>
                <small>VENUE</small>
                <p>Baithul Izza</p>
              </div>
            </div>

            <span className="hero-info-divider" aria-hidden="true" />

            <div className="hero-event-item">
              <span className="hero-event-icon">
                <Clock3 size={21} strokeWidth={1.6} />
              </span>
              <div>
                <small>TIME</small>
                <p>12:00 PM – 3:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <a className="hero-discover-link" href="#couple">
          <span>Discover our invitation</span>
          <ChevronDown size={18} />
        </a>
      </div>

      <div className="hero-bottom-art" aria-hidden="true">
        <span className="sun" />
        <span className="horizon" />
      </div>
    </section>
  );
}
