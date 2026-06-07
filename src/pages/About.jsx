import { useRef } from 'react'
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

const TEAM = [
  {
    name: 'Alex Monroe',
    role: 'Co-Founder & CEO',
    bio: 'Previously at DeepMind and Google Brain. Obsessed with making AI accessible to every team on the planet.',
    initials: 'AM',
    from: 'from-purple-primary to-purple-light',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Rei Tanaka',
    role: 'Co-Founder & CTO',
    bio: '10+ years building distributed systems at Meta and Cloudflare. Architect of our edge inference network.',
    initials: 'RT',
    from: 'from-pink-accent to-purple-primary',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Omar Fayed',
    role: 'Head of Product',
    bio: 'Former product lead at Figma and Linear. Brings a design-first perspective to developer tools.',
    initials: 'OF',
    from: 'from-cyan-accent to-purple-primary',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Zara Williams',
    role: 'Head of Engineering',
    bio: 'Distributed systems veteran. Former staff engineer at Stripe. Built systems handling trillions of events.',
    initials: 'ZW',
    from: 'from-purple-light to-pink-accent',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Lucas Andrade',
    role: 'Head of Growth',
    bio: 'Helped scale three AI startups from 0 to Series B. Passionate about community-led growth.',
    initials: 'LA',
    from: 'from-purple-primary to-cyan-accent',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Nina Kowalski',
    role: 'Lead Designer',
    bio: 'Award-winning designer with deep focus on developer experience and information density.',
    initials: 'NK',
    from: 'from-pink-accent to-cyan-accent',
    linkedin: '#',
    twitter: '#',
  },
]

const VALUES = [
  {
    title: 'Builder-First',
    desc: 'Every product decision is viewed through the lens of the developer and team building with our platform.',
    icon: '⚡',
  },
  {
    title: 'Move Fast',
    desc: 'We believe speed is a feature. Ship often, learn quickly, iterate relentlessly.',
    icon: '🚀',
  },
  {
    title: 'Radical Transparency',
    desc: 'Open about our roadmap, pricing, and mistakes. No hidden agendas, ever.',
    icon: '🔍',
  },
  {
    title: 'Global by Default',
    desc: 'We build for teams everywhere — not just Silicon Valley. AI should be universally accessible.',
    icon: '🌍',
  },
]

const MILESTONES = [
  { date: 'Jan 2024', event: 'Aquenok founded in San Francisco' },
  { date: 'Apr 2024', event: 'Seed round: $3.5M from Benchmark & angels' },
  { date: 'Aug 2024', event: 'Private beta launched — 50 design partners' },
  { date: 'Dec 2024', event: 'Series A: $18M led by a16z' },
  { date: 'Mar 2025', event: 'Public launch — 500M inferences in first month' },
  { date: 'Today', event: 'Trusted by 500+ teams worldwide', current: true },
]

export default function About() {
  return (
    <main className="pt-24">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-purple-primary/6 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-5">About Us</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-[-0.03em] mb-6">
              We're building the{' '}
              <span className="gradient-text">AI-native future</span>
            </h1>
            <p className="text-white/45 text-xl leading-[1.7] max-w-2xl mx-auto">
              Aquenok was founded in 2024 by engineers and researchers who spent years at leading AI and infrastructure companies — and kept hitting the same walls. We built the platform we always wished existed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION + VALUES ──────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Mission</p>
              <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold mb-6">
                Make advanced AI accessible to every team
              </h2>
              <p className="text-white/45 leading-[1.8] mb-5">
                We believe the next wave of transformative products will be built by small, focused teams with access to world-class infrastructure. Our mission is to give any team — not just well-resourced giants — the AI primitives to compete.
              </p>
              <p className="text-white/35 leading-[1.8] text-sm">
                That means relentless focus on developer experience, aggressive pricing, and an unwavering commitment to reliability. We measure success by the products our customers ship, not by our own feature count.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Values</p>
              <div className="grid grid-cols-2 gap-4">
                {VALUES.map((v) => (
                  <div key={v.title} className="p-5 rounded-2xl glass glow-border hover:border-purple-primary/35 transition-all duration-300">
                    <span className="text-2xl mb-3 block">{v.icon}</span>
                    <h4 className="font-heading font-semibold mb-1.5 text-sm">{v.title}</h4>
                    <p className="text-white/35 text-xs leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────── */}
      <section className="py-20 grid-bg relative">
        <div className="absolute inset-0 bg-gradient-to-b from-space via-transparent to-space pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Journey</p>
            <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold">The story so far</h2>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-gradient-to-b from-purple-primary/40 via-pink-accent/20 to-transparent" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <FadeIn key={m.date} delay={i * 0.08}>
                  <div className="flex items-start gap-6">
                    <span className="w-[88px] text-white/30 text-xs font-medium text-right flex-shrink-0 pt-0.5">{m.date}</span>
                    <div className={`relative w-2 h-2 rounded-full mt-1 flex-shrink-0 ${m.current ? 'bg-purple-primary shadow-lg shadow-purple-primary/50' : 'bg-white/20'}`}>
                      {m.current && (
                        <span className="absolute inset-0 rounded-full bg-purple-primary animate-ping opacity-40" />
                      )}
                    </div>
                    <p className={`text-sm leading-relaxed ${m.current ? 'text-white font-medium' : 'text-white/55'}`}>
                      {m.event}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Team</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">
              World-class talent
            </h2>
            <p className="text-white/38 text-lg max-w-xl mx-auto">
              We've assembled a team with experience at the world's leading AI, infrastructure, and product companies.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.07}>
                <div className="p-7 rounded-2xl glass glow-border group hover:border-purple-primary/40 transition-all duration-300 flex flex-col gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.from} flex items-center justify-center font-heading font-bold text-lg flex-shrink-0`}>
                    {member.initials}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg leading-tight mb-0.5">{member.name}</h3>
                    <p className="text-purple-light text-xs font-medium mb-3">{member.role}</p>
                    <p className="text-white/38 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                    <a href={member.twitter} className="text-white/25 hover:text-white/70 transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                    <a href={member.linkedin} className="text-white/25 hover:text-white/70 transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN US ───────────────────────────────────────── */}
      <section className="py-16 px-6">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center p-10 rounded-2xl glass glow-border relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-purple-primary/8 blur-3xl -z-10" />
            <h3 className="font-heading text-2xl font-bold mb-3">We're hiring</h3>
            <p className="text-white/40 mb-6 leading-relaxed">
              We're looking for exceptional engineers, designers, and operators to join our team. Remote-first, competitive comp, and a real shot at shaping the AI infrastructure space.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-medium text-sm"
            >
              View Open Roles →
            </a>
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
