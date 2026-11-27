import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FolderKanban, X, Bug, ClipboardList,
  CheckCircle2, AlertTriangle, ExternalLink
} from 'lucide-react'

/* ── Sample QA data ───────────────────────────────── */
const BUG = {
  id: 'BUG-042', title: 'Complaint Status Not Updating After Staff Action',
  severity: 'High', priority: 'P1',
  env: 'Staging — Chrome 120, Windows 10',
  by: 'Selwyn Myles G. Ocoy', date: '2024-11-15',
  steps: [
    'Log in as a Staff user.',
    'Navigate to Active Complaints > Complaint #0034.',
    'Click "Mark as Resolved" button.',
    'Observe the complaint card in the dashboard.',
  ],
  expected: 'Complaint #0034 status changes to "Resolved" and moves to the Resolved queue; consumer receives email notification.',
  actual:   'Complaint status remains "Active". No email notification triggered. Dashboard counter does not decrement.',
  cause:    'Missing await on async updateStatus() call in ComplaintService.js (line 87). Promise resolved before state sync.',
  fix:      'Added await keyword; re-tested full workflow. Status now transitions correctly.',
}
const TC = {
  id: 'TC-015', module: 'Role-Based Access Control',
  objective: 'Verify that Consumer users cannot access Staff-only complaint resolution panel.',
  pre: ['App running on staging.', 'Consumer account: test_consumer@example.com', 'Staff panel URL known.'],
  steps: [
    { step: 'Log in with consumer credentials.',          exp: 'Consumer dashboard loads.' },
    { step: 'Navigate manually to /staff/complaints.',    exp: 'Redirect to 403 Forbidden or login page.' },
    { step: 'Inspect DOM for hidden staff UI elements.',  exp: 'No staff-only elements rendered in DOM.' },
    { step: 'Attempt POST /api/complaints/resolve via DevTools.', exp: 'API returns 403 Unauthorized.' },
  ],
  result: 'PASS',
  note: 'All 4 steps verified. RBAC middleware correctly blocks consumer role from staff routes.',
}

