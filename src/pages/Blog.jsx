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
  Engineering: 'bg-purple-primary/15 text-purple-light border-purple-primary/20',
  Product:     'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
  Research:    'bg-pink-accent/10 text-pink-300 border-pink-accent/20',
  Company:     'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Tutorial:    'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

const POSTS = [
  {
    tag: 'Engineering',
    title: 'How We Scaled to 1 Billion AI Inferences Without Breaking',
    excerpt: 'A deep dive into the infrastructure decisions that allowed us to handle explosive growth while maintaining 99.99% uptime across every region.',
    author: 'Rei Tanaka',
    authorInitials: 'RT',
    authorColor: 'from-pink-accent to-purple-primary',
    date: 'Jun 1, 2026',
    readTime: '8 min',
    featured: true,
    coverGradient: 'from-purple-primary/20 to-pink-accent/10',
  },
  {
    tag: 'Product',
    title: 'Introducing Real-Time Streaming: Sub-10ms AI at the Edge',
    excerpt: 'Today we're launching real-time streaming for all Aquenok users. Here's what that means for your applications.',
    author: 'Alex Monroe',
    authorInitials: 'AM',
    authorColor: 'from-purple-primary to-purple-light',
    date: 'May 22, 2026',
    readTime: '5 min',
    featured: false,
  },
  {
    tag: 'Research',
    title: 'The State of LLM Observability in 2026',
    excerpt: 'We surveyed 500+ engineering teams about how they monitor, debug, and improve their AI models. Here's what we found.',
    author: 'Nina Kowalski',
    authorInitials: 'NK',
    authorColor: 'from-pink-accent to-cyan-accent',
    date: 'May 15, 2026',
    readTime: '12 min',
    featured: false,
  },
  {
    tag: 'Engineering',
    title: 'Multi-Region Routing: Lessons from Production',
    excerpt: 'How we built a globally distributed routing layer that directs AI workloads to the fastest available region in under 5ms.',
    author: 'Zara Williams',
    authorInitials: 'ZW',
    authorColor: 'from-purple-light to-pink-accent',
    date: 'May 8, 2026',
    readTime: '10 min',
    featured: false,
  },
  {
    tag: 'Company',
    title: 'Aquenok Raises $18M Series A to Build the AI-Native Cloud',
    excerpt: 'We're thrilled to announce our Series A round led by Benchmark, with participation from a16z.',
    author: 'Alex Monroe',
    authorInitials: 'AM',
    authorColor: 'from-purple-primary to-purple-light',
    date: 'Apr 28, 2026',
    readTime: '4 min',
    featured: false,
  },
  {
    tag: 'Tutorial',
    title: 'Building a Production RAG Pipeline in 30 Minutes',
    excerpt: 'Step-by-step guide to a retrieval-augmented generation pipeline that scales — from zero to production.',
    author: 'Omar Fayed',
    authorInitials: 'OF',
    authorColor: 'from-cyan-accent to-purple-primary',
    date: 'Apr 18, 2026',
    readTime: '15 min',
    featured: false,
  },
  {
    tag: 'Engineering',
    title: 'Why We Chose Rust for Our Inference Proxy',
    excerpt: 'The technical reasoning behind our choice to rewrite our inference proxy in Rust — and what we learned along the way.',
    author: 'Rei Tanaka',
    authorInitials: 'RT',
    authorColor: 'from-pink-accent to-purple-primary',
    date: 'Apr 5, 2026',
    readTime: '9 min',
    featured: false,
  },
]

const ALL_TAGS = ['All', ...Array.from(new Set(POSTS.map((p) => p.tag)))]

export default function Blog() {
  const [activeTag, setActiveTag] = useState('All')
  const featured = POSTS.find((p) => p.featured)
  const rest = POSTS.filter((p) => !p.featured)
  const filtered = activeTag === 'All' ? rest : rest.filter((p) => p.tag === activeTag)

  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────────── */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] rounded-full bg-purple-primary/6 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Blog</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              Stories from <span className="gradient-text">Aquenok</span>
            </h1>
            <p className="text-white/38 text-lg leading-relaxed">
              Engineering deep-dives, product updates, research, and company news.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Featured post */}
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

        {/* Tag filter */}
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

        {/* Post grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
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
            <p className="text-white/25 text-sm">No posts in this category yet.</p>
          </div>
        )}

        {/* Newsletter */}
        <FadeIn delay={0.2} className="mt-16">
          <div className="p-8 md:p-10 rounded-2xl glass glow-border relative overflow-hidden text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-purple-primary/8 blur-3xl -z-10" />
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-3">Newsletter</p>
            <h3 className="font-heading text-2xl font-bold mb-2">Stay in the loop</h3>
            <p className="text-white/38 text-sm mb-6 max-w-sm mx-auto">
              Get new posts delivered to your inbox. No spam, unsubscribe anytime.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@company.com"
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
