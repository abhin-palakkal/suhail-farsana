import '././InvitationMessage/InvitationMessage.css';
import BotanicalDecoration from './BotanicalDecoration'
import weddingData from '../data/weddingData'

export default function InvitationMessage() {
  return (
    <section className="invitation-message section-paper" data-reveal>
      <BotanicalDecoration className="message-leaf message-leaf--left" />
      <BotanicalDecoration className="message-leaf message-leaf--right" />
      <p className="eyebrow">A heartfelt invitation</p>
      <p>{weddingData.invitationMessage}</p>
    </section>
  )
}
