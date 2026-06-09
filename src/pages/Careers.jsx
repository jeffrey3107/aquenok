import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const WHY = [
  {
    title: 'Work on the world\'s most ambitious projects',
    desc: 'From 2GW solar farms to underground metros — every project challenges you to think bigger.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ),
    color: 'text-amber-400',
  },
  {
    title: 'Global career paths across 40+ countries',
    desc: 'Build your career internationally. We offer structured mobility programmes across our global network.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    color: 'text-cyan-400',
  },
  {
    title: 'Safety and wellbeing are non-negotiable',
    desc: 'Industry-leading safety culture, mental health support, and comprehensive benefits from day one.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    color: 'text-emerald-400',
  },
  {
    title: 'Learning & development at every level',
    desc: 'Funded professional qualifications, mentorship from industry legends, and our Aquenok Academy.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
      </svg>
    ),
    color: 'text-purple-light',
  },
]

const ROLES = [
  {
    title: 'Senior Civil Engineer',
    dept: 'Engineering',
    location: 'London, UK (Hybrid)',
    type: 'Permanent',
    desc: "Lead civil design on infrastructure projects across our EMEA region. 7+ years' experience in EPC environment required.",
  },
  {
    title: 'AI/ML Engineer — Infrastructure',
    dept: 'AI Integration',
    location: 'Singapore (Hybrid)',
    type: 'Permanent',
    desc: 'Build and deploy ML models for predictive maintenance and structural health monitoring across live infrastructure assets.',
  },
  {
    title: 'Project Manager — Renewable Energy',
    dept: 'Renewable Energy',
    location: 'Dubai, UAE',
    type: 'Permanent',
    desc: 'Manage delivery of utility-scale solar and wind projects from FEED through commissioning. PMP/APM preferred.',
  },
  {
    title: 'Procurement Lead — APAC',
    dept: 'Procurement',
    location: 'Singapore',
    type: 'Permanent',
    desc: 'Lead strategic procurement for major projects across Southeast Asia and Australia. Strong supply chain background essential.',
  },
  {
    title: 'Digital Twin Engineer',
    dept: 'Industry 4.0',
    location: 'Kuala Lumpur, Malaysia',
    type: 'Permanent',
    desc: 'Design and implement digital twin solutions for industrial facilities. Experience with Bentley or Siemens toolchains preferred.',
  },
  {
    title: 'HSE Manager',
    dept: 'Health, Safety & Environment',
    location: 'Lagos, Nigeria',
    type: 'Contract',
    desc: 'Drive safety culture and compliance on a major port construction project. NEBOSH Diploma or equivalent required.',
  },
  {
    title: 'Graduate Engineer',
    dept: 'Engineering',
    location: 'London / Dubai / Singapore',
    type: 'Graduate Scheme',
    desc: 'Join our two-year rotational graduate programme. Work across EPC, renewable energy, and AI integration disciplines.',
  },
  {
    title: 'Finance Manager — Project Finance',
    dept: 'Finance',
    location: 'London, UK',
    type: 'Permanent',
    desc: 'Structure and manage project finance arrangements for large-scale renewable energy transactions across EMEA and APAC.',
  },
]

const DEPT_COLORS = {
  Engineering: 'text-purple-light bg-purple-primary/10 border-purple-primary/20',
  'AI Integration': 'text-cyan-400 bg-cyan-accent/10 border-cyan-accent/20',
  'Renewable Energy': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Procurement: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Industry 4.0': 'text-pink-400 bg-pink-accent/10 border-pink-accent/20',
  'Health, Safety & Environment': 'text-emerald-300 bg-emerald-400/8 border-emerald-400/15',
  Finance: 'text-purple-glow bg-purple-primary/10 border-purple-primary/20',
}

const TYPE_COLORS = {
  Permanent: 'text-white/40 bg-white/[0.04] border-white/[0.08]',
  Contract: 'text-amber-300 bg-amber-500/8 border-amber-500/15',
  'Graduate Scheme': 'text-cyan-300 bg-cyan-accent/8 border-cyan-accent/15',
}

const FILTERS = ['All', 'Engineering', 'AI Integration', 'Renewable Energy', 'Procurement', 'Industry 4.0', 'Finance', 'Health, Safety & Environment']

export default function Careers() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? ROLES : ROLES.filter((r) => r.dept === filter)

  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-primary/6 blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-5">Careers</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-[-0.03em] mb-6">
              Build the world with <span className="gradient-text">Aquenok</span>
            </h1>
            <p className="text-white/45 text-xl leading-[1.7] max-w-xl mx-auto">
              Join 4,000+ engineers, project managers, scientists, and specialists working on the infrastructure that shapes our planet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── WHY AQUENOK ───────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Why Aquenok</p>
            <h2 className="font-heading text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold">
              More than a job — <span className="gradient-text">a mission</span>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY.map((w, i) => (
              <FadeIn key={w.title} delay={i * 0.08}>
                <div className="p-6 rounded-2xl glass glow-border hover:border-purple-primary/35 transition-all duration-300 h-full">
                  <span className={`${w.color} mb-4 block`}>{w.icon}</span>
                  <h3 className="font-heading font-semibold text-sm mb-2 leading-snug">{w.title}</h3>
                  <p className="text-white/35 text-xs leading-relaxed">{w.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN ROLES ────────────────────────────────── */}
      <section className="py-16 pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn className="mb-8">
            <h2 className="font-heading text-2xl font-bold mb-6">Open Positions</h2>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                    filter === f
                      ? 'bg-purple-primary border-purple-primary text-white'
                      : 'glass border-white/[0.08] text-white/45 hover:text-white/80 hover:border-white/20'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="space-y-3">
            <AnimatePresence>
              {filtered.map((role, i) => (
                <FadeIn key={role.title} delay={i * 0.04}>
                  <div className="group p-6 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 cursor-pointer">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${DEPT_COLORS[role.dept] || 'text-white/40 bg-white/[0.04] border-white/[0.08]'}`}>
                            {role.dept}
                          </span>
                          <span className={`text-xs px-2.5 py-0.5 rounded-full border ${TYPE_COLORS[role.type]}`}>
                            {role.type}
                          </span>
                        </div>
                        <h3 className="font-heading font-semibold text-lg mb-1 group-hover:text-purple-light transition-colors">
                          {role.title}
                        </h3>
                        <p className="text-white/30 text-xs flex items-center gap-1.5 mb-2">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                          {role.location}
                        </p>
                        <p className="text-white/40 text-sm leading-relaxed">{role.desc}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-purple-light text-sm font-medium group-hover:translate-x-1 transition-transform">
                          Apply →
                        </span>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/25 text-sm">No open positions in this department right now.</p>
            </div>
          )}

          <FadeIn delay={0.2} className="mt-12 text-center p-8 rounded-2xl glass glow-border relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-purple-primary/8 blur-3xl -z-10" />
            <h3 className="font-heading text-xl font-bold mb-2">Don't see the right role?</h3>
            <p className="text-white/38 text-sm mb-4 max-w-sm mx-auto">
              Send us your CV and we'll keep you in mind for future opportunities that match your profile.
            </p>
            <a
              href="mailto:careers@aquenok.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-medium text-sm"
            >
              Send a Speculative Application →
            </a>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
