import './ShareInvitation/ShareInvitation.css';

import { Share2 } from 'lucide-react';
import weddingData from '../data/weddingData';

export default function ShareInvitation() {
  const share = () => {
    const websiteUrl = 'https://suhail-farsana.vercel.app/';

    const message = `You're warmly invited to celebrate the wedding of ${weddingData.groomName} & ${weddingData.brideName}!

Date: ${weddingData.weddingDateLabel}
Time: ${weddingData.weddingTime}
Venue: ${weddingData.weddingVenue}, ${weddingData.venueAddress}

We would be delighted to have you join us!

View our wedding invitation:
${websiteUrl}`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button className="share-button" onClick={share}>
      <Share2 size={17} />
      <span>Share Invitation</span>
    </button>
  );
}
