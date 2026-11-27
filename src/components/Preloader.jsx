import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 260)
          return 100
        }
        return Math.min(100, prev + 4)
      })
    }, 30)
    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030208] px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
    >
      <div className="w-full max-w-xs flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-purple-300">
          <span className="text-sky-400 text-base">∞</span>
          <span>Expanding Unlimited Void...</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #38BDF8, #2563EB, #9333EA, #C084FC)',
              boxShadow: '0 0 14px rgba(168,85,247,0.8)',
            }}
          />
        </div>

        <span className="font-mono text-2xl font-black text-limitless">
          {progress}%
        </span>
      </div>
    </motion.div>
  )
}
