import { useState } from 'react';
import InvitationCover from './components/InvitationCover';
import Hero from './components/Hero';
import Couple from './components/Couple';
import WeddingDate from './components/WeddingDate';
import EventSchedule from './components/EventSchedule';
import Countdown from './components/Countdown';
import Venue from './components/Venue';
import InvitationMessage from './components/InvitationMessage';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import ShareInvitation from './components/ShareInvitation';
import ScrollToTop from './components/ScrollToTop';
import useScrollReveal from './hooks/useScrollReveal';
import GuestWishes from './components/GuestWishes';
import './styles/global.css';

export default function App() {
  const [opened, setOpened] = useState(false);

  useScrollReveal(opened);

  return (
    <>
      <MusicPlayer startMusic={opened} />

      {!opened ? (
        <InvitationCover onOpen={() => setOpened(true)} />
      ) : (
        <main className="invitation-site">
          <Hero />
          <Couple />
          <WeddingDate />
          <EventSchedule />
          <Countdown />
          <Venue />
          <InvitationMessage />
          <Footer />

          <div className="floating-actions">
            <GuestWishes />
            <ShareInvitation />
          </div>

          <ScrollToTop />
        </main>
      )}
    </>
  );
}