/* ── QA Modal ─────────────────────────────────────── */
function QAModal({ onClose }) {
  const [tab, setTab] = useState('bug')

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(5,5,10,0.85)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      {/* Panel */}
      <motion.div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl"
        style={{
          background: 'rgba(10,10,20,0.95)',
          border: '1px solid rgba(139,92,246,0.3)',
          boxShadow: '0 0 60px rgba(139,92,246,0.15)',
        }}
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1,    opacity: 1, y: 0  }}
        exit   ={{ scale: 0.9,  opacity: 0, y: 12 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between"
          style={{
            background: 'rgba(10,10,20,0.98)',
            borderBottom: '1px solid rgba(139,92,246,0.15)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}
            >
              <ClipboardList size={15} style={{ color: '#c4b5fd' }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Sample QA Artifacts</p>
              <p className="text-xs" style={{ color: 'rgba(160,160,200,0.5)' }}>Smart CSM — Selwyn Myles G. Ocoy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-colors text-white/40 hover:text-white/80 hover:bg-white/5"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 flex gap-2 border-b border-white/[0.06]">
          {[
            { key: 'bug', label: 'Bug Report',  Icon: Bug         },
            { key: 'tc',  label: 'Test Case',   Icon: CheckCircle2 },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 -mb-px transition-all"
              style={{
                borderBottomColor: tab === key ? '#8b5cf6' : 'transparent',
                color: tab === key ? '#c4b5fd' : 'rgba(160,160,200,0.5)',
              }}
            >
              <Icon size={12} /> {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {tab === 'bug' ? (
            <>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-red-500/15 text-red-400 border border-red-500/25">{BUG.severity}</span>
                <span className="px-2 py-0.5 rounded text-xs font-mono bg-orange-500/15 text-orange-400 border border-orange-500/25">{BUG.priority}</span>
                <span className="font-mono text-xs" style={{ color: 'rgba(160,160,200,0.45)' }}>{BUG.id}</span>
              </div>
              <h3 className="text-base font-semibold text-white">{BUG.title}</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[['Project','Smart CSM'],['Environment',BUG.env],['Reported By',BUG.by],['Date',BUG.date]].map(([k,v])=>(
                  <div key={k} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <p style={{ color: 'rgba(160,160,200,0.5)' }} className="mb-0.5">{k}</p>
                    <p className="text-white/80 font-medium">{v}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'rgba(200,200,230,0.6)' }}>
                  <AlertTriangle size={11} className="text-amber-400" /> Steps to Reproduce
                </p>
                <ol className="space-y-1.5">
                  {BUG.steps.map((s,i)=>(
                    <li key={i} className="flex gap-2.5 text-xs" style={{ color: 'rgba(180,180,220,0.7)' }}>
                      <span className="shrink-0 w-5 h-5 rounded flex items-center justify-center font-mono text-xs" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(160,160,200,0.6)' }}>{i+1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl p-4" style={{ background:'rgba(34,211,238,0.05)', border:'1px solid rgba(34,211,238,0.2)' }}>
                  <p className="text-xs font-semibold text-cyan-400 mb-1.5">✓ Expected Result</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(180,180,220,0.7)' }}>{BUG.expected}</p>
                </div>
                <div className="rounded-xl p-4" style={{ background:'rgba(239,68,68,0.05)', border:'1px solid rgba(239,68,68,0.2)' }}>
                  <p className="text-xs font-semibold text-red-400 mb-1.5">✗ Actual Result</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(180,180,220,0.7)' }}>{BUG.actual}</p>
                </div>
              </div>
              <div className="rounded-xl p-4" style={{ background:'rgba(139,92,246,0.06)', border:'1px solid rgba(139,92,246,0.2)' }}>
                <p className="text-xs font-semibold text-violet-400 mb-1.5">Root Cause &amp; Fix</p>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(180,180,220,0.7)' }}>
                  <span className="text-white/70">Root Cause:</span> {BUG.cause}
                </p>
                <p className="text-xs leading-relaxed mt-1" style={{ color: 'rgba(180,180,220,0.7)' }}>
                  <span className="text-white/70">Fix:</span> {BUG.fix}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs" style={{ color: 'rgba(160,160,200,0.45)' }}>{TC.id}</span>
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">{TC.result}</span>
              </div>
              <div>
                <p className="text-xs mb-0.5" style={{ color: 'rgba(160,160,200,0.5)' }}>Module</p>
                <p className="text-sm font-semibold text-white">{TC.module}</p>
              </div>
              <div className="rounded-xl p-4" style={{ background:'rgba(255,255,255,0.03)' }}>
                <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(200,200,230,0.6)' }}>Objective</p>
                <p className="text-xs text-white/70">{TC.objective}</p>
              </div>
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: 'rgba(200,200,230,0.6)' }}>Preconditions</p>
                <ul className="space-y-1">
                  {TC.pre.map((p,i)=>(
                    <li key={i} className="text-xs flex gap-2" style={{ color: 'rgba(160,160,200,0.6)' }}>
                      <span className="text-violet-500">▸</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="grid grid-cols-[20px,1fr,1fr] gap-3 text-xs font-semibold mb-2 pb-2 border-b border-white/[0.06]"
                  style={{ color: 'rgba(160,160,200,0.5)' }}>
                  <span>#</span><span>Action</span><span>Expected</span>
                </div>
                <div className="space-y-2">
                  {TC.steps.map((s,i)=>(
                    <div key={i} className="grid grid-cols-[20px,1fr,1fr] gap-3 text-xs items-start">
                      <span className="w-5 h-5 rounded flex items-center justify-center font-mono" style={{ background:'rgba(255,255,255,0.05)', color:'rgba(160,160,200,0.5)' }}>{i+1}</span>
                      <span style={{ color:'rgba(180,180,220,0.75)' }}>{s.step}</span>
                      <span className="text-cyan-400">{s.exp}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl p-4" style={{ background:'rgba(34,211,238,0.05)', border:'1px solid rgba(34,211,238,0.2)' }}>
                <p className="text-xs text-cyan-300">📝 {TC.note}</p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Projects data ───────────────────────────────── */
const PROJECTS = [
  {
    tag: 'Capstone · Lead QA Researcher',
    title: 'Smart CSM',
    sub: 'Complaint & Service Management System',
    desc: 'Web-based incident reporting and service tracking platform for PrimeWater Malaybalay (BukSU Capstone). Authored and executed ISO/IEC 25010 quality evaluations across consumer and staff respondents, validated end-to-end complaint lifecycle workflows and role-based access control, and tracked UI/functional fixes through to final defense.',
    tech: ['React.js','ISO/IEC 25010','UAT','Manual Testing','Bug Tracking','Role-Based Access'],
    highlights: [
      'ISO/IEC 25010 evaluation across 30+ respondents',
      'End-to-end complaint workflow validation',
      'RBAC & permission boundary testing',
      'Pre-defense defect tracking & resolution',
    ],
    accent: '#22d3ee',
    modal: true,
  },
  {
    tag: 'Data Analytics · QA Validation',
    title: 'Retail Sales Regression',
    sub: '& Analytics Dashboard',
    desc: 'Audited dataset integrity and validated a linear regression model against sales data for IT142. Verified error metrics (SSE, MSE, RMSE, R²) for statistical accuracy and confirmed automated Power Query dashboard updates reflected source-data changes correctly.',
    tech: ['Excel / Power Query','Regression Validation','Data Integrity','Dashboard QA'],
    highlights: [
      'Dataset integrity audit & cleaning validation',
      'SSE, MSE, RMSE, R² metric verification',
      'Automated dashboard update testing',
      'Data discrepancy documentation',
    ],
    accent: '#a855f7',
    modal: false,
  },
]

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:text-left"
        >
          <span className="cosmic-label">
            <FolderKanban size={12} /> QA-Focused Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured <span className="text-cosmic">Projects</span>
          </h2>
          <p className="mt-2 text-sm max-w-md" style={{ color: 'rgba(160,160,200,0.6)' }}>
            Real QA work — from ISO/IEC evaluations to statistical model validation.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={p.title}
              className="bento flex flex-col gap-5"
              style={{ borderColor: `${p.accent}22` }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              whileHover={{ borderColor: `${p.accent}44`, transition: { duration: 0.2 } }}
            >
              {/* Tag */}
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium self-start"
                style={{ background: `${p.accent}12`, border: `1px solid ${p.accent}30`, color: p.accent }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.accent }} />
                {p.tag}
              </span>

              <div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm" style={{ color: 'rgba(160,160,200,0.55)' }}>{p.sub}</p>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'rgba(180,180,220,0.7)' }}>{p.desc}</p>

              <ul className="space-y-1.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(180,180,220,0.7)' }}>
                    <span className="mt-0.5 shrink-0" style={{ color: p.accent }}>✓</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium"
                    style={{ background: `${p.accent}0e`, border: `1px solid ${p.accent}25`, color: p.accent }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {p.modal && (
                <button
                  onClick={() => setModalOpen(true)}
                  className="self-start flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200"
                  style={{
                    background: `${p.accent}10`,
                    border: `1px solid ${p.accent}30`,
                    color: p.accent,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = `${p.accent}20`}
                  onMouseLeave={e => e.currentTarget.style.background = `${p.accent}10`}
                >
                  <ClipboardList size={12} />
                  View Sample Bug Report / Test Case
                  <ExternalLink size={11} />
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ border: '1px solid rgba(139,92,246,0.2)' }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)' }}
          >
            <Bug size={18} style={{ color: '#c4b5fd' }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Want to see my full test documentation?</p>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(160,160,200,0.55)' }}>
              I document test plans, test cases, and defect logs with detailed steps, severity ratings,
              and root cause analysis.
            </p>
          </div>
          <button onClick={() => setModalOpen(true)} className="btn-cosmic shrink-0 text-xs flex items-center gap-2">
            <ClipboardList size={13} /> Preview Sample
          </button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>{modalOpen && <QAModal onClose={() => setModalOpen(false)} />}</AnimatePresence>
    </section>
  )
}
