import '././ShareInvitation/ShareInvitation.css';
import { Share2 } from 'lucide-react'
import weddingData from '../data/weddingData'

export default function ShareInvitation() {
  const share = () => {
    const message = `You're warmly invited to celebrate the wedding of ${weddingData.groomName} & ${weddingData.brideName}!\n\nDate: ${weddingData.weddingDateLabel}\nTime: ${weddingData.weddingTime}\nVenue: ${weddingData.weddingVenue}, ${weddingData.venueAddress}\n\nWe would be delighted to have you join us!\n\nView our wedding invitation: ${weddingData.websiteUrl}`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <button className="share-button" onClick={share}>
      <Share2 size={16} /> Share Invitation
    </button>
  )
}
