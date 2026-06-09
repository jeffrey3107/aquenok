import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const TAG_STYLES = {
  'Case Study':  'bg-purple-primary/15 text-purple-light border-purple-primary/20',
  'White Paper': 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
  'Thought Leadership': 'bg-pink-accent/10 text-pink-300 border-pink-accent/20',
  'Company News': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Technical': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

const POSTS = [
  {
    tag: 'Case Study',
    title: 'Delivering the World\'s Largest Single-Site Solar Farm: Lessons from Al Dhafra',
    excerpt: 'How Aquenok managed 4 million solar panels, 20km² of desert terrain, and a 36-month EPC timeline to deliver 2GW in Abu Dhabi.',
    author: 'Lars Eriksson',
    authorInitials: 'LE',
    authorColor: 'from-emerald-500 to-cyan-accent',
    date: 'May 20, 2026',
    readTime: '12 min',
    featured: true,
    coverGradient: 'from-emerald-500/18 to-purple-primary/8',
  },
  {
    tag: 'White Paper',
    title: 'The Future of EPC in the Energy Transition',
    excerpt: 'How the shift to renewables is fundamentally changing EPC contracting, risk allocation, and construction delivery worldwide.',
    author: 'Marcus Alvarez',
    authorInitials: 'MA',
    authorColor: 'from-purple-primary to-purple-light',
    date: 'May 8, 2026',
    readTime: '18 min',
    featured: false,
  },
  {
    tag: 'Technical',
    title: 'Predictive Maintenance at Scale: AI Across 120 Infrastructure Assets',
    excerpt: 'Our AI integration team shares the architecture, data pipelines, and model strategies behind 120 live predictive maintenance deployments.',
    author: 'Dr. Priya Nair',
    authorInitials: 'PN',
    authorColor: 'from-cyan-accent to-purple-primary',
    date: 'Apr 25, 2026',
    readTime: '14 min',
    featured: false,
  },
  {
    tag: 'Thought Leadership',
    title: 'Industry 5.0: Why Human-Machine Collaboration Will Define the Next Decade',
    excerpt: 'Beyond automation — the Industry 5.0 paradigm places humans back at the centre of digital transformation. Here is what that means for infrastructure.',
    author: 'Dr. Priya Nair',
    authorInitials: 'PN',
    authorColor: 'from-cyan-accent to-purple-primary',
    date: 'Apr 12, 2026',
    readTime: '9 min',
    featured: false,
  },
  {
    tag: 'Company News',
    title: 'Aquenok Wins Bogotá Metro Line 1 — a $2.1B Milestone',
    excerpt: "We are proud to announce the award of Colombia's first elevated metro line. Here is what this means for our Latin America practice.",
    author: 'Marcus Alvarez',
    authorInitials: 'MA',
    authorColor: 'from-purple-primary to-purple-light',
    date: 'Mar 30, 2026',
    readTime: '5 min',
    featured: false,
  },
  {
    tag: 'Technical',
    title: 'Digital Twins in Practice: Reducing Commissioning Time by 22%',
    excerpt: 'A deep dive into how our digital twin approach on the Kuala Lumpur Industrial Zone project cut commissioning from 18 to 14 months.',
    author: 'James Whitfield',
    authorInitials: 'JW',
    authorColor: 'from-purple-light to-pink-accent',
    date: 'Mar 15, 2026',
    readTime: '11 min',
    featured: false,
  },
  {
    tag: 'White Paper',
    title: 'Green Hydrogen: Infrastructure Readiness and the EPC Opportunity',
    excerpt: 'An analysis of the green hydrogen supply chain, infrastructure gaps, and what EPC contractors need to deliver at scale.',
    author: 'Lars Eriksson',
    authorInitials: 'LE',
    authorColor: 'from-emerald-500 to-cyan-accent',
    date: 'Feb 28, 2026',
    readTime: '20 min',
    featured: false,
  },
]

const ALL_TAGS = ['All', ...Array.from(new Set(POSTS.map((p) => p.tag)))]

export default function Insights() {
  const [activeTag, setActiveTag] = useState('All')
  const featured = POSTS.find((p) => p.featured)
  const rest = POSTS.filter((p) => !p.featured)
  const filtered = activeTag === 'All' ? rest : rest.filter((p) => p.tag === activeTag)

  return (
    <main className="pt-24">
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] rounded-full bg-purple-primary/6 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Insights</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              Knowledge from the <span className="gradient-text">field</span>
            </h1>
            <p className="text-white/38 text-lg leading-relaxed">
              Case studies, white papers, technical articles, and thought leadership from our engineers and specialists.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {featured && (
          <FadeIn className="mb-12">
            <article className="group p-8 md:p-10 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 relative overflow-hidden cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br ${featured.coverGradient} -z-10`} />
              <div className="absolute top-0 right-0 w-96 h-72 bg-purple-primary/5 rounded-full blur-3xl -z-10" />

              <div className="flex items-center gap-3 mb-6">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${TAG_STYLES[featured.tag]}`}>
                  {featured.tag}
                </span>
                <span className="text-white/25 text-xs font-medium px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                  Featured
                </span>
              </div>

              <h2 className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold mb-4 max-w-3xl group-hover:text-purple-light transition-colors">
                {featured.title}
              </h2>
              <p className="text-white/45 text-base leading-[1.75] mb-7 max-w-2xl">{featured.excerpt}</p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${featured.authorColor} flex items-center justify-center text-[11px] font-bold flex-shrink-0`}>
                    {featured.authorInitials}
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-tight">{featured.author}</p>
                    <p className="text-white/30 text-xs">{featured.date} · {featured.readTime} read</p>
                  </div>
                </div>
                <span className="text-purple-light text-sm font-medium group-hover:translate-x-1 transition-transform inline-block">
                  Read article →
                </span>
              </div>
            </article>
          </FadeIn>
        )}

        <FadeIn delay={0.1} className="flex flex-wrap gap-2 mb-8">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                activeTag === tag
                  ? 'bg-purple-primary border-purple-primary text-white'
                  : 'glass border-white/[0.08] text-white/45 hover:text-white/80 hover:border-white/20'
              }`}
            >
              {tag}
            </button>
          ))}
        </FadeIn>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((post, i) => (
            <FadeIn key={post.title} delay={i * 0.07}>
              <motion.article
                layout
                className="group p-6 rounded-2xl glass glow-border hover:border-purple-primary/40 transition-all duration-300 flex flex-col h-full cursor-pointer hover:-translate-y-1"
              >
                <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full border mb-4 ${TAG_STYLES[post.tag]}`}>
                  {post.tag}
                </span>
                <h3 className="font-heading font-semibold text-[1rem] leading-snug mb-3 flex-1 group-hover:text-purple-light transition-colors">
                  {post.title}
                </h3>
                <p className="text-white/35 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${post.authorColor} flex items-center justify-center text-[9px] font-bold flex-shrink-0`}>
                      {post.authorInitials}
                    </div>
                    <span className="text-white/40 text-xs">{post.author}</span>
                  </div>
                  <span className="text-white/25 text-xs">{post.readTime} read</span>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/25 text-sm">No articles in this category yet.</p>
          </div>
        )}

        <FadeIn delay={0.2} className="mt-16">
          <div className="p-8 md:p-10 rounded-2xl glass glow-border relative overflow-hidden text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-purple-primary/8 blur-3xl -z-10" />
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Newsletter</p>
            <h3 className="font-heading text-2xl font-bold mb-2">Stay ahead</h3>
            <p className="text-white/38 text-sm mb-6 max-w-sm mx-auto">
              Receive our latest insights, project updates, and white papers directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@company.com"
                className="flex-1 px-4 py-2.5 rounded-xl glass glow-border bg-transparent text-white placeholder-white/25 text-sm outline-none focus:border-purple-primary/50 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-purple-primary hover:bg-purple-dark transition-colors text-sm font-medium flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </main>
  )
}
