import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import profileImg from '../assets/PROFILE.png'
import gojoMedia from '../assets/GOJO.gif'

export default function AboutView({ isGojo, onToggleGojo }) {
  return (
    <div className="h-full w-full max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center w-full">
        {/* Column 1: Intro */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-[#090714]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-5 flex flex-col gap-3"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">
            ∞ About Me
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
            Hi, I&apos;m{' '}
            <span className="text-limitless">Selwyn Myles G. Ocoy</span>
          </h2>
          <p className="text-xs text-slate-300/80 leading-relaxed">
            4th-Year BSIT Student at{' '}
            <span className="text-sky-300 font-medium">Bukidnon State University</span>.
            Passionate about hunting down UI/UX inconsistencies, replicating edge-case
            bugs, and ensuring software works flawlessly from an end-user perspective.
          </p>
        </motion.div>

        {/* Column 2: Center Portrait Cutout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          onClick={onToggleGojo}
          role="button"
          aria-label="Toggle Gojo"
          className="relative mx-auto w-[220px] sm:w-[250px] h-[290px] sm:h-[320px] rounded-2xl overflow-hidden border cursor-pointer group"
          style={{
            background: 'radial-gradient(circle, rgba(30,41,59,0.9) 0%, rgba(9,7,20,1) 100%)',
            borderColor: isGojo ? 'rgba(192,132,252,0.7)' : 'rgba(56,189,248,0.35)',
            boxShadow: isGojo
              ? '0 0 36px rgba(147,51,234,0.45)'
              : '0 0 24px rgba(56,189,248,0.18)',
          }}
        >
          <AnimatePresence mode="wait">
            {isGojo ? (
              <motion.img
                key="about-gojo"
                src={gojoMedia}
                alt="Gojo Satoru"
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            ) : (
              <motion.img
                key="about-profile"
                src={profileImg}
                alt="Selwyn Myles G. Ocoy in Barong"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 18%',
                  transform: 'scale(2.2)',
                  transformOrigin: '50% 18%',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            )}
          </AnimatePresence>

          {/* Cosmic bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030208] via-[#030208]/75 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 inset-x-0 flex justify-center">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#090714]/85 border border-purple-400/35 text-purple-200">
              <Sparkles size={10} className="text-sky-400" />
              {isGojo ? 'Domain Expansion: Active' : 'Click → Unlimited Void'}
            </span>
          </div>
        </motion.div>

        {/* Column 3: Professional Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="bg-[#090714]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-5 flex flex-col gap-3"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300">
            Professional Summary
          </span>
          <p className="text-xs text-slate-300/85 leading-relaxed">
            Detail-driven 4th-Year Bachelor of Science in Information Technology (BSIT) student at
            Bukidnon State University with a strong focus on Manual Web Quality Assurance (QA),
            UI/UX Auditing, and IT Systems Support. Recognized for an exceptional eye for detail,
            strong observational discipline, and commitment to functional accuracy. Combines 3 years
            of hands-on document auditing, workflow tracking, and spreadsheet data scrubbing at
            BSU EMC Cooperative with specialized QA capabilities including manual web and mobile
            application testing, bug replication, edge-case verification, visual UI/UX auditing,
            and technical documentation.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
