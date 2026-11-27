import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import InfinityBackground from './components/InfinityBackground'
import Preloader from './components/Preloader'
import FloatingNav from './components/FloatingNav'
import HomeView from './components/HomeView'
import AboutView from './components/AboutView'
import PortfolioView from './components/PortfolioView'
import ContactView from './components/ContactView'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('Home')
  const [isGojo, setIsGojo] = useState(false)

  const toggleGojo = () => setIsGojo((prev) => !prev)

  return (
    <div className="relative h-screen w-screen overflow-hidden flex flex-col justify-between text-slate-100">
      {/* Persistent Unlimited Void / Gojo's Infinity Background */}
      <InfinityBackground isGojo={isGojo} />

      {/* 0% -> 100% Preloader */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Floating Top Pill Navbar */}
      <FloatingNav active={active} setActive={setActive} />

      {/* Main Interactive Stage */}
      <main className="relative z-10 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {active === 'Home' && (
            <motion.div
              key="Home"
              className="h-full w-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <HomeView
                isGojo={isGojo}
                onToggleGojo={toggleGojo}
              />
            </motion.div>
          )}

          {active === 'About' && (
            <motion.div
              key="About"
              className="h-full w-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <AboutView
                isGojo={isGojo}
                onToggleGojo={toggleGojo}
              />
            </motion.div>
          )}

          {active === 'Portfolio' && (
            <motion.div
              key="Portfolio"
              className="h-full w-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <PortfolioView />
            </motion.div>
          )}

          {active === 'Contact' && (
            <motion.div
              key="Contact"
              className="h-full w-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <ContactView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="shrink-0 z-20 py-2 px-4 text-center border-t border-purple-500/15 bg-[#030208]/75 backdrop-blur-md">
        <p className="text-[11px] font-mono text-slate-400">
          © 2027 Selwyn Myles G. Ocoy • 4th-Year BSIT Student — Bukidnon State University
        </p>
      </footer>
    </div>
  )
}
