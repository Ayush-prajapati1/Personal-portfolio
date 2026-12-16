import { useEffect, useRef, useState } from 'react'

// Schedule a gentle eight-bar synth loop only after an explicit click.
function playMusic(context) {
  const output = context.createGain()
  output.gain.value = 0.09
  output.connect(context.destination)
  const chords = [
    [48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 57, 59],
    [48, 55, 59, 64], [40, 47, 52, 55], [41, 48, 52, 57], [43, 50, 55, 62],
  ]
  function note(pitch, start, length, volume) {
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(volume, start + 0.05)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + length)
    oscillator.connect(envelope).connect(output)
    oscillator.start(start)
    oscillator.stop(start + length)
  }

  let start = context.currentTime
  function loop() {
    chords.forEach((chord, bar) => {
      const beat = start + bar * 3
      chord.forEach((pitch, i) => note(pitch, beat + i * 0.09, 4, 0.45))
      const melody = bar % 2 === 0 ? [2, 3, 1] : [3, 2]
      melody.forEach((index, i) => note(chord[index] + 12, beat + i * 0.75, 2.4, 0.22))
    })
    start += 3 * chords.length
  }
  loop()
  const timer = window.setInterval(() => {
    if (context.currentTime > start - 1) loop()
  }, 500)
  return () => {
    window.clearInterval(timer)
    context.close()
  }
}

export function useMusic() {
  const stop = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => () => stop.current?.(), [])

  function toggle() {
    if (on) {
      stop.current()
      stop.current = null
    } else {
      stop.current = playMusic(new AudioContext())
    }
    setOn(!on)
  }

  return { on, toggle }
}
