import { useEffect, useState } from 'react'

function calculateCountdown(targetDate) {
  const difference = new Date(targetDate).getTime() - Date.now()

  if (Number.isNaN(difference) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, complete: true }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    complete: false,
  }
}

export default function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(() => calculateCountdown(targetDate))

  useEffect(() => {
    const update = () => setTimeLeft(calculateCountdown(targetDate))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [targetDate])

  return timeLeft
}
