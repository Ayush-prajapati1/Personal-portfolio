import { useEffect, useState } from 'react'
import rooftop from './assets/rooftop.webp'
import './Sky.css'

const stars = [
  [4, 24], [12, 16], [23, 20], [30, 12], [38, 19], [46, 14], [53, 32],
  [59, 41], [50, 29], [56, 13], [61, 21], [75, 15], [83, 23], [97, 15],
  [3, 54], [57, 45], [50, 21], [19, 13], [2, 38], [72, 10], [65, 13],
]

export function Sky() {
  const [pets, setPets] = useState(0)
  useEffect(() => {
    if (!pets) return
    const timeout = window.setTimeout(() => setPets(0), 1300)
    return () => window.clearTimeout(timeout)
  }, [pets])
  return (
    <>
      <div className="landscape">
        <img src={rooftop} alt="" fetchPriority="high" />
        <div className="screen-glow" />
        <button className="cat" type="button" aria-label="Pet the rooftop cat"
          onClick={() => setPets(count => count + 1)}>
          {pets > 0 && <span key={pets} className="heart" aria-hidden="true">♥</span>}
        </button>
      </div>
      <div className="sky" aria-hidden="true">
        {stars.map(([x, y], index) => (
          <i key={x + '-' + y} className={index % 4 === 0 ? 'spark' : 'star'}
            style={{ left: x + '%', top: y + '%', animationDelay: -index * 0.87 + 's' }} />
        ))}
        <i className="meteor" /><i className="meteor second" />
      </div>
    </>
  )
}

export function Sound({ on, toggle }) {
  if (!window.AudioContext) return null
  return (
    <button className="sound" aria-label="Background music" aria-pressed={on} onClick={toggle}>
      <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
      Sound {on ? 'on' : 'off'}
    </button>
  )
}
