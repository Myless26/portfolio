import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import profileImg from '../assets/PROFILE.png'
import gojoMedia from '../assets/GOJO.gif'

const SUBTITLE = 'Manual Web QA • UI/UX Auditing • Data & Systems Verification'

export default function HomeView({ isGojo, onToggleGojo }) {
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setTyped(SUBTITLE.slice(0, i))
      if (i >= SUBTITLE.length) clearInterval(t)
    }, 28)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="h-full w-full max-w-6xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14">
      {/* LEFT: Hero Content */}
      <motion.div
        className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#090714]/75 backdrop-blur-xl border border-sky-400/30 text-sky-300 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
          4th-Year BSIT Student • Quality Assurance &amp; IT Systems
        </span>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white mb-3">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            My Portfolio
          </span>
        </h1>

        <p className="font-mono text-xs sm:text-sm text-purple-300 min-h-[20px] mb-3">
          {typed}
          <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-1 animate-pulse align-middle" />
        </p>

        <p className="text-xs sm:text-sm text-slate-300/80 max-w-lg leading-relaxed">
          I&apos;m <span className="text-white font-semibold">Selwyn Myles G. Ocoy</span> — a detail-obsessed
          4th-Year BSIT student at Bukidnon State University specializing in non-coding Manual QA,
          UI/UX auditing, bug replication, and 3 years of cooperative data &amp; document verification.
        </p>
      </motion.div>

      {/* RIGHT: Gojo's Domain Expansion Black Hole Void */}
      <motion.div
        className="shrink-0 flex flex-col items-center gap-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div
          onClick={onToggleGojo}
          role="button"
          aria-label="Toggle Unlimited Void Domain Expansion"
          className="relative flex items-center justify-center cursor-pointer select-none group"
          style={{ width: 280, height: 280 }}
        >
          {/* Ink-like Black & White Cosmic Energy Splashes */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
            <motion.div
              key={deg}
              className="absolute origin-center pointer-events-none"
              style={{
                width: idx % 2 === 0 ? 270 : 230,
                height: 2,
                transform: `rotate(${deg}deg)`,
                background:
                  idx % 2 === 0
                    ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(56,189,248,0.55), transparent)',
              }}
              animate={{
                opacity: isGojo ? [0.4, 1, 0.4] : [0.15, 0.45, 0.15],
                scaleX: isGojo ? [0.95, 1.12, 0.95] : [0.95, 1.03, 0.95],
              }}
              transition={{ duration: isGojo ? 1.5 : 3.5, repeat: Infinity, delay: idx * 0.15 }}
            />
          ))}

          {/* Blazing White, Cyan & Hollow Purple Accretion Disk */}
          <motion.div
            className="absolute rounded-full blur-md"
            style={{
              width: 224,
              height: 224,
              background:
                'conic-gradient(from 0deg, #ffffff, #38BDF8, #9333EA, #ffffff, #38BDF8, #9333EA)',
              opacity: isGojo ? 0.95 : 0.7,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: isGojo ? 3.5 : 10, repeat: Infinity, ease: 'linear' }}
          />

          {/* Gravitational Light-Bending Rings */}
          <motion.div
            className="absolute rounded-full border border-white/50"
            style={{ width: 244, height: 244 }}
            animate={{ rotate: -360, scale: isGojo ? [1, 1.05, 1] : [1, 1.02, 1] }}
            transition={{
              rotate: { duration: isGojo ? 6 : 18, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
          <motion.div
            className="absolute rounded-full border border-dashed border-sky-400/60"
            style={{ width: 262, height: 262 }}
            animate={{ rotate: 360 }}
            transition={{ duration: isGojo ? 8 : 24, repeat: Infinity, ease: 'linear' }}
          />

          {/* Pitch-Black Event Horizon Sphere with Face in the Center */}
          <motion.div
            className="relative w-[186px] h-[186px] rounded-full overflow-hidden bg-[#020105] border-2"
            style={{
              borderColor: isGojo ? 'rgba(192,132,252,0.9)' : 'rgba(255,255,255,0.75)',
              boxShadow: isGojo
                ? '0 0 50px rgba(147,51,234,0.85), 0 0 25px rgba(56,189,248,0.65), inset 0 0 30px #000'
                : '0 0 35px rgba(56,189,248,0.45), 0 0 18px rgba(255,255,255,0.35), inset 0 0 30px #000',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <AnimatePresence mode="wait">
              {isGojo ? (
                <motion.img
                  key="gojo-void"
                  src={gojoMedia}
                  alt="Gojo Satoru — Unlimited Void"
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.35, filter: 'blur(12px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35 }}
                />
              ) : (
                <motion.img
                  key="profile-void"
                  src={profileImg}
                  alt="Selwyn Myles G. Ocoy"
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: '50% 12%',
                    transform: 'scale(1.85) translateY(6%)',
                    transformOrigin: '50% 12%',
                  }}
                  initial={{ opacity: 0, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                />
              )}
            </AnimatePresence>

            {/* Dark Vignette Edge Blending into Black Hole Core */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 28px 10px rgba(2,1,5,0.92)',
              }}
            />
          </motion.div>
        </div>

        {/* Clean Floating Nameplate */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <p className="text-base font-black text-white tracking-tight">
            Selwyn Myles G. Ocoy
          </p>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200">
            <Sparkles size={10} className="text-sky-400" />
            {isGojo ? 'Domain Expansion: Active' : 'Click Singularity → Unlimited Void'}
          </span>
        </div>
      </motion.div>
    </div>
  )
}
