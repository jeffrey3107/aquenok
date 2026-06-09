import { useRef, useState } from 'react'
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

const PROJECTS = [
  {
    title: 'Al Dhafra Solar Farm',
    location: 'Abu Dhabi, UAE',
    type: 'Renewable',
    value: '$1.2B',
    capacity: '2,000 MW',
    year: '2023',
    desc: 'One of the world\'s largest single-site solar photovoltaic power plants. Aquenok served as lead EPC contractor, delivering 4 million solar panels across 20km² in under 36 months.',
    gradient: 'from-emerald-500/20 via-cyan-accent/8 to-transparent',
    tag: 'Solar PV',
    tagColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    featured: true,
  },
  {
    title: 'Lagos Deep Offshore Terminal',
    location: 'Lagos, Nigeria',
    type: 'EPC',
    value: '$890M',
    capacity: '3M TEU/year',
    year: '2022',
    desc: 'Deep-water port expansion featuring three new berths and a fully automated container handling system. Delivered on time despite complex marine geology.',
    gradient: 'from-purple-primary/18 via-pink-accent/8 to-transparent',
    tag: 'Marine',
    tagColor: 'text-purple-light bg-purple-primary/10 border-purple-primary/20',
    featured: false,
  },
  {
    title: 'Oslo–Bergen Rail Electrification',
    location: 'Norway',
    type: 'Infrastructure',
    value: '$640M',
    capacity: '490 km',
    year: '2023',
    desc: 'Complete electrification, signalling upgrade, and station modernisation of Norway\'s busiest intercity rail corridor.',
    gradient: 'from-cyan-accent/18 via-purple-primary/8 to-transparent',
    tag: 'Rail',
    tagColor: 'text-cyan-400 bg-cyan-accent/10 border-cyan-accent/20',
    featured: false,
  },
  {
    title: 'Thar Desert Wind Farm',
    location: 'Rajasthan, India',
    type: 'Renewable',
    value: '$480M',
    capacity: '800 MW',
    year: '2024',
    desc: 'India\'s largest single-phase onshore wind installation across the Thar Desert, with integrated BESS and grid substation.',
    gradient: 'from-emerald-500/15 via-amber-500/8 to-transparent',
    tag: 'Wind',
    tagColor: 'text-emerald-300 bg-emerald-400/8 border-emerald-400/15',
    featured: false,
  },
  {
    title: 'Singapore Smart Desalination Plant',
    location: 'Jurong Island, Singapore',
    type: 'AI Integration',
    value: '$310M',
    capacity: '137 MLD',
    year: '2024',
    desc: 'AI-optimised reverse osmosis desalination plant reducing energy consumption by 28% versus conventional designs through real-time ML optimisation.',
    gradient: 'from-cyan-accent/18 via-purple-primary/8 to-transparent',
    tag: 'Water',
    tagColor: 'text-cyan-400 bg-cyan-accent/10 border-cyan-accent/20',
    featured: false,
  },
  {
    title: 'Bogotá Metro Line 1',
    location: 'Bogotá, Colombia',
    type: 'Infrastructure',
    value: '$2.1B',
    capacity: '23.4 km',
    year: '2025',
    desc: "Colombia's first elevated metro line. Aquenok led civil and systems integration across 16 stations, implementing a full digital twin for O&M.",
    gradient: 'from-pink-accent/15 via-purple-primary/8 to-transparent',
    tag: 'Metro',
    tagColor: 'text-pink-400 bg-pink-accent/10 border-pink-accent/20',
    featured: false,
  },
  {
    title: 'Hornsea Wind Farm 4 — Cable Landfalls',
    location: 'Yorkshire, UK',
    type: 'Renewable',
    value: '$220M',
    capacity: '2× HV cables',
    year: '2024',
    desc: "Offshore cable landing and onshore transmission infrastructure for the UK's largest offshore wind farm.",
    gradient: 'from-emerald-500/15 via-cyan-accent/8 to-transparent',
    tag: 'Offshore Wind',
    tagColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    featured: false,
  },
  {
    title: 'Cairo Ring Road — Section 4',
    location: 'Egypt',
    type: 'EPC',
    value: '$560M',
    capacity: '38 km',
    year: '2023',
    desc: "Major highway construction and widening as part of Egypt's national road modernisation programme, including three interchanges and two tunnels.",
    gradient: 'from-amber-500/15 via-purple-primary/8 to-transparent',
    tag: 'Highway',
    tagColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    featured: false,
  },
  {
    title: 'KL Digital Industrial Zone',
    location: 'Kuala Lumpur, Malaysia',
    type: 'Industry 4.0',
    value: '$175M',
    capacity: '12 facilities',
    year: '2025',
    desc: "Industry 4.0 transformation of 12 manufacturing facilities — digital twin rollout, IIoT sensor networks, and advanced automation integration.",
    gradient: 'from-pink-accent/15 via-cyan-accent/8 to-transparent',
    tag: 'Industry 4.0',
    tagColor: 'text-pink-400 bg-pink-accent/10 border-pink-accent/20',
    featured: false,
  },
]

