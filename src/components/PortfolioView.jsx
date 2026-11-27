import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, ShieldCheck, FolderKanban, GraduationCap, Award, MapPin, Calendar, Clock, User, X, Maximize2, ExternalLink } from 'lucide-react'
import ccnaImg from '../assets/CCNA.jpg'

const SUB_TABS = ['Experience', 'QA Skills', 'Projects', 'Education', 'Certificates']

const EXPERIENCES = [
  {
    title: 'Student Assistant & Data Specialist',
    org: 'BSU EMC Cooperative',
    loc: 'Malaybalay City, Bukidnon',
    period: '2023 – Present (3 Years)',
    accent: '#38BDF8',
    bullets: [
      'Document Completeness Verification: Inspected loan application packets to ensure strict compliance with prerequisites, verifying co-maker signatures, payslips, and Credit Committee approval sign-offs.',
      'Campus-Wide Process Routing: Managed end-to-end authorization workflows by routing official loan documents across campus departments, coordinating directly with Department Heads and Executive Officers.',
      'Data Cleaning & Spreadsheet Maintenance: Cleaned and reformatted master tracking sheets in Google Sheets, removing duplicate entries, text errors, and inconsistent formatting to ensure 100% database accuracy.',
      'Alphabetical Record Archiving (A–Z): Categorized, indexed, and maintained thousands of physical loan files in strict A-to-Z alphabetical order for audit readiness.',
    ],
  },
  {
    title: 'Gym Attendant, Fitness Trainer & Operational Assistant',
    org: 'Tough Athletics',
    loc: 'Malaybalay City, Bukidnon',
    period: '6 Months',
    accent: '#C084FC',
    bullets: [
      'Quality & Safety Inspection: Performed detailed daily inspections of equipment and facilities, identifying subtle wear, alignment, or safety faults before member usage.',
      'Client Instruction & Form Auditing: Guided gym members on correct exercise techniques, posture alignment, and safe equipment usage with high attention to detail.',
      'Daily Sales & Cash Reconciliation: Managed daily cash inflows, registered member payments, and reconciled daily sales logs with 100% financial accuracy.',
      'Log Management & Client Support: Maintained accurate daily check-in logs and supported active membership inquiries.',
    ],
  },
  {
    title: 'Food & Service Associate',
    org: 'The Gardens Suite',
    loc: 'Malaybalay City, Bukidnon',
    period: '3 Months',
    accent: '#38BDF8',
    bullets: [
      'High-Precision Order Accuracy: Verified complex customer orders under high-volume, fast-paced conditions with zero tolerance for missing items or inaccuracies.',
      'SOP Compliance: Strictly followed hospitality and service Standard Operating Procedures (SOPs) to ensure consistent quality standards.',
    ],
  },
]

const SKILL_GROUPS = [
  {
    title: 'Manual Software Testing & Quality Assurance',
    accent: '#38BDF8',
    items: [
      'Manual Web & Mobile Application Testing',
      'Functional & Regression Testing',
      'User Acceptance Testing (UAT)',
      'Bug Identification, Triage & Step-by-Step Replication',
      'Edge-Case, Input Field Bounds & Negative Testing',
    ],
  },
  {
    title: 'UI/UX Auditing & Detail Verification',
    accent: '#C084FC',
    items: [
      'Visual & Functional UI/UX Auditing',
      'Responsive Layout & Alignment Checks',
      'Usability & Workflow Logic Gap Analysis',
    ],
  },
  {
    title: 'Data Cleaning & Database Verification',
    accent: '#38BDF8',
    items: [
      'Google Sheets & Excel Data Scrubbing',
      'Master File Indexing & Alphabetical Archiving (A–Z)',
      'High-Precision Data Entry & Record Validation',
      'Database Record Auditing',
    ],
  },
  {
    title: 'Process Control & Technical Documentation',
    accent: '#C084FC',
    items: [
      'Standard Operating Procedure (SOP) Drafting',
      'User Guide Creation & Workflow Documentation',
      'ICT Helpdesk Issue Logging & Technical Support',
      'Prerequisites Verification & Executive Sign-Off Tracking',
    ],
  },
  {
    title: 'Tools & Productivity Suite',
    accent: '#38BDF8',
    items: [
      'Trello (Issue & Workflow Tracking)',
      'Google Workspace (Docs, Sheets, Drive)',
      'Microsoft Office 365',
      'Basic CMS Platforms',
      'Canva',
      'CapCut',
      'Zoom',
      'Slack',
      'Discord',
    ],
  },
]

