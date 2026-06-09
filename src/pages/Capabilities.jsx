import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'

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

const CAPABILITIES = [
  {
    id: 'epc',
    label: 'EPC Projects',
    tagline: 'Full-cycle Engineering, Procurement & Construction',
    desc: 'Aquenok delivers complete turnkey EPC solutions for the most complex infrastructure projects on earth. Our integrated approach — from front-end engineering design (FEED) through to commissioning and handover — ensures single-point accountability and seamless project delivery.',
    accent: 'text-purple-light',
    border: 'border-purple-primary/30',
    glow: 'from-purple-primary/15 to-transparent',
    services: [
      'Front-End Engineering Design (FEED)',
      'Detailed Engineering & Design',
      'Procurement & Supply Chain Management',
      'Construction Management & Supervision',
      'Commissioning & Start-Up',
      'Asset Management & O&M',
      'Project Management Consulting (PMC)',
      'Owner\'s Engineer Services',
    ],
    sectors: ['Oil & Gas', 'Power Generation', 'Water & Wastewater', 'Transportation', 'Mining & Minerals', 'Marine & Ports'],
    stats: [
      { value: '$12B+', label: 'Projects Delivered' },
      { value: '250+', label: 'EPC Contracts' },
      { value: '98%', label: 'On-Time Rate' },
    ],
  },
  {
    id: 'renewable',
    label: 'Renewable Energy',
    tagline: 'Powering the global energy transition',
    desc: 'With over 5GW of renewable capacity delivered, Aquenok is a trusted partner in the global transition to clean energy. We develop and construct utility-scale solar, wind, hydro, and energy storage projects — from site assessment through full operation.',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/30',
    glow: 'from-emerald-500/12 to-transparent',
    services: [
      'Utility-Scale Solar PV',
      'Onshore & Offshore Wind',
      'Hydroelectric Power',
      'Battery Energy Storage Systems (BESS)',
      'Green Hydrogen Infrastructure',
      'Hybrid Renewable Systems',
      'Grid Integration & Substations',
      'Carbon Capture & Storage',
    ],
    sectors: ['Utility & IPP', 'Government', 'Commercial & Industrial', 'Mining', 'Desalination', 'EV Infrastructure'],
    stats: [
      { value: '5GW+', label: 'Capacity Delivered' },
      { value: '40+', label: 'Renewable Projects' },
      { value: '18M', label: 'Homes Powered' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Integration',
    tagline: 'Intelligent infrastructure for a smarter world',
    desc: "Aquenok's AI Integration practice embeds cutting-edge artificial intelligence into physical infrastructure to unlock new levels of efficiency, safety, and performance. We work alongside our engineering teams to design AI into projects from day one — not as an afterthought.",
    accent: 'text-cyan-400',
    border: 'border-cyan-accent/30',
    glow: 'from-cyan-accent/12 to-transparent',
    services: [
      'AI-Powered Predictive Maintenance',
      'Real-Time Structural Health Monitoring',
      'Computer Vision for QA/QC',
      'Intelligent Energy Management Systems',
      'Autonomous Site Safety Monitoring',
      'ML-Based Demand Forecasting',
      'Natural Language SCADA Interfaces',
      'AI-Driven Asset Performance Management',
    ],
    sectors: ['Energy', 'Transport', 'Water Utilities', 'Manufacturing', 'Ports & Logistics', 'Smart Cities'],
    stats: [
      { value: '34%', label: 'Avg. Downtime Reduction' },
      { value: '120+', label: 'AI Deployments' },
      { value: '99.7%', label: 'Uptime Achieved' },
    ],
  },
  {
    id: 'industry',
    label: 'Industry 4.0 / 5.0',
    tagline: 'Digital transformation of industrial operations',
    desc: 'We help industrial owners leap from legacy operations to fully connected, data-driven facilities. Our Industry 4.0/5.0 practice combines digital twin technology, advanced IoT networks, and human-machine collaboration to redefine what is possible in industrial performance.',
    accent: 'text-pink-400',
    border: 'border-pink-accent/30',
    glow: 'from-pink-accent/12 to-transparent',
    services: [
      'Digital Twin Development & Integration',
      'Industrial IoT (IIoT) Network Design',
      'Advanced Process Automation',
      'Human-Machine Interface (HMI) Design',
      'Cybersecurity for OT/ICS Systems',
      'AR/VR for Maintenance & Training',
      'Edge Computing & Real-Time Analytics',
      'ERP/MES Integration',
    ],
    sectors: ['Oil Refining', 'Petrochemicals', 'Pharmaceuticals', 'Automotive', 'Food & Beverage', 'Defence'],
    stats: [
      { value: '55+', label: 'Digital Twin Projects' },
      { value: '40%', label: 'Avg. Efficiency Gain' },
      { value: '180+', label: 'IIoT Deployments' },
    ],
  },
]

function StatBadge({ value, label }) {
  return (
    <div className="text-center">
      <p className="font-heading text-2xl font-bold gradient-text mb-0.5">{value}</p>
      <p className="text-white/35 text-xs">{label}</p>
    </div>
  )
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 mt-0.5">
      <path d="M2 7L5.5 10.5L12 3.5" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function Capabilities() {
  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────── */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-primary/7 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Capabilities</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              What we <span className="gradient-text">build & deliver</span>
            </h1>
            <p className="text-white/40 text-xl leading-relaxed">
              Four core capabilities. Hundreds of projects. One unwavering standard of excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CAPABILITY SECTIONS ───────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pb-24 space-y-20">
        {CAPABILITIES.map((cap, idx) => (
          <FadeIn key={cap.id} delay={0.05}>
            <section
              id={cap.id}
              className={`p-8 md:p-12 rounded-2xl glass ${cap.border} relative overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-96 h-80 bg-gradient-to-bl ${cap.glow} blur-3xl -z-10`} />

              <div className="grid md:grid-cols-2 gap-10 items-start">
                <div>
                  <span className={`text-xs font-semibold tracking-[0.15em] uppercase ${cap.accent} mb-3 block`}>
                    0{idx + 1} — {cap.label}
                  </span>
                  <h2 className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold mb-4">{cap.tagline}</h2>
                  <p className="text-white/45 leading-[1.8] mb-7">{cap.desc}</p>

                  <div className="flex gap-8 py-5 border-y border-white/[0.06]">
                    {cap.stats.map((s) => (
                      <StatBadge key={s.label} value={s.value} label={s.label} />
                    ))}
                  </div>

                  <div className="mt-6">
                    <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Key Sectors</p>
                    <div className="flex flex-wrap gap-2">
                      {cap.sectors.map((s) => (
                        <span key={s} className="px-3 py-1 rounded-full text-xs text-white/50 glass border border-white/[0.07]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-4">Services Included</p>
                  <ul className="space-y-3">
                    {cap.services.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-sm text-white/60">
                        <Check />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </FadeIn>
        ))}
      </div>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-16 px-6">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center p-10 rounded-2xl glass glow-border relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-purple-primary/8 blur-3xl -z-10" />
            <h3 className="font-heading text-2xl font-bold mb-3">Ready to scope your project?</h3>
            <p className="text-white/40 mb-6 leading-relaxed max-w-sm mx-auto text-sm">
              Talk to our team of engineers and project directors about how Aquenok can deliver your next infrastructure project.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-medium shadow-xl shadow-purple-primary/30 hover:shadow-purple-primary/50"
            >
              Start a Project →
            </Link>
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
