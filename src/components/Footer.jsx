import { Link } from 'react-router-dom'

const LINKS = {
  Capabilities: ['EPC Projects', 'Renewable Energy', 'AI Integration', 'Industry 4.0 / 5.0'],
  Company: ['About', 'Projects', 'Insights', 'Careers'],
  Contact: ['Start a Project', 'Our Offices', 'Media & Press', 'Investor Relations'],
  Legal: ['Privacy Policy', 'Terms of Use', 'ISO Certifications', 'Sustainability Report'],
}

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-primary to-cyan-accent flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                  <polygon points="16,3 28,9 28,23 16,29 4,23 4,9" fill="white" opacity="0.95"/>
                  <polygon points="16,10 22,13.5 22,20.5 16,24 10,20.5 10,13.5" fill="#030014" opacity="0.4"/>
                  <circle cx="16" cy="16" r="2.5" fill="white" opacity="0.9"/>
                </svg>
              </div>
              <span className="font-heading font-semibold text-[17px]">Aquenok</span>
            </Link>
            <p className="text-white/35 text-sm leading-relaxed mb-2 max-w-[220px]">
              Global leader in Engineering, Procurement & Construction.
            </p>
            <p className="text-white/22 text-xs leading-relaxed mb-5 max-w-[220px]">
              Delivering world-class infrastructure across 40+ countries since 2000.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-8 h-8 flex items-center justify-center rounded-lg glass glow-border text-white/30 hover:text-white/80 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <p className="text-white/50 text-xs font-semibold uppercase tracking-[0.12em] mb-4">{group}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/35 text-sm hover:text-white/75 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">© 2026 Aquenok Group. All rights reserved.</p>
          <div className="flex items-center gap-6 text-white/20 text-xs">
            <span>ISO 9001 · ISO 14001 · ISO 45001</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Operations Active in 40+ Countries</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
