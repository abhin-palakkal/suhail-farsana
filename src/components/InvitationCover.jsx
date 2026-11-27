import '././InvitationCover/InvitationCover.css';
import { ChevronDown, Flower2 } from 'lucide-react';
import weddingData from '../data/weddingData';
import BotanicalDecoration from './BotanicalDecoration';
import DecorativeDivider from './DecorativeDivider';

export default function InvitationCover({ onOpen }) {
  return (
    <section className="cover" aria-label="Wedding invitation cover">
      <div className="cover-paper">
        <BotanicalDecoration className="cover-leaf cover-leaf--left" />
        <BotanicalDecoration className="cover-leaf cover-leaf--right" />
        <div className="cover-arch">
          <div className="cover-lantern cover-lantern--left">✧</div>
          <div className="cover-lantern cover-lantern--right">✧</div>
          <p className="eyebrow cover-eyebrow">Together with our families</p>
          <Flower2 className="cover-flower" strokeWidth={1} />
          <h1>{weddingData.invitationTitle}</h1>
          <DecorativeDivider />
          <p className="cover-intro">{weddingData.invitationIntro}</p>
          <div className="cover-names">
            <span>{weddingData.groomName}</span>
            <i>&amp;</i>
            <span>{weddingData.brideName}</span>
          </div>
          <p className="cover-date">{weddingData.weddingDateLabel}</p>
          <button className="open-invitation" onClick={onOpen}>
            Open invitation <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