const PROJECTS = [
  {
    title: 'Smart-CSM',
    url: 'https://github.com/Myless26/Smart-CSM',
    role: 'Lead QA & Capstone Researcher • JavaScript',
    accent: '#38BDF8',
    desc: 'Centralized water incident reporting and service management system built for Prime Water Malaybalay. Authored and executed ISO/IEC 25010 quality evaluations across consumers and staff, validated end-to-end complaint lifecycle workflows and RBAC access, and verified UI/functional fixes prior to defense.',
    tags: ['ISO/IEC 25010', 'UAT', 'Manual Testing', 'RBAC Validation'],
  },
  {
    title: 'Barangay-Equipment-and-Facility-Reservation-System',
    url: 'https://github.com/Myless26/Barangay-Equipment-and-Facility-Reservation-System',
    role: 'Web System & QA Testing • JavaScript',
    accent: '#C084FC',
    desc: 'A barangay equipment and facility reservation system designed for both administrators and community residents, featuring booking conflict verification, approval workflow testing, and role-based interface validation.',
    tags: ['JavaScript', 'Workflow QA', 'Form Validation', 'Admin & User Roles'],
  },
  {
    title: 'DormSync-System',
    url: 'https://github.com/Myless26/DormSync-System',
    role: 'University Dormitory Management System',
    accent: '#38BDF8',
    desc: "Management system built for the University's dormitory operations, covering resident record tracking, room allocation accuracy, and structured data validation.",
    tags: ['System QA', 'Data Integrity', 'Record Management'],
  },
  {
    title: 'Mini-LibrarySystem',
    url: 'https://github.com/Myless26/Mini-LibrarySystem',
    role: 'Library Management System',
    accent: '#C084FC',
    desc: 'Compact library cataloging and borrowing tracker focused on accurate book inventory state transitions, checkout/return edge cases, and clean UI usability.',
    tags: ['Functional Testing', 'Edge-Case QA', 'Inventory Logic'],
  },
]

