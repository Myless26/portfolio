import { motion } from 'framer-motion'
import { ShieldCheck, Code2, Wrench } from 'lucide-react'

const CATEGORIES = [
  {
    icon: ShieldCheck,
    title: 'Quality Assurance & Testing',
    accent: '#22d3ee',
    skills: [
      'Manual & Functional Testing',
      'Test Case & Test Plan Design',
      'UAT (User Acceptance Testing)',
      'Regression & Smoke Testing',
      'ISO/IEC 25010 Quality Evaluation',
      'Bug Reporting & Root Cause Analysis',
    ],
  },
  {
    icon: Code2,
    title: 'Frontend & Web Stack',
    accent: '#8b5cf6',
    skills: [
      'React.js',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'REST API Validation',
      'Responsive UI/UX Auditing',
    ],
  },
  {
    icon: Wrench,
    title: 'Tools & Data',
    accent: '#a855f7',
    skills: [
      'Git & GitHub',
      'Chrome DevTools',
      'Microsoft Excel / Power Query',
      'Figma UI Inspection',
      'Technical Documentation',
    ],
  },
]

const BARS = [
  { label: 'Manual Testing & Test Design', pct: 92, color: '#22d3ee' },
  { label: 'ISO/IEC 25010 Evaluation',    pct: 86, color: '#a855f7' },
  { label: 'Bug Reporting & Documentation', pct: 90, color: '#6366f1' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:text-left"
        >
          <span className="cosmic-label">
            <ShieldCheck size={12} />
            Technical Proficiency
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            QA Toolkit &amp;{' '}
            <span className="text-cosmic">Expertise</span>
          </h2>
          <p className="mt-2 text-sm max-w-md" style={{ color: 'rgba(160,160,200,0.6)' }}>
            Precision tools for every stage — from test design to defect tracking and analytics validation.
          </p>
        </motion.div>

        {/* Category cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6"
        >
          {CATEGORIES.map(({ icon: Icon, title, accent, skills }) => (
            <motion.div
              key={title}
              variants={item}
              className="bento flex flex-col gap-5"
              style={{ borderColor: `${accent}22` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
                >
                  <Icon size={18} style={{ color: accent }} />
                </div>
                <h3 className="text-sm font-semibold text-white/90 leading-tight">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Confidence bars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-5"
          style={{ border: '1px solid rgba(139,92,246,0.15)' }}
        >
          <p className="text-xs font-mono mb-4" style={{ color: 'rgba(139,92,246,0.7)' }}>
            QA Confidence Index
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BARS.map(({ label, pct, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-2">
                  <span style={{ color: 'rgba(200,200,230,0.75)' }}>{label}</span>
                  <span className="font-mono" style={{ color }}>{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
