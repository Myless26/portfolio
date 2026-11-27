import { motion } from 'framer-motion'
import { Mail, Phone, Github, MapPin } from 'lucide-react'
import hollowPurpleMedia from '../assets/PURPLE.gif'

const EMAIL = 'selwynmyles01@gmail.com'
const PHONE = '+63 926 835 8647'
const GITHUB = 'https://github.com/Myless26'

export default function ContactView() {
  return (
    <div className="h-full w-full max-w-5xl mx-auto px-4 sm:px-8 flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
        {/* LEFT: Direct Contact Cards */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 bg-[#090714]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-6 flex flex-col gap-4"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">
              DIRECT CONTACT &amp; FIND ME
            </span>
            <h2 className="text-2xl font-black text-white mt-1 uppercase tracking-wider">
              LET&apos;S CONNECT
            </h2>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wide">
              MANUAL QA, UI/UX AUDITING &amp; IT SYSTEMS
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Email link */}
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-sky-400/40 transition-colors"
            >
              <Mail size={15} className="text-sky-400 shrink-0" />
              <span className="text-xs font-mono text-slate-200">{EMAIL}</span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-sky-400/40 transition-colors"
            >
              <Phone size={15} className="text-sky-400 shrink-0" />
              <span className="text-xs font-mono text-slate-200">{PHONE}</span>
            </a>

            {/* GitHub */}
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-400/40 transition-colors"
            >
              <Github size={15} className="text-purple-400 shrink-0" />
              <span className="text-xs font-mono text-slate-200">github.com/Myless26</span>
            </a>

            {/* Location */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10">
              <MapPin size={15} className="text-purple-400 shrink-0" />
              <span className="text-xs font-mono text-slate-300 uppercase tracking-wide">
                BARANGAY 9, ZONE 4, MALAYBALAY CITY, BUKIDNON
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Hollow Purple Visual Centerpiece */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-purple-500/40 shadow-[0_0_40px_rgba(147,51,234,0.35)] bg-[#090714]/80"
        >
          <img
            src={hollowPurpleMedia}
            alt="HOLLOW PURPLE"
            className="w-full h-64 sm:h-72 object-cover"
          />
        </motion.div>
      </div>
    </div>
  )
}
