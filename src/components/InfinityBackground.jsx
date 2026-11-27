import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: (i * 37 + 13) % 100,
  y: (i * 53 + 7) % 100,
  size: (i % 3) + 2,
  dur: 4 + (i % 5) * 1.3,
  delay: (i % 4) * 0.6,
  isPurple: i % 2 === 0,
  isStar: i % 5 === 0,
}))

const STREAKS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  angle: i * 36,
  length: 140 + (i % 3) * 60,
  isPurple: i % 2 === 0,
}))

export default function InfinityBackground({ isGojo = false }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      setMouse({ x: nx, y: ny })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#030208] pointer-events-none select-none">
      {/* 1. Singularity / Event Horizon Core */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          x: mouse.x * -14,
          y: mouse.y * -14,
        }}
        transition={{ type: 'spring', stiffness: 60, damping: 25 }}
      >
        {/* Outer Hollow Purple & Limitless Blue Accretion Aura */}
        <motion.div
          className="absolute w-[620px] h-[620px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(37,99,235,0.24) 32%, rgba(147,51,234,0.28) 62%, transparent 78%)',
          }}
          animate={{
            scale: isGojo ? [1, 1.22, 1] : [1, 1.08, 1],
            opacity: isGojo ? [0.75, 1, 0.75] : [0.45, 0.65, 0.45],
          }}
          transition={{ duration: isGojo ? 2.2 : 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Rotating Conic-Gradient Accretion Ring */}
        <motion.div
          className="absolute w-[420px] h-[420px] rounded-full opacity-45 blur-xl"
          style={{
            background:
              'conic-gradient(from 0deg, #38BDF8, #2563EB, #9333EA, #C084FC, #38BDF8)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: isGojo ? 5 : 18, repeat: Infinity, ease: 'linear' }}
        />

        {/* Deep Obsidian-Black Central Void */}
        <div
          className="relative w-[170px] h-[170px] rounded-full bg-[#020106]"
          style={{
            boxShadow: isGojo
              ? '0 0 60px 14px rgba(192,132,252,0.55), inset 0 0 35px rgba(56,189,248,0.45)'
              : '0 0 40px 8px rgba(56,189,248,0.25), inset 0 0 25px rgba(147,51,234,0.35)',
          }}
        />
      </motion.div>

      {/* 2. Infinite Space-Time Ripples (Limitless Barrier) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          x: mouse.x * -8,
          y: mouse.y * -8,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 24 }}
      >
        {[260, 390, 540, 720, 920].map((size, idx) => (
          <motion.div
            key={size}
            className="absolute rounded-full border"
            style={{
              width: size,
              height: size,
              borderColor:
                idx % 2 === 0
                  ? isGojo
                    ? 'rgba(56,189,248,0.26)'
                    : 'rgba(56,189,248,0.12)'
                  : isGojo
                  ? 'rgba(192,132,252,0.26)'
                  : 'rgba(147,51,234,0.11)',
              borderStyle: idx % 3 === 0 ? 'dashed' : 'solid',
            }}
            animate={{
              scale: isGojo ? [1, 1.07, 1] : [1, 1.03, 1],
              rotate: idx % 2 === 0 ? 360 : -360,
            }}
            transition={{
              scale: { duration: isGojo ? 2.4 : 6 + idx, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: isGojo ? 14 + idx * 3 : 42 + idx * 8, repeat: Infinity, ease: 'linear' },
            }}
          />
        ))}
      </motion.div>

      {/* 3. Warped Light Streaks & Cursed Energy Particles */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: mouse.x * 16,
          y: mouse.y * 16,
        }}
        transition={{ type: 'spring', stiffness: 70, damping: 28 }}
      >
        {/* Radial Light Streaks */}
        <div className="absolute inset-0 flex items-center justify-center opacity-35">
          {STREAKS.map((s) => (
            <div
              key={s.id}
              className="absolute origin-left"
              style={{
                width: s.length,
                height: '1px',
                transform: `rotate(${s.angle}deg) translateX(120px)`,
                background: s.isPurple
                  ? 'linear-gradient(90deg, rgba(192,132,252,0.6), transparent)'
                  : 'linear-gradient(90deg, rgba(56,189,248,0.6), transparent)',
              }}
            />
          ))}
        </div>

        {/* Floating Cursed Energy Particles & Cross-Shaped Star Flares */}
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: isGojo ? [0.35, 1, 0.35] : [0.2, 0.75, 0.2],
              scale: isGojo ? [1, 1.35, 1] : [1, 1.15, 1],
            }}
            transition={{
              duration: isGojo ? p.dur * 0.6 : p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {p.isStar ? (
              <div className="relative flex items-center justify-center">
                <span
                  className="absolute w-3 h-[1px]"
                  style={{ background: p.isPurple ? '#C084FC' : '#38BDF8' }}
                />
                <span
                  className="absolute h-3 w-[1px]"
                  style={{ background: p.isPurple ? '#C084FC' : '#38BDF8' }}
                />
              </div>
            ) : (
              <div
                className="rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  background: p.isPurple ? '#C084FC' : '#38BDF8',
                  boxShadow: p.isPurple
                    ? '0 0 8px rgba(192,132,252,0.85)'
                    : '0 0 8px rgba(56,189,248,0.85)',
                }}
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
