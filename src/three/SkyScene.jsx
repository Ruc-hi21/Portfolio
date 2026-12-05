import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

const PALETTES = {
  day: {
    ambient: '#fff4fb', ambientI: 1.3, sun: '#ffffff', sunI: 1.6,
    cloud: '#ffffff', cloudEmissive: '#f3e8ff',
    planet: '#b8a2ea', ring: '#f6c9a8', moon: '#ffe7b8', sparkle: '#ffffff',
  },
  night: {
    ambient: '#7c6bb8', ambientI: 0.9, sun: '#cfc2ff', sunI: 1.1,
    cloud: '#8a7fb4', cloudEmissive: '#2c2350',
    planet: '#8c74d6', ring: '#f6d98b', moon: '#fff1c4', sparkle: '#f6d98b',
  },
}

// A puffy cartoon cloud: a cluster of soft spheres, no textures needed.
function Puff({ position, scale = 1, speed = 0.15, span = 16, palette }) {
  const ref = useRef()
  const blobs = useMemo(() => {
    const out = [[0, 0, 0, 1]]
    const n = 4 + Math.floor(Math.random() * 3)
    for (let i = 0; i < n; i++) {
      const x = (i - n / 2) * 0.62 + (Math.random() - 0.5) * 0.3
      out.push([x, Math.random() * 0.35 - 0.1, (Math.random() - 0.5) * 0.4, 0.55 + Math.random() * 0.4])
    }
    return out
  }, [])
  useFrame((_, dt) => {
    const g = ref.current
    g.position.x += speed * dt
    if (g.position.x > span / 2 + 3) g.position.x = -span / 2 - 3
  })
  return (
    <group ref={ref} position={position} scale={scale}>
      {blobs.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[r, r * 0.82, r]}>
          <sphereGeometry args={[0.7, 28, 20]} />
          <meshStandardMaterial
            color={palette.cloud}
            emissive={palette.cloudEmissive}
            emissiveIntensity={0.55}
            roughness={0.95}
          />
        </mesh>
      ))}
    </group>
  )
}

function Planet({ palette }) {
  const planet = useRef()
  const moonPivot = useRef()
  useFrame((_, dt) => {
    planet.current.rotation.y += dt * 0.15
    moonPivot.current.rotation.y += dt * 0.45
  })
  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
      <group rotation={[0.35, 0, -0.35]}>
        <mesh ref={planet}>
          <sphereGeometry args={[1, 48, 32]} />
          <meshStandardMaterial color={palette.planet} roughness={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[1.65, 0.07, 16, 96]} />
          <meshStandardMaterial color={palette.ring} roughness={0.4} emissive={palette.ring} emissiveIntensity={0.25} />
        </mesh>
        <group ref={moonPivot}>
          <mesh position={[2.3, 0.3, 0]}>
            <sphereGeometry args={[0.18, 24, 16]} />
            <meshStandardMaterial color={palette.moon} emissive={palette.moon} emissiveIntensity={0.5} />
          </mesh>
        </group>
      </group>
    </Float>
  )
}

// Gentle parallax: the camera leans toward the pointer.
function Parallax() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector2())
  useEffect(() => {
    const onMove = (e) => target.current.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
    addEventListener('pointermove', onMove, { passive: true })
    return () => removeEventListener('pointermove', onMove)
  }, [])
  useFrame(() => {
    camera.position.x += (target.current.x * 0.6 - camera.position.x) * 0.04
    camera.position.y += (-target.current.y * 0.4 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

function useLayout() {
  const { viewport } = useThree()
  const narrow = viewport.aspect < 0.9
  return {
    planet: narrow ? [viewport.width * 0.28, viewport.height * 0.36, -2] : [viewport.width * 0.36, viewport.height * 0.3, -2],
    planetScale: narrow ? 0.6 : 0.85,
    span: viewport.width + 6,
  }
}

function Scene({ theme }) {
  const palette = PALETTES[theme] ?? PALETTES.day
  const layout = useLayout()
  return (
    <>
      <ambientLight color={palette.ambient} intensity={palette.ambientI} />
      <directionalLight position={[4, 6, 5]} color={palette.sun} intensity={palette.sunI} />
      <group position={layout.planet} scale={layout.planetScale}>
        <Planet palette={palette} />
      </group>
      <Puff palette={palette} position={[-5, 2.4, -3]} scale={0.9} speed={0.12} span={layout.span} />
      <Puff palette={palette} position={[1, 3.1, -5]} scale={0.7} speed={0.08} span={layout.span} />
      <Puff palette={palette} position={[-1.5, -1.2, -4]} scale={0.8} speed={0.1} span={layout.span} />
      <Puff palette={palette} position={[4.5, -2.2, -2]} scale={1.1} speed={0.14} span={layout.span} />
      <Puff palette={palette} position={[-6, -2.6, -1]} scale={1.2} speed={0.11} span={layout.span} />
      <Sparkles count={60} scale={[14, 7, 4]} size={3.2} speed={0.35} color={palette.sparkle} opacity={0.9} />
      {theme === 'night' && <Stars radius={60} depth={30} count={1500} factor={3} saturation={0} fade speed={0.6} />}
      <Parallax />
    </>
  )
}

export default function SkyScene({ theme, onReady }) {
  const reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const wrap = useRef()
  const visible = useRef(true)

  // Stop rendering when the hero is scrolled out of view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting })
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        frameloop={reduceMotion ? 'demand' : 'always'}
        onCreated={() => requestAnimationFrame(() => onReady?.())}
      >
        <PauseWhenHidden visible={visible} />
        <Scene theme={theme} />
      </Canvas>
    </div>
  )
}

function PauseWhenHidden({ visible }) {
  const { setFrameloop, frameloop } = useThree()
  useFrame(() => {
    if (!visible.current && frameloop === 'always') setFrameloop('never')
  })
  useEffect(() => {
    const id = setInterval(() => {
      if (visible.current && frameloop === 'never') setFrameloop('always')
    }, 300)
    return () => clearInterval(id)
  }, [frameloop, setFrameloop])
  return null
}
