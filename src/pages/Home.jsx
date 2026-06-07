import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import HeroScene from '../components/3d/HeroScene'

function FadeIn({ children, delay = 0, className = '', y = 28 }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    title: 'Edge-Native Processing',
    desc: 'Deploy AI workloads at the edge with sub-10ms latency. Built for global scale from day one with automatic region routing.',
    color: 'text-purple-light',
    glow: 'shadow-purple-primary/20',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="18" cy="6" r="3"/><path d="m16.5 4.5 3 3"/>
      </svg>
    ),
    title: 'Unified Model Hub',
    desc: 'Access state-of-the-art models from one unified API. Switch providers without changing a line of code.',
    color: 'text-cyan-400',
    glow: 'shadow-cyan-accent/20',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified. Data never leaves your region. Full audit logs, RBAC, and SSO built in from day one.',
    color: 'text-emerald-400',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>
      </svg>
    ),
    title: 'Real-Time Streaming',
    desc: 'Stream outputs, events, and insights in real-time with our WebSocket-first architecture. Built for interactive AI experiences.',
    color: 'text-pink-400',
    glow: 'shadow-pink-accent/20',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    ),
    title: 'Deep Integrations',
    desc: 'Connect to your existing stack in minutes. 150+ native integrations and a powerful REST API with full SDK support.',
    color: 'text-amber-400',
    glow: 'shadow-amber-500/20',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    title: 'Observability Suite',
    desc: 'Full visibility into model performance, costs, and latency. Debug faster, optimize smarter, and reduce spend automatically.',
    color: 'text-purple-light',
    glow: 'shadow-purple-primary/20',
  },
]

const STATS = [
  { value: '<10ms', label: 'P99 Latency', sub: 'Globally distributed' },
  { value: '99.99%', label: 'Uptime SLA', sub: 'Backed by contract' },
  { value: '500M+', label: 'Inferences / day', sub: 'And growing' },
]

const TESTIMONIALS = [
  {
    quote: "Aquenok cut our AI deployment time from 3 weeks to 4 hours. The API is genuinely a joy to work with — best DX in the space.",
    author: 'Sarah Chen',
    role: 'CTO at Morph Labs',
    avatar: 'SC',
    from: 'from-purple-primary to-purple-light',
  },
  {
    quote: "The observability tools alone made it worth switching. We finally have real visibility into what our models are doing in production.",
    author: 'James Rivera',
    role: 'Head of AI at Synapse',
    avatar: 'JR',
    from: 'from-pink-accent to-purple-primary',
  },
  {
    quote: "We run 50M inferences a day through Aquenok. Rock-solid reliability, incredible latency. It just works.",
    author: 'Priya Nair',
    role: 'Staff Engineer at Flux',
    avatar: 'PN',
    from: 'from-cyan-accent to-purple-primary',
  },
]

const LOGOS = ['Cascade', 'Morph Labs', 'Synapse AI', 'Flux', 'Orbit', 'Prism', 'Volta']

