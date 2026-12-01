import { useEffect, useState } from 'react'

export default function Typewriter({ text = '', speed = 70, delay = 600 }) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduce ? text.length : 0)

  useEffect(() => {
    if (reduce) return
    setCount(0)
    let i = 0
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [text, speed, delay, reduce])

  return (
    <>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="cursor" aria-hidden="true" />
    </>
  )
}