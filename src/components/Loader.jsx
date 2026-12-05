import { useEffect, useState } from 'react'

export default function Loader({ done }) {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (!done) return
    document.body.classList.remove('is-loading')
    const t = setTimeout(() => setGone(true), 900)
    return () => clearTimeout(t)
  }, [done])

  useEffect(() => { document.body.classList.add('is-loading') }, [])

  if (gone) return null
  return (
    <div className={`loader${done ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <div className="loader-cloud loader-cloud--a" />
      <div className="loader-cloud loader-cloud--b" />
      <div className="loader-cloud loader-cloud--c" />
      <div className="loader-track" aria-hidden="true">
        <div className="hopper">
          <img className="hopper-bunny" src="/bunny.webp" alt="" width="90" height="120" />
          <span className="hopper-shadow" />
        </div>
      </div>
      <p className="loader-text">{done ? 'Here we go!' : 'Fluffing up the clouds…'}</p>
    </div>
  )
}
