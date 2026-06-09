import { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import HeroScene from '../components/3d/HeroScene'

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

const STATS = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '40+', label: 'Countries' },
  { value: '$12B+', label: 'Project Value Delivered' },
  { value: '5GW+', label: 'Renewable Capacity' },
]

const SERVICES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
      </svg>
    ),
    title: 'EPC Projects',
    desc: 'End-to-end Engineering, Procurement & Construction for critical infrastructure — from feasibility to commissioning.',
    color: 'from-purple-primary/20 to-purple-primary/5',
    accent: 'text-purple-light',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>
    ),
    title: 'Renewable Energy',
    desc: 'Solar, wind, hydro, and energy storage solutions that power the transition to a sustainable future.',
    color: 'from-emerald-500/20 to-emerald-500/5',
    accent: 'text-emerald-400',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
      </svg>
    ),
    title: 'AI Integration',
    desc: 'Smart infrastructure powered by AI — predictive maintenance, real-time monitoring, and intelligent optimisation.',
    color: 'from-cyan-accent/20 to-cyan-accent/5',
    accent: 'text-cyan-400',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: 'Industry 4.0 / 5.0',
    desc: 'Digital twin technology, IoT networks, and advanced automation to bring industrial operations into the future.',
    color: 'from-pink-accent/20 to-pink-accent/5',
    accent: 'text-pink-400',
  },
]

const PROJECTS = [
  {
    title: 'Al Dhafra Solar Farm',
    location: 'Abu Dhabi, UAE',
    type: 'Renewable Energy',
    value: '$1.2B',
    desc: '2GW utility-scale solar photovoltaic plant — one of the largest in the world, powering 160,000 homes.',
    gradient: 'from-emerald-500/20 via-cyan-accent/10 to-purple-primary/10',
    tag: 'Solar',
    tagColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  },
  {
    title: 'Lagos Deep Offshore Terminal',
    location: 'Lagos, Nigeria',
    type: 'EPC',
    value: '$890M',
    desc: "Deep-water port expansion supporting West Africa's fastest-growing trade corridor — 3M TEU annual capacity.",
    gradient: 'from-purple-primary/20 via-pink-accent/10 to-cyan-accent/10',
    tag: 'Marine',
    tagColor: 'text-purple-light bg-purple-primary/10 border-purple-primary/20',
  },
  {
    title: 'Oslo–Bergen Rail Electrification',
    location: 'Norway',
    type: 'Infrastructure',
    value: '$640M',
    desc: "Full electrification and modernisation of Scandinavia's most critical rail corridor — 490km completed.",
    gradient: 'from-cyan-accent/20 via-purple-primary/10 to-pink-accent/10',
    tag: 'Rail',
    tagColor: 'text-cyan-400 bg-cyan-accent/10 border-cyan-accent/20',
  },
]

const TESTIMONIALS = [
  {
    quote: "Aquenok delivered a 500MW solar facility on schedule and under budget. Their engineering rigour and project management are simply world-class.",
    name: "Ibrahim Al-Rashidi",
    role: "Chief Infrastructure Officer",
    company: "Abu Dhabi Energy Authority",
    initials: "IA",
    color: "from-purple-primary to-purple-light",
  },
  {
    quote: "From feasibility to commissioning, their team demonstrated deep expertise and an unwavering commitment to safety. We have worked with no one better.",
    name: "Sofia Bergström",
    role: "Director of Major Projects",
    company: "Scandinavian Rail Authority",
    initials: "SB",
    color: "from-cyan-accent to-purple-primary",
  },
  {
    quote: "The AI monitoring system Aquenok integrated into our facility cut unplanned downtime by 34%. A remarkable result in under a year.",
    name: "David Osei",
    role: "VP Operations",
    company: "West Africa Ports Group",
    initials: "DO",
    color: "from-emerald-500 to-cyan-accent",
  },
]