const FILTERS = ['All', 'EPC', 'Renewable', 'Infrastructure', 'AI Integration', 'Industry 4.0']

const FILTER_MAP = {
  All: () => true,
  EPC: (p) => p.type === 'EPC',
  Renewable: (p) => p.type === 'Renewable',
  Infrastructure: (p) => p.type === 'Infrastructure',
  'AI Integration': (p) => p.type === 'AI Integration',
  'Industry 4.0': (p) => p.type === 'Industry 4.0',
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const featured = PROJECTS.find((p) => p.featured)
  const rest = PROJECTS.filter((p) => !p.featured)
  const filtered = rest.filter(FILTER_MAP[active])

  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────── */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-primary/7 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Our Projects</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              A global <span className="gradient-text">portfolio</span>
            </h1>
            <p className="text-white/40 text-xl leading-relaxed">
              From solar megaprojects in the Gulf to metro systems in South America — every project is a testament to what's possible.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Featured */}
        {featured && (
          <FadeIn className="mb-12">
            <article className="group p-8 md:p-10 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 relative overflow-hidden cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br ${featured.gradient} -z-10`} />
              <div className="absolute top-0 right-0 w-96 h-72 bg-purple-primary/5 rounded-full blur-3xl -z-10" />

              <div className="flex items-center gap-3 mb-6">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${featured.tagColor}`}>
                  {featured.tag}
                </span>
                <span className="text-white/25 text-xs font-medium px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                  Featured Project
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h2 className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold mb-2 group-hover:text-purple-light transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-white/35 text-sm flex items-center gap-1.5 mb-4">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {featured.location}
                  </p>
                  <p className="text-white/50 leading-[1.75] mb-6">{featured.desc}</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Project Value', value: featured.value },
                    { label: 'Capacity', value: featured.capacity },
                    { label: 'Delivered', value: featured.year },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-4 rounded-xl glass border border-white/[0.06]">
                      <p className="font-heading font-bold text-xl gradient-text mb-1">{s.value}</p>
                      <p className="text-white/30 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </FadeIn>
        )}

        {/* Filter */}
        <FadeIn delay={0.1} className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                active === tag
                  ? 'bg-purple-primary border-purple-primary text-white'
                  : 'glass border-white/[0.08] text-white/45 hover:text-white/80 hover:border-white/20'
              }`}
            >
              {tag}
            </button>
          ))}
        </FadeIn>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.06}>
              <motion.article
                layout
                className="group p-6 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 flex flex-col h-full cursor-pointer hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} -z-10 rounded-2xl`} />
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${p.tagColor}`}>{p.tag}</span>
                  <span className="text-white/20 text-xs">{p.year}</span>
                </div>

                <h3 className="font-heading font-semibold text-[1.05rem] leading-snug mb-1.5 flex-1 group-hover:text-purple-light transition-colors">
                  {p.title}
                </h3>
                <p className="text-white/30 text-xs flex items-center gap-1 mb-3">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {p.location}
                </p>
                <p className="text-white/38 text-sm leading-relaxed mb-4 line-clamp-2">{p.desc}</p>

                <div className="mt-auto pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div>
                    <p className="text-white/20 text-xs">Value</p>
                    <p className="font-heading font-semibold text-white/70 text-sm">{p.value}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/20 text-xs">Capacity</p>
                    <p className="text-white/55 text-sm">{p.capacity}</p>
                  </div>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/25 text-sm">No projects in this category.</p>
          </div>
        )}
      </div>
    </main>
  )
}
