import '././MusicPlayer/MusicPlayer.css';
import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play } from 'lucide-react'
import weddingData from '../data/weddingData'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    const onError = () => setUnavailable(true)
    audio.addEventListener('error', onError)
    return () => audio.removeEventListener('error', onError)
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio || unavailable) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setUnavailable(true)
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src={weddingData.musicPath} loop preload="none" />
      <button
        className={`music-button ${playing ? 'is-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={unavailable ? 'Music file unavailable' : playing ? 'Pause wedding music' : 'Play wedding music'}
        title={unavailable ? 'Add your music file to public/audio/wedding-music.mp3' : playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <Pause size={17} /> : <Play size={17} />}
        <Music2 size={15} />
      </button>
    </>
  )
}
