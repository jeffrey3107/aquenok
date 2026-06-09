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

const OFFICES = [
  {
    city: 'London',
    role: 'Global Headquarters',
    address: '1 Canada Square, Canary Wharf',
    country: 'United Kingdom',
    email: 'london@aquenok.com',
    flag: '🇬🇧',
    color: 'from-purple-primary to-purple-light',
  },
  {
    city: 'Dubai',
    role: 'Middle East & Africa HQ',
    address: 'DIFC, Gate District 3',
    country: 'United Arab Emirates',
    email: 'dubai@aquenok.com',
    flag: '🇦🇪',
    color: 'from-amber-500 to-pink-accent',
  },
  {
    city: 'Singapore',
    role: 'Asia Pacific HQ',
    address: '1 Raffles Quay, North Tower',
    country: 'Singapore',
    email: 'singapore@aquenok.com',
    flag: '🇸🇬',
    color: 'from-cyan-accent to-purple-primary',
  },
]

const PROJECT_TYPES = [
  'EPC — Power Generation',
  'EPC — Transportation',
  'EPC — Water & Environment',
  'EPC — Marine & Ports',
  'Renewable Energy — Solar',
  'Renewable Energy — Wind',
  'Renewable Energy — Hydro',
  'Renewable Energy — Storage / BESS',
  'AI Integration',
  'Industry 4.0 / 5.0',
  'Project Management Consulting',
  'Other',
]

const BUDGET_RANGES = [
  'Under $10M',
  '$10M – $50M',
  '$50M – $200M',
  '$200M – $1B',
  'Over $1B',
  'TBD / Feasibility Stage',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputCls = "w-full px-4 py-3 rounded-xl glass glow-border bg-transparent text-white placeholder-white/25 text-sm outline-none focus:border-purple-primary/50 transition-colors"
  const labelCls = "block text-white/55 text-xs font-medium mb-1.5"

  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────── */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-primary/7 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Start a Project</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              Tell us about your <span className="gradient-text">project</span>
            </h1>
            <p className="text-white/40 text-xl leading-relaxed">
              Share your requirements and a member of our project development team will be in touch within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* ── FORM ────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <FadeIn>
              <div className="p-8 md:p-10 rounded-2xl glass glow-border relative overflow-hidden">
                <div className="absolute top-0 left-0 w-64 h-64 bg-purple-primary/5 rounded-full blur-3xl -z-10" />

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>
                      </svg>
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-3">Message received</h3>
                    <p className="text-white/45 leading-relaxed max-w-sm mx-auto">
                      Thank you for reaching out. A member of our project development team will contact you within one business day.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className={labelCls}>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Company / Organisation *</label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Your Organisation"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className={labelCls}>Business Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@yourcompany.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 555 000 0000"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className={labelCls}>Project Type *</label>
                        <select
                          name="projectType"
                          required
                          value={form.projectType}
                          onChange={handleChange}
                          className={`${inputCls} appearance-none`}
                        >
                          <option value="" disabled>Select a type</option>
                          {PROJECT_TYPES.map((t) => (
                            <option key={t} value={t} className="bg-surface text-white">{t}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Estimated Budget</label>
                        <select
                          name="budget"
                          value={form.budget}
                          onChange={handleChange}
                          className={`${inputCls} appearance-none`}
                        >
                          <option value="" disabled>Select a range</option>
                          {BUDGET_RANGES.map((b) => (
                            <option key={b} value={b} className="bg-surface text-white">{b}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>Project Description *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Briefly describe your project, location, timeline, and any specific requirements..."
                        className={`${inputCls} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-purple-primary hover:bg-purple-dark transition-all duration-200 font-heading font-medium shadow-xl shadow-purple-primary/25 hover:shadow-purple-primary/45 hover:-translate-y-px"
                    >
                      Submit Enquiry →
                    </button>

                    <p className="text-white/20 text-xs text-center">
                      By submitting, you agree to our Privacy Policy. We will never share your data.
                    </p>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>

          {/* ── OFFICES ─────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-5">
            <FadeIn delay={0.1}>
              <h2 className="font-heading text-xl font-bold mb-4">Our Offices</h2>
              {OFFICES.map((o) => (
                <div key={o.city} className="p-6 rounded-2xl glass glow-border hover:border-purple-primary/35 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${o.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {o.flag}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-0.5">{o.city}</h3>
                      <p className="text-purple-light text-xs font-medium mb-2">{o.role}</p>
                      <p className="text-white/35 text-xs leading-relaxed mb-1">{o.address}</p>
                      <p className="text-white/25 text-xs mb-3">{o.country}</p>
                      <a href={`mailto:${o.email}`} className="text-xs text-white/45 hover:text-purple-light transition-colors">
                        {o.email}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="p-6 rounded-2xl glass glow-border">
                <h3 className="font-heading font-semibold mb-3">General Enquiries</h3>
                <div className="space-y-2">
                  <a href="mailto:hello@aquenok.com" className="flex items-center gap-2 text-white/45 hover:text-white/80 transition-colors text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
                    hello@aquenok.com
                  </a>
                  <a href="mailto:media@aquenok.com" className="flex items-center gap-2 text-white/45 hover:text-white/80 transition-colors text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
                    media@aquenok.com
                  </a>
                  <a href="mailto:investors@aquenok.com" className="flex items-center gap-2 text-white/45 hover:text-white/80 transition-colors text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
                    investors@aquenok.com
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </main>
  )
}