export default function Home() {
  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* 3D canvas */}
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-space via-space/75 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-space via-transparent to-space/40" />
        <div className="absolute inset-0 z-0 grid-bg opacity-30" />

        {/* Hero content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass glow-border text-xs font-medium text-purple-light mb-8 shimmer-bg"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-light animate-pulse" />
              Public Beta · v1.0 is live →
            </motion.div>

            <h1 className="font-heading text-[clamp(2.8rem,7vw,5rem)] font-bold leading-[1.04] tracking-[-0.03em] mb-6">
              AI Infrastructure
              <br />
              <span className="gradient-text">Built to Scale.</span>
            </h1>

            <p className="text-white/45 text-[clamp(1rem,2vw,1.2rem)] leading-[1.7] mb-10 max-w-[520px]">
              Aquenok gives your team the primitives to build, deploy, and observe AI at scale — without the infrastructure complexity.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="#"
                className="group px-6 py-3.5 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-heading font-medium text-sm shadow-xl shadow-purple-primary/25 hover:shadow-purple-primary/45 hover:-translate-y-0.5"
              >
                Start Building Free
                <span className="ml-1.5 group-hover:translate-x-0.5 inline-block transition-transform">→</span>
              </Link>
              <a
                href="#features"
                className="px-6 py-3.5 rounded-xl glass glow-border hover:border-purple-primary/50 transition-all duration-200 font-heading font-medium text-sm text-white/75 hover:text-white hover:-translate-y-0.5"
              >
                See How It Works
              </a>
            </div>

            {/* Social proof micro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex items-center gap-3 mt-10"
            >
              <div className="flex -space-x-2">
                {['SC', 'JR', 'PN', 'AM'].map((init, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border border-space flex items-center justify-center text-[9px] font-bold bg-gradient-to-br from-purple-primary to-pink-accent"
                    style={{ zIndex: 4 - i }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <p className="text-white/35 text-xs">Trusted by <span className="text-white/60">500+ teams</span> worldwide</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5"
        >
          <span className="text-white/25 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-purple-primary/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── LOGOS ────────────────────────────────────────────── */}
      <section className="py-14 border-y border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-white/25 text-xs tracking-[0.18em] uppercase mb-8">
            Trusted by teams building the next wave of AI
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {LOGOS.map((name) => (
              <span
                key={name}
                className="font-heading font-semibold text-base text-white/[0.18] hover:text-white/35 transition-colors cursor-default select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section id="features" className="py-28 grid-bg relative">
        <div className="absolute inset-0 bg-gradient-to-b from-space via-transparent to-space pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn className="text-center mb-16">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Platform</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">
              Everything you need to ship AI
            </h2>
            <p className="text-white/38 text-lg max-w-xl mx-auto leading-relaxed">
              A complete platform for AI-powered products — from prototype to production — in one place.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.07}>
                <div className="group p-7 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 h-full flex flex-col gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-current/[0.07] ${f.color} shadow-lg ${f.glow}`}>
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[1.05rem] mb-2">{f.title}</h3>
                    <p className="text-white/38 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Process</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">Up and running in minutes</h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-8 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-px bg-gradient-to-r from-purple-primary/30 via-pink-accent/30 to-purple-primary/30" />
            {[
              { step: '01', title: 'Connect', desc: 'Add our SDK to your project. One API key, full access to the platform.' },
              { step: '02', title: 'Configure', desc: 'Choose your models, set routing rules, and define your observability preferences.' },
              { step: '03', title: 'Deploy', desc: 'Ship to production. We handle the scaling, routing, and reliability automatically.' },
            ].map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.12} className="relative">
                <div className="p-7 rounded-2xl glass glow-border text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-primary/20 to-pink-accent/10 border border-purple-primary/20 flex items-center justify-center font-heading font-bold text-purple-light text-lg mx-auto mb-5">
                    {s.step}
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-white/38 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-dark/8 via-purple-primary/4 to-transparent" />
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-3 gap-6 md:gap-12 text-center">
            {STATS.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.1}>
                <p className="font-heading text-[clamp(2rem,5vw,3.8rem)] font-bold gradient-text mb-1">{s.value}</p>
                <p className="font-heading font-medium text-white/80 mb-1 text-sm">{s.label}</p>
                <p className="text-white/30 text-xs">{s.sub}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold mb-3">Loved by builders</h2>
            <p className="text-white/38 text-lg">Don't take our word for it.</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={t.author} delay={i * 0.1}>
                <div className="p-7 rounded-2xl glass glow-border h-full flex flex-col gap-5 hover:border-purple-primary/35 transition-all duration-300">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array(5).fill(0).map((_, j) => (
                      <svg key={j} width="12" height="12" viewBox="0 0 12 12" fill="#8b5cf6">
                        <path d="M6 1l1.4 2.8L10.5 4.3l-2.2 2.1.5 3L6 7.9 3.2 9.4l.5-3L1.5 4.3l3.1-.5z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/65 text-[0.9rem] leading-[1.7] flex-1">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.from} flex items-center justify-center text-[11px] font-bold flex-shrink-0`}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-sm leading-tight">{t.author}</p>
                      <p className="text-white/38 text-xs mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="py-24 px-6">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center p-12 md:p-16 rounded-3xl relative overflow-hidden glass glow-border">
            {/* BG glow */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-purple-primary/12 blur-3xl" />
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-pink-accent/6 blur-3xl" />
            </div>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Get Started</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold mb-4">
              Ready to build{' '}
              <span className="gradient-text">smarter?</span>
            </h2>
            <p className="text-white/40 text-lg mb-10 max-w-md mx-auto leading-relaxed">
              Join hundreds of teams already building with Aquenok. Free to start, scales with you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="#"
                className="px-8 py-4 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-heading font-semibold shadow-xl shadow-purple-primary/30 hover:shadow-purple-primary/50 hover:-translate-y-0.5"
              >
                Get Started Free
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 rounded-xl glass glow-border hover:border-purple-primary/50 transition-all duration-200 font-heading font-medium text-white/70 hover:text-white hover:-translate-y-0.5"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
