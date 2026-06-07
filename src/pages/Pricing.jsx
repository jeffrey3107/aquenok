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

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
      <path d="M2 7L5.5 10.5L12 3.5" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function Dash() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
      <path d="M3 7H11" stroke="#ffffff30" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

const PLANS = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    desc: 'Perfect for side projects and exploring the platform.',
    features: [
      { label: '100K inference requests/mo', included: true },
      { label: '3 model providers', included: true },
      { label: 'Basic analytics & logs', included: true },
      { label: '1 project', included: true },
      { label: 'Community support', included: true },
      { label: 'Real-time streaming', included: false },
      { label: 'Custom domains', included: false },
      { label: 'SSO & SAML', included: false },
    ],
    cta: 'Start Free',
    href: '#',
    popular: false,
  },
  {
    name: 'Pro',
    monthly: 49,
    annual: 39,
    desc: 'For growing teams shipping production AI products.',
    features: [
      { label: '5M inference requests/mo', included: true },
      { label: 'All model providers', included: true },
      { label: 'Advanced analytics & logs', included: true },
      { label: 'Unlimited projects', included: true },
      { label: 'Priority support (24h SLA)', included: true },
      { label: 'Real-time streaming', included: true },
      { label: 'Custom domains', included: true },
      { label: 'SSO & SAML', included: false },
    ],
    cta: 'Get Pro',
    href: '#',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthly: null,
    annual: null,
    desc: 'For companies with scale, compliance, and custom needs.',
    features: [
      { label: 'Unlimited inferences', included: true },
      { label: 'All model providers + custom', included: true },
      { label: 'Full observability suite', included: true },
      { label: 'Unlimited projects & orgs', included: true },
      { label: 'Dedicated support + SLA', included: true },
      { label: 'Real-time streaming', included: true },
      { label: 'Custom domains', included: true },
      { label: 'SSO & SAML', included: true },
    ],
    cta: 'Contact Sales',
    href: '#',
    popular: false,
  },
]

