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

const TEAM = [
  {
    name: 'Marcus Alvarez',
    role: 'Group Chief Executive Officer',
    bio: 'Former VP at Bechtel and Fluor. 30 years of EPC leadership across five continents, specializing in mega-project delivery.',
    initials: 'MA',
    from: 'from-purple-primary to-purple-light',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Chief Technology Officer',
    bio: 'PhD from MIT in Civil & Environmental Engineering. Pioneer in AI-driven infrastructure monitoring and digital twin deployments.',
    initials: 'PN',
    from: 'from-cyan-accent to-purple-primary',
  },
  {
    name: 'Lars Eriksson',
    role: 'EVP — Renewable Energy',
    bio: 'Delivered over 3GW of renewable projects across Europe and the Middle East. Former Director at Ørsted.',
    initials: 'LE',
    from: 'from-emerald-500 to-cyan-accent',
  },
  {
    name: 'Amina Okafor',
    role: 'Chief Financial Officer',
    bio: 'Structured $8B+ in infrastructure financing across EMEA and APAC. Former partner at Macquarie Infrastructure.',
    initials: 'AO',
    from: 'from-pink-accent to-purple-primary',
  },
  {
    name: 'James Whitfield',
    role: 'EVP — Engineering & Design',
    bio: 'Fellow of the Institution of Civil Engineers. Led design on three award-winning bridges and two major port expansions.',
    initials: 'JW',
    from: 'from-purple-light to-pink-accent',
  },
  {
    name: 'Yuki Tanamoto',
    role: 'EVP — Asia Pacific',
    bio: 'Based in Singapore, overseeing all APAC operations across Japan, Southeast Asia, and Australia.',
    initials: 'YT',
    from: 'from-purple-primary to-cyan-accent',
  },
]

const VALUES = [
  {
    title: 'Safety First',
    desc: 'Zero-harm is not a target — it is a non-negotiable standard on every project, every day.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    color: 'text-emerald-400',
  },
  {
    title: 'Engineering Excellence',
    desc: 'We push the boundaries of what is buildable. Rigour, precision, and innovation on every discipline.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ),
    color: 'text-amber-400',
  },
  {
    title: 'Sustainability',
    desc: 'Every project is designed with the next generation in mind — minimising footprint, maximising longevity.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 22c1.25-1.25 2.208-2.584 3.029-4m0 0C6.235 15.695 7 12.892 7 10a5 5 0 0110 0c0 3.5-1.5 6.5-4.5 9.5M5.029 18A9.993 9.993 0 0012 20"/>
      </svg>
    ),
    color: 'text-emerald-300',
  },
  {
    title: 'Global Mindset',
    desc: 'Local knowledge, global standards. We respect every culture while delivering world-class outcomes.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    color: 'text-cyan-400',
  },
]

const MILESTONES = [
  { date: '2000', event: 'Aquenok founded in London — first EPC project in the UK' },
  { date: '2004', event: 'International expansion: first overseas project in UAE' },
  { date: '2008', event: 'Renewable Energy division launched — first 100MW wind farm' },
  { date: '2012', event: 'Achieved $1B cumulative project value milestone' },
  { date: '2016', event: 'AI & digital twin integration practice established' },
  { date: '2019', event: '1GW renewable capacity delivered worldwide' },
  { date: '2022', event: '$10B+ cumulative project value; 35 countries active' },
  { date: 'Today', event: '5GW+ renewable, 40+ countries, $12B+ delivered', current: true },
]

const CERTIFICATIONS = [
  'ISO 9001:2015 — Quality Management',
  'ISO 14001:2015 — Environmental Management',
  'ISO 45001:2018 — Occupational Health & Safety',
  'ISO 50001:2018 — Energy Management',
  'OHSAS 18001 — Occupational Safety',
]

export default function About() {
  return (
    <main className="pt-24">
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-purple-primary/6 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-5">About Aquenok</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-[-0.03em] mb-6">
              25 years building a{' '}
              <span className="gradient-text">better world</span>
            </h1>
            <p className="text-white/45 text-xl leading-[1.7] max-w-2xl mx-auto">
              Founded in 2000, Aquenok has grown from a single UK project team into one of the world's leading EPC and infrastructure groups — delivering complex, high-value projects on every continent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION + VALUES ──────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Our Mission</p>
              <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold mb-6">
                Engineering a more connected, sustainable world
              </h2>
              <p className="text-white/45 leading-[1.8] mb-5">
                We believe that exceptional infrastructure — built to the highest standards of safety, sustainability, and innovation — transforms lives. Our mission is to design and deliver projects that create lasting value for communities, economies, and the environment.
              </p>
              <p className="text-white/35 leading-[1.8] text-sm mb-6">
                From renewable energy installations powering millions of homes, to ports and transport networks connecting continents, we measure our success by the lasting impact of the projects we build.
              </p>
              <div className="space-y-2">
                {CERTIFICATIONS.map((c) => (
                  <div key={c} className="flex items-center gap-2.5 text-sm text-white/45">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round"/>
                      <polyline points="22,4 12,14.01 9,11.01" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {c}
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Our Values</p>
              <div className="grid grid-cols-2 gap-4">
                {VALUES.map((v) => (
                  <div key={v.title} className="p-5 rounded-2xl glass glow-border hover:border-purple-primary/35 transition-all duration-300">
                    <span className={`${v.color} mb-3 block`}>{v.icon}</span>
                    <h4 className="font-heading font-semibold mb-1.5 text-sm">{v.title}</h4>
                    <p className="text-white/35 text-xs leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────── */}
      <section className="py-20 grid-bg relative">
        <div className="absolute inset-0 bg-gradient-to-b from-space via-transparent to-space pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Journey</p>
            <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold">25 years of delivering excellence</h2>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-gradient-to-b from-purple-primary/40 via-cyan-accent/20 to-transparent" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <FadeIn key={m.date} delay={i * 0.07}>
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

      {/* ── LEADERSHIP ────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Leadership</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">
              Experienced at the highest levels
            </h2>
            <p className="text-white/38 text-lg max-w-xl mx-auto">
              Our executive team brings decades of experience from the world's leading EPC firms and infrastructure owners.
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
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-16 px-6">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center p-10 rounded-2xl glass glow-border relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-purple-primary/8 blur-3xl -z-10" />
            <h3 className="font-heading text-2xl font-bold mb-3">Work with us</h3>
            <p className="text-white/40 mb-6 leading-relaxed max-w-sm mx-auto">
              Whether you have a project to discuss or want to join our team, we would love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-medium text-sm"
              >
                Start a Project →
              </Link>
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass glow-border hover:border-purple-primary/45 text-white/70 hover:text-white transition-all duration-200 text-sm font-medium"
              >
                View Open Roles
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