export default function Home() {
  return (
    <main>
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="absolute inset-0 z-10">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-space via-space/70 to-transparent z-20" />

        <div className="relative z-30 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass glow-border text-xs font-medium text-purple-light mb-6 shimmer-bg">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-light animate-pulse" />
              Trusted in 40+ Countries Worldwide
            </div>

            <h1 className="font-heading text-[clamp(2.8rem,7vw,5rem)] font-bold tracking-[-0.03em] leading-[1.05] mb-6">
              Engineering{' '}
              <span className="gradient-text">Tomorrow's</span>
              {' '}Infrastructure,{' '}
              <span className="text-white/80">Today.</span>
            </h1>

            <p className="text-white/50 text-xl leading-[1.7] mb-8 max-w-xl">
              Aquenok delivers world-class EPC projects, renewable energy installations, and AI-powered infrastructure across six continents.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-heading font-medium shadow-xl shadow-purple-primary/30 hover:shadow-purple-primary/50 hover:-translate-y-px"
              >
                Start a Project
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass glow-border hover:border-purple-primary/45 text-white/70 hover:text-white transition-all duration-200 font-medium"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white/20"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="py-16 border-y border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-primary/5 via-transparent to-purple-primary/5" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.08} className="text-center">
                <p className="font-heading text-[clamp(2.2rem,5vw,3.5rem)] font-bold gradient-text mb-1">{s.value}</p>
                <p className="text-white/40 text-sm">{s.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16 max-w-2xl mx-auto">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">What We Do</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold mb-4">
              End-to-end capabilities for the{' '}
              <span className="gradient-text">world's toughest projects</span>
            </h2>
            <p className="text-white/40 text-lg">
              From groundbreaking to digital twin — we own every phase of your infrastructure.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <Link to="/capabilities" className="group block h-full p-7 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.color} -z-10`} />
                  <div className={`${s.accent} mb-5`}>{s.icon}</div>
                  <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-purple-light transition-colors">{s.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
                  <p className={`mt-5 text-xs font-medium ${s.accent} group-hover:translate-x-1 transition-transform inline-block`}>
                    Learn more →
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ─────────────────────────── */}
      <section className="py-24 grid-bg relative">
        <div className="absolute inset-0 bg-gradient-to-b from-space via-transparent to-space pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Our Work</p>
              <h2 className="font-heading text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold">Featured Projects</h2>
            </div>
            <Link to="/projects" className="text-white/45 text-sm hover:text-white/80 transition-colors font-medium">
              View all projects →
            </Link>
          </FadeIn>
          <div className="grid lg:grid-cols-3 gap-5">
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <article className="group p-7 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 relative overflow-hidden cursor-pointer h-full flex flex-col">
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} -z-10`} />
                  <div className="flex items-center justify-between mb-5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${p.tagColor}`}>{p.tag}</span>
                    <span className="text-white/25 text-xs">{p.type}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-2 group-hover:text-purple-light transition-colors">{p.title}</h3>
                  <p className="text-white/35 text-xs mb-3 flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {p.location}
                  </p>
                  <p className="text-white/45 text-sm leading-relaxed flex-1">{p.desc}</p>
                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-white/30 text-xs">Project value</span>
                    <span className="font-heading font-semibold text-white/80">{p.value}</span>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Client Voices</p>
            <h2 className="font-heading text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold">
              Trusted by the world's leading
              <br />
              <span className="gradient-text">infrastructure owners</span>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="p-7 rounded-2xl glass glow-border h-full flex flex-col">
                  <div className="mb-5">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <blockquote className="text-white/55 text-sm leading-[1.8] flex-1 italic">
                    "{t.quote}"
                  </blockquote>
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-[11px] font-bold flex-shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight">{t.name}</p>
                      <p className="text-white/30 text-xs">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-24 px-6">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center p-12 rounded-2xl glass glow-border relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-primary/8 blur-3xl -z-10" />
            <div className="absolute -bottom-20 left-0 w-64 h-64 bg-pink-accent/5 rounded-full blur-3xl -z-10" />
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Ready to Build?</p>
            <h2 className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-bold mb-4">
              Have a project in mind?
              <br />
              <span className="gradient-text">Let's talk.</span>
            </h2>
            <p className="text-white/40 text-lg mb-8 max-w-lg mx-auto">
              Our team of engineers and project directors is ready to turn your vision into reality — on time, on budget, and to the highest standards.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-heading font-medium shadow-xl shadow-purple-primary/30 hover:shadow-purple-primary/50 hover:-translate-y-px"
              >
                Start a Project →
              </Link>
              <Link
                to="/capabilities"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass glow-border hover:border-purple-primary/45 text-white/70 hover:text-white transition-all duration-200 font-medium"
              >
                Our Capabilities
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
