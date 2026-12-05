import { useCallback, useEffect, useState } from 'react'
import Loader from './components/Loader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import { useTheme } from './useTheme.js'

const MIN_LOADER_MS = 2200

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [sceneReady, setSceneReady] = useState(false)
  const [minTimePassed, setMinTimePassed] = useState(false)
  const [assetsReady, setAssetsReady] = useState(false)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setMinTimePassed(true), reduce ? 400 : MIN_LOADER_MS)
    const img = new Image()
    img.src = '/aarohi.webp'
    Promise.all([img.decode().catch(() => {}), document.fonts?.ready]).then(() => setAssetsReady(true))
    // Never trap visitors behind the loader if WebGL is slow or missing.
    const failSafe = setTimeout(() => setSceneReady(true), 6000)
    return () => { clearTimeout(t); clearTimeout(failSafe) }
  }, [])

  const onSceneReady = useCallback(() => setSceneReady(true), [])
  const loaded = sceneReady && minTimePassed && assetsReady

  return (
    <>
      <Loader done={loaded} />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} loaded={loaded} onSceneReady={onSceneReady} />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>Made by Aarohi, with a sleepy cat and a curious bunny for company.</p>
        <p>© {new Date().getFullYear()} Aarohi Ruchita</p>
      </footer>
    </>
  )
}