const FAQS = [
  {
    q: 'What counts as an inference request?',
    a: 'Any single call to a model — text generation, embeddings, classification, etc. — counts as one request. Streaming responses count as one request regardless of how many tokens are streamed.',
  },
  {
    q: 'Can I change plans anytime?',
    a: 'Yes. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately; downgrades take effect at the next billing cycle.',
  },
  {
    q: 'Is there a free trial for Pro?',
    a: 'Yes — all new accounts get a 14-day Pro trial, no credit card required. After 14 days, you can choose to continue on Pro or drop to Starter.',
  },
  {
    q: 'What happens if I exceed my request limit?',
    a: "We'll send you an alert at 80% and 100% usage. You won't be cut off — you'll be billed at our pay-as-you-go rate ($0.002 per 1K requests) for overages.",
  },
  {
    q: 'Do you offer discounts for startups or non-profits?',
    a: "Absolutely. We offer 50% off Pro for early-stage startups and qualifying non-profits. Reach out at founders@aquenok.com.",
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <main className="pt-24">
      {/* ── HEADER ────────────────────────────────────────── */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-primary/7 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-purple-light text-xs font-semibold tracking-[0.18em] uppercase mb-4">Pricing</p>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-bold tracking-[-0.03em] mb-4">
              Simple,{' '}
              <span className="gradient-text">transparent</span>{' '}
              pricing
            </h1>
            <p className="text-white/40 text-xl mb-10">
              Start free. Scale as you grow. No surprises, no hidden fees.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl glass glow-border">
              {['Monthly', 'Annual'].map((mode) => {
                const isAnn = mode === 'Annual'
                const active = annual === isAnn
                return (
                  <button
                    key={mode}
                    onClick={() => setAnnual(isAnn)}
                    className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      active ? 'text-white' : 'text-white/40 hover:text-white/70'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-toggle"
                        className="absolute inset-0 rounded-lg bg-purple-primary"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative">
                      {mode}
                      {isAnn && (
                        <span className={`ml-1.5 text-xs ${active ? 'text-purple-light' : 'text-purple-light/60'}`}>
                          –20%
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PLANS ─────────────────────────────────────────── */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5 items-start">
            {PLANS.map((plan, i) => (
              <FadeIn key={plan.name} delay={i * 0.1}>
                <div
                  className={`relative rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300 ${
                    plan.popular
                      ? 'border border-purple-primary/50 bg-purple-primary/[0.08] shadow-2xl shadow-purple-primary/10'
                      : 'glass glow-border hover:border-purple-primary/30'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-primary text-white shadow-lg shadow-purple-primary/30">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Plan header */}
                  <div>
                    <h3 className="font-heading text-xl font-semibold mb-1">{plan.name}</h3>
                    <p className="text-white/38 text-sm">{plan.desc}</p>
                  </div>

                  {/* Price */}
                  <div className="pb-6 border-b border-white/[0.07]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={annual ? 'annual' : 'monthly'}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                      >
                        {plan.monthly === null ? (
                          <p className="font-heading text-4xl font-bold">Custom</p>
                        ) : plan.monthly === 0 ? (
                          <p className="font-heading text-4xl font-bold">Free</p>
                        ) : (
                          <div>
                            <div className="flex items-end gap-1.5">
                              <p className="font-heading text-4xl font-bold">
                                ${annual ? plan.annual : plan.monthly}
                              </p>
                              <span className="text-white/35 text-sm mb-1.5">/ month</span>
                            </div>
                            {annual && (
                              <p className="text-purple-light text-xs mt-1">
                                Billed ${plan.annual * 12}/year
                              </p>
                            )}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f.label} className={`flex items-center gap-2.5 text-sm ${f.included ? 'text-white/70' : 'text-white/25'}`}>
                        {f.included ? <Check /> : <Dash />}
                        {f.label}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to={plan.href}
                    className={`block text-center py-3.5 rounded-xl font-heading font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                      plan.popular
                        ? 'bg-purple-primary hover:bg-purple-dark shadow-lg shadow-purple-primary/30 hover:shadow-purple-primary/50'
                        : 'glass glow-border hover:border-purple-primary/45 text-white/75 hover:text-white'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Usage note */}
          <FadeIn delay={0.3} className="mt-8 text-center">
            <p className="text-white/25 text-sm">
              All plans include overage billing at $0.002 / 1K requests. No surprise bills — we alert you before you exceed limits.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── COMPARISON TABLE ──────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-2xl font-bold">Full comparison</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-2xl glass glow-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07]">
                    <th className="text-left px-6 py-4 text-white/40 font-medium">Feature</th>
                    {PLANS.map((p) => (
                      <th key={p.name} className={`px-6 py-4 font-heading font-semibold ${p.popular ? 'text-purple-light' : 'text-white/70'}`}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Inference requests/mo', '100K', '5M', 'Unlimited'],
                    ['Model providers', '3', 'All', 'All + custom'],
                    ['Projects', '1', 'Unlimited', 'Unlimited'],
                    ['Team members', '1', '10', 'Unlimited'],
                    ['Analytics retention', '7 days', '90 days', '2 years'],
                    ['Support', 'Community', 'Priority (24h)', 'Dedicated + SLA'],
                    ['Custom domains', '✗', '✓', '✓'],
                    ['SSO / SAML', '✗', '✗', '✓'],
                    ['On-prem deployment', '✗', '✗', '✓'],
                  ].map(([feature, ...vals]) => (
                    <tr key={feature} className="border-b border-white/[0.04] hover:bg-white/[0.015] transition-colors">
                      <td className="px-6 py-3.5 text-white/50">{feature}</td>
                      {vals.map((val, i) => (
                        <td key={i} className="px-6 py-3.5 text-center text-white/70">
                          {val === '✓' ? <span className="text-purple-light">✓</span> : val === '✗' ? <span className="text-white/20">—</span> : val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold mb-3">Frequently asked</h2>
            <p className="text-white/38">Everything you want to know about pricing.</p>
          </FadeIn>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FadeIn key={faq.q} delay={i * 0.06}>
                <div className="rounded-xl glass glow-border overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="font-medium text-sm pr-4">{faq.q}</span>
                    <motion.span
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-white/40 text-xl flex-shrink-0"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-white/45 text-sm leading-relaxed border-t border-white/[0.05] pt-4">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="mt-12 text-center">
            <p className="text-white/30 text-sm mb-3">Still have questions?</p>
            <a href="mailto:hello@aquenok.com" className="text-purple-light hover:text-purple-glow transition-colors text-sm font-medium">
              hello@aquenok.com →
            </a>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