export default function PortfolioView() {
  const [sub, setSub] = useState('Experience')
  const [certOpen, setCertOpen] = useState(false)

  return (
    <div className="h-full w-full max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-col gap-4 overflow-hidden">
      {/* Sub-Tab Bar */}
      <div className="shrink-0 flex flex-wrap items-center justify-center gap-2">
        {SUB_TABS.map((tab) => {
          const active = sub === tab
          return (
            <button
              key={tab}
              onClick={() => setSub(tab)}
              className="px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all border"
              style={{
                background: active ? 'rgba(56,189,248,0.14)' : 'rgba(9,7,20,0.75)',
                borderColor: active ? 'rgba(56,189,248,0.5)' : 'rgba(168,85,247,0.25)',
                color: active ? '#38BDF8' : 'rgba(226,232,240,0.7)',
                boxShadow: active ? '0 0 14px rgba(56,189,248,0.25)' : 'none',
              }}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {/* Sub-Tab Content */}
      <div className="flex-1 overflow-y-auto thin-scroll pr-1">
        <AnimatePresence mode="wait">
          {sub === 'Experience' && (
            <motion.div
              key="exp"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-4"
            >
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.title}
                  className="bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-4 border border-purple-500/20 flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-2 text-[10px] font-mono" style={{ color: exp.accent }}>
                    <Briefcase size={12} />
                    <span>{exp.period}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-snug">{exp.title}</h3>
                    <p className="text-xs font-medium text-purple-300 mt-0.5">{exp.org}</p>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin size={10} /> {exp.loc}
                    </p>
                  </div>
                  <ul className="space-y-1.5 mt-1">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="text-[11px] text-slate-300/80 leading-relaxed">
                        • {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {sub === 'QA Skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {SKILL_GROUPS.map((g) => (
                <div
                  key={g.title}
                  className="bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-4 border border-purple-500/20 flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} style={{ color: g.accent }} />
                    <h3 className="text-xs font-bold text-white">{g.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] border border-white/10 text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {sub === 'Projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {PROJECTS.map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-4 border border-purple-500/25 hover:border-sky-400/50 transition-all flex flex-col gap-2.5 group"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono" style={{ color: p.accent }}>
                    <span className="flex items-center gap-1.5">
                      <FolderKanban size={13} />
                      <span>{p.role}</span>
                    </span>
                    <ExternalLink size={12} className="text-slate-400 group-hover:text-sky-300 transition-colors shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-sky-300 transition-colors break-words">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-300/85 leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono"
                        style={{
                          background: `${p.accent}14`,
                          border: `1px solid ${p.accent}40`,
                          color: p.accent,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </motion.div>
          )}

          {sub === 'Education' && (
            <motion.div
              key="edu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl mx-auto flex flex-col gap-4"
            >
              {/* Tertiary Education */}
              <div className="bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-5 border border-sky-400/25 flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/30 flex items-center justify-center shrink-0">
                    <GraduationCap size={22} className="text-sky-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300">
                      Tertiary • 4th-Year BSIT Student • Expected Graduation: 2027
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-2">
                      Bachelor of Science in Information Technology (BSIT)
                    </h3>
                    <p className="text-xs text-sky-300 mt-1">
                      Bukidnon State University (BukSU) — Malaybalay City, Bukidnon
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                    Primary Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Systems Quality Management',
                      'Software Testing & Auditing',
                      'Database Validation',
                      'Information Systems Analysis',
                    ].map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Secondary Education */}
              <div className="bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-5 border border-purple-500/25 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center shrink-0">
                  <GraduationCap size={22} className="text-purple-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-300">
                    Secondary • 2017 – 2022
                  </span>
                  <h3 className="text-base font-bold text-white mt-2">
                    Junior &amp; Senior High School (Grades 7 – 12)
                  </h3>
                  <p className="text-xs text-purple-300 mt-1">
                    Bukidnon National High School (BNHS) — Malaybalay City, Bukidnon
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {sub === 'Certificates' && (
            <motion.div
              key="certs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl mx-auto bg-[#090714]/75 backdrop-blur-xl rounded-2xl p-5 border border-purple-500/30 flex flex-col gap-4"
            >
              {/* Thumbnail Preview */}
              <div
                onClick={() => setCertOpen(true)}
                role="button"
                aria-label="Expand CCNA Certificate"
                className="relative group cursor-pointer overflow-hidden rounded-lg bg-white/95 p-2 border border-purple-400/30"
              >
                <img
                  src={ccnaImg}
                  alt="CCNA: Switching, Routing, and Wireless Essentials Certificate"
                  className="w-full h-auto max-h-[380px] object-contain bg-white rounded-xl"
                />
                <div className="absolute inset-0 bg-[#030208]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#090714]/90 border border-sky-400/40 text-sky-300">
                    <Maximize2 size={12} /> Click to Expand
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-400/35 flex items-center justify-center shrink-0">
                  <Award size={20} className="text-purple-300" />
                </div>
                <div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-sky-400/15 border border-sky-400/30 text-sky-300">
                    Verified Credential • Cisco Networking Academy
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">
                    CCNA: Switching, Routing, and Wireless Essentials
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                    T348_CCNA: Switching, Routing, and Wireless Essentials
                  </p>
                  <p className="text-xs text-purple-300 mt-0.5">
                    Cisco Networking Academy — Bukidnon State University
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2">
                  <Calendar size={13} className="text-sky-400 shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400">Issued Date</p>
                    <p className="font-mono text-slate-200">January 13, 2026</p>
                  </div>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2">
                  <User size={13} className="text-purple-400 shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400">Instructor</p>
                    <p className="font-mono text-slate-200">Raul Lecaros</p>
                  </div>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2">
                  <Clock size={13} className="text-sky-400 shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400">Total Hours</p>
                    <p className="font-mono text-slate-200">70 Hours</p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300/85 leading-relaxed">
                Switching, Routing, and Wireless Essentials — second course in the three-course
                CCNA certification series covering enterprise networking fundamentals and troubleshooting.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal for Certificate */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertOpen(false)}
            className="fixed inset-0 z-50 bg-[#030208]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl p-3 shadow-[0_0_50px_rgba(147,51,234,0.45)]"
            >
              <button
                onClick={() => setCertOpen(false)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#090714] border border-purple-400/50 text-white flex items-center justify-center hover:border-sky-400"
                aria-label="Close certificate preview"
              >
                <X size={15} />
              </button>
              <img
                src={ccnaImg}
                alt="CCNA: Switching, Routing, and Wireless Essentials Full View"
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
