import { motion } from 'framer-motion'

const LINKS = ['Home', 'About', 'Portfolio', 'Contact']

export default function FloatingNav({ active, setActive }) {
  return (
    <header className="shrink-0 z-30 flex justify-center pt-3 px-4">
      <nav className="flex items-center gap-1 sm:gap-2 px-3 py-1.5 bg-[#090714]/80 backdrop-blur-xl border border-purple-500/30 rounded-full shadow-[0_0_25px_rgba(147,51,234,0.18)]">
        {LINKS.map((item) => {
          const isActive = active === item
          return (
            <button
              key={item}
              onClick={() => setActive(item)}
              className="relative px-3.5 py-1 text-xs font-mono font-semibold rounded-full transition-colors duration-200"
              style={{
                color: isActive ? '#38BDF8' : 'rgba(226,232,240,0.68)',
                textShadow: isActive ? '0 0 10px rgba(56,189,248,0.8)' : 'none',
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="pill-nav"
                  className="absolute inset-0 rounded-full bg-sky-400/10 border border-sky-400/30 -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {item}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
