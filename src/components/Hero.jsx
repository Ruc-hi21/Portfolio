import { lazy, Suspense } from 'react'
import { profile } from '../data.js'

const SkyScene = lazy(() => import('../three/SkyScene.jsx'))

function Ticks({ side }) {
  return (
    <svg className={`ticks ticks--${side}`} viewBox="0 0 40 60" aria-hidden="true">
      <path d="M8 12 L24 20" />
      <path d="M4 30 L24 30" />
      <path d="M8 48 L24 40" />
    </svg>
  )
}

export default function Hero({ theme, loaded, onSceneReady }) {
  return (
    <section id="home" className={`hero${loaded ? ' is-in' : ''}`}>
      <div className="hero-sky" aria-hidden="true">
        <Suspense fallback={null}>
          <SkyScene theme={theme} onReady={onSceneReady} />
        </Suspense>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            <Ticks side="left" />
            <span>Hi there!</span>
            <Ticks side="right" />
          </h1>
          <p className="hero-name">I'm Aarohi</p>
          <p className="hero-sub">and this is my little corner of the internet <span aria-hidden="true">♡</span></p>
          <p className="hero-intro">
            I’m a computer science student specialising in AI/ML. I build full-stack apps on the MERN stack
            and machine learning tools that explain their answers.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Let’s explore <span aria-hidden="true">→</span></a>
            <a className="btn btn-ghost" href={profile.resume} download="Aarohi_Ruchita_Resume.pdf">Download resume</a>
          </div>
        </div>

        <figure className="hero-art">
          <img
            src="/aarohi.webp"
            width="1100"
            height="940"
            alt="Illustration of Aarohi sitting with a white bunny and a sleeping ginger cat"
            fetchPriority="high"
          />
        </figure>
      </div>

      <svg className="hero-cloudbank" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 110 C60 70 130 70 180 95 C220 50 320 45 370 90 C420 60 500 60 540 95 C600 40 720 40 770 92 C820 62 900 62 950 96 C1010 48 1120 50 1160 94 C1210 66 1290 66 1330 96 C1370 76 1410 80 1440 92 L1440 160 L0 160 Z" />
      </svg>
    </section>
  )
}
