import '././Countdown/Countdown.css';
import useCountdown from '../hooks/useCountdown'
import weddingData from '../data/weddingData'

const units = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
]

export default function Countdown() {
  const countdown = useCountdown(weddingData.weddingDate)

  return (
    <section className="countdown-section section-pad">
      <div className="countdown-inner" data-reveal>
        <p className="eyebrow eyebrow--gold">A day to remember</p>
        <h2>The Big Day</h2>
        <p className="countdown-subtitle">
          {countdown.complete ? 'Today is the day — let the celebration begin!' : 'Countdown to our wedding'}
        </p>
        {!countdown.complete ? (
          <div className="countdown-grid">
            {units.map(([key, label]) => (
              <div className="countdown-unit" key={key}>
                <strong>{String(countdown[key]).padStart(2, '0')}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="countdown-complete">With love, {weddingData.groomName} &amp; {weddingData.brideName}</div>
        )}
      </div>
    </section>
  )
}
