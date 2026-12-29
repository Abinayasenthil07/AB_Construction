import { Link } from 'react-router-dom'

const navigation = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Our Engineer', '/engineer'],
  ['Contact', '/contact'],
]

const services = [
  ['Residential Construction', '/services'],
  ['Commercial Construction', '/services'],
  ['Structural Engineering', '/services'],
  ['Renovation & Development', '/services'],
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1C1C1C]">
      <div className="site-container grid items-start gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.8fr] lg:gap-12">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-[#F5B82E] text-sm font-bold text-[#F5B82E]">AB</span>
            <span className="font-heading text-sm font-bold tracking-[0.16em] text-white">CONSTRUCTIONS</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#E5E5E5]/70">
            AB CONSTRUCTIONS provides construction solutions shaped by engineering knowledge,
            quality workmanship and professional project execution.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white md:flex md:h-11 md:items-center">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#E5E5E5]/70">
            {navigation.map(([label, to]) => (
              <Link key={label} to={to} className="w-fit transition-colors hover:text-[#F5B82E]">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white md:flex md:h-11 md:items-center">Services</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#E5E5E5]/70">
            {services.map(([label, to]) => (
              <Link key={label} to={to} className="w-fit transition-colors hover:text-[#F5B82E]">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white md:flex md:h-11 md:items-center">Connect</h3>
          <div className="mt-5 flex flex-col gap-2 text-sm leading-6 text-[#E5E5E5]/70">
            <a href="tel:+917200185041" className="w-fit transition-colors hover:text-[#F5B82E]">+91 72001 85041</a>
            <a href="tel:+918015156813" className="w-fit transition-colors hover:text-[#F5B82E]">+91 80151 56813</a>
            <a href="mailto:dhasadce45@gmail.com" className="w-fit transition-colors hover:text-[#F5B82E]">dhasadce45@gmail.com</a>
            <p className="mt-1 text-xs leading-5 text-[#E5E5E5]/60">
              No 11, Kattapomman Street, Aadhi Nagar, East Tambaram - 600059
            </p>
          </div>
          <div className="mt-5 flex gap-3">
            <a
              href="https://www.instagram.com/ab_constructions_official"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="grid h-10 w-10 place-items-center border border-white/20 text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/dhasarathan-a-b69213212/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="grid h-10 w-10 place-items-center border border-white/20 text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-3 py-5 text-xs text-[#E5E5E5]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AB CONSTRUCTIONS. All rights reserved.</p>
          <p>Engineering excellence. Building tomorrow.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
