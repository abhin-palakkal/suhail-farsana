import './MusicPlayer/MusicPlayer.css';
import { useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play } from 'lucide-react';
import weddingData from '../data/weddingData';

export default function MusicPlayer({ startMusic = false }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;

    const onError = () => setUnavailable(true);
    audio.addEventListener('error', onError);

    return () => audio.removeEventListener('error', onError);
  }, []);

  // Start music when the invitation cover is opened
  useEffect(() => {
    if (!startMusic) return;

    const audio = audioRef.current;
    if (!audio || unavailable) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.log('Music playback was blocked:', error);
        setPlaying(false);
      }
    };

    playAudio();
  }, [startMusic, unavailable]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || unavailable) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={weddingData.musicPath} loop preload="auto" />

      <button
        className={`music-button ${playing ? 'is-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}
        title={
          unavailable
            ? 'Music file unavailable'
            : playing
              ? 'Pause music'
              : 'Play music'
        }
        disabled={unavailable}
      >
        {playing ? <Pause size={17} /> : <Play size={17} />}
        <Music2 size={15} />
      </button>
    </>
  );
}
